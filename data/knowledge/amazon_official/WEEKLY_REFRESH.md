# 週更設計（Amazon 官方知識層）

目標：官網 `universelabai.com` 正式上線後，**每週自動**把允許清單內的 Amazon Ads 規定摘要進 Agent，無需人工每次貼文。

## 時程（台北時間）

| 項目 | 時間 | 說明 |
|------|------|------|
| 主排程 | **每週一 00:05** | 打正式 API 刷新（即時生效） |
| 備援 | 每週一 00:30 | GitHub Action 寫回 repo（可追溯） |
| 人工 | 有重大政策公告當天 | 手動跑一次 refresh |

UTC cron（給 GitHub / 多數雲端）：

```
5 16 * * 0
```

= 週日 16:05 UTC = **週一 00:05 台北**（冬令；台灣無 DST，全年固定）。

## 架構（雙保險）

```
sources.json（允許的官方 URL）
        │
        ├─① Fly API 週更（主）── fetch → LLM 摘要 → embedding → 記憶體重載
        │     POST /api/admin/refresh-official-knowledge
        │
        └─② GitHub Action（備）── 同流程 → commit auto/*.md 進 repo
```

優先序：**① 讓線上 Agent 立刻用到新知識**；② 讓 git 有歷史可審。

## 上線前檢查清單

1. [ ] API 已部署（`https://api.universelabai.com/health` = 200）
2. [ ] `fly secrets set KNOWLEDGE_REFRESH_SECRET='長隨機字串'`
3. [ ] `fly secrets set OPENAI_API_KEY='…'`（摘要＋embedding）
4. [ ] 確認 `data/knowledge/amazon_official/sources.json` URL 正確
5. [ ] 本機試跑：`API_BASE=http://127.0.0.1:8000 KNOWLEDGE_REFRESH_SECRET=… bash scripts/cron-weekly-refresh.sh`
6. [ ] 正式試跑：`API_BASE=https://api.universelabai.com … bash scripts/cron-weekly-refresh.sh`
7. [ ] 設定外部 cron（見下）或 GitHub Action

## 方案 A — 外部 Cron（推薦，最簡單）

用 [cron-job.org](https://cron-job.org/) / EasyCron / Cloudflare Workers cron：

- URL：`https://api.universelabai.com/api/admin/refresh-official-knowledge`
- Method：`POST`
- Header：`Authorization: Bearer <KNOWLEDGE_REFRESH_SECRET>`
- Schedule：每週一 00:05 Asia/Taipei（或 `5 16 * * 0` UTC）
- Timeout：建議 ≥ 10 分鐘（抓頁＋摘要＋embedding）

本機腳本等價：

```bash
export KNOWLEDGE_REFRESH_SECRET='…'
export API_BASE='https://api.universelabai.com'
bash scripts/cron-weekly-refresh.sh
```

macOS 自己排：

```bash
# crontab -e
5 0 * * 1  API_BASE=https://api.universelabai.com KNOWLEDGE_REFRESH_SECRET=… /path/to/amazonTraining/scripts/cron-weekly-refresh.sh >>/tmp/ul-weekly.log 2>&1
```

## 方案 B — GitHub Actions（寫回 repo）

檔案：`.github/workflows/refresh-amazon-official.yml`

Repo → Settings → Secrets：

| Secret | 用途 |
|--------|------|
| `OPENAI_API_KEY` | 摘要＋embedding |
| `KNOWLEDGE_REFRESH_SECRET` | （可選）跑完後再打正式 API |
| `KNOWLEDGE_REFRESH_URL` | （可選）`https://api.universelabai.com/api/admin/refresh-official-knowledge` |

需有權限 push `.github/workflows/`（OAuth 要含 `workflow` scope）。

## 失敗怎麼辦

| 現象 | 處理 |
|------|------|
| HTTP 401 | secret 錯或未設 |
| HTTP 502 / thin_page | Amazon 頁擋爬或改版 → 改 `sources.json` 或當週人工貼摘要 |
| embedding 變貴 | 週更即可；勿改成每日 |
| 摘要品質差 | 人工改 `auto/*.md` 或把定稿移出 auto/ 到根目錄 |

## 不在週更範圍

- 私有 playbook（`amazon_huge_knowledge.txt`）— 仍人工改
- 全站商品爬蟲 — 不做
- 微信支付／Paddle — 無關
