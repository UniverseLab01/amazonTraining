# Amazon Ads 智能分析服務

上傳亞馬遜廣告報表（Excel / CSV），結合私有 playbook + Amazon 官方摘要知識庫（雙來源 RAG），透過 LLM 產出可執行的廣告優化建議。

## 專案結構

```
amazonTraining/
├── web/                        # Universe Lab 官網（Next.js Landing）
├── app/
│   ├── main.py                 # FastAPI 對外服務（API + 簡易網頁）
│   ├── streamlit_app.py        # Streamlit 客戶端 UI
│   ├── config.py               # 環境變數設定
│   └── services/
│       ├── report_parser.py    # Excel/CSV 解析與指標摘要
│       ├── knowledge_base.py   # playbook + amazon_official 雙來源 RAG
│       └── llm_analyzer.py     # LLM 分析與建議生成
├── data/
│   ├── amazon_huge_knowledge.txt          # playbook（私有方法論）
│   └── knowledge/
│       ├── amazon_official/               # 官方政策／產品摘要
│       └── changelogs/                    # 變更短記
├── scripts/
│   └── ingest_amazon_official.py          # 重建官方層 embedding
├── uploads/
├── requirements.txt
└── .env.example
```
### 官網（Universe Lab Landing）

```bash
cd web
npm install
npm run dev
```

詳見 `web/README.md`。

## 資料流

```
上傳報表 → 解析/彙總指標 → RAG 檢索知識庫 → LLM 生成建議 → 回傳 Markdown
```

知識庫**不會整份塞進 prompt**；會分段、建立 embedding 快取，再依報表內容分別從 **playbook** 與 **amazon_official** 取 Top-K。

新增／更新官方摘要後：

```bash
python scripts/ingest_amazon_official.py --dry-run   # 只看會索引哪些檔
python scripts/ingest_amazon_official.py --force     # 重建 embedding
# 或自動抓 sources.json 允許頁並摘要：
python scripts/refresh_amazon_official.py
# 然後重啟 uvicorn（若未走 API reload）
```

官網正式上線後建議開啟**週更**（詳見 `data/knowledge/amazon_official/WEEKLY_REFRESH.md`）：
- 主：每週一 00:05 台北 → `bash scripts/cron-weekly-refresh.sh`／外部 cron 打 API
- 備：GitHub Actions 每週一 00:30 台北（repo secret: `OPENAI_API_KEY`）

## 快速開始

```bash
cd /Users/mac/Desktop/amazonTraining
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env
# 編輯 .env，填入 OPENAI_API_KEY
```

### 方式 A：FastAPI（對外 API / 簡易上傳頁）

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- 網頁：http://127.0.0.1:8000/
- OpenAPI：http://127.0.0.1:8000/docs
- 健康檢查：`GET /health`
- 分析：`POST /api/analyze`（multipart：`file` + 選填 `goal`）

### 方式 B：Streamlit（較適合內部/客戶操作介面）

```bash
streamlit run app/streamlit_app.py
```

## 環境變數

| 變數 | 說明 |
|------|------|
| `OPENAI_API_KEY` | 必填 |
| `OPENAI_BASE_URL` | 可接 Azure / OpenRouter 等相容端點 |
| `OPENAI_MODEL` | 預設 `gpt-4o-mini` |
| `OPENAI_EMBEDDING_MODEL` | 預設 `text-embedding-3-small` |
| `KNOWLEDGE_PATH` | playbook 路徑 |
| `AMAZON_OFFICIAL_DIR` | 官方摘要目錄 |
| `CHANGELOGS_DIR` | 變更短記目錄 |
| `RAG_TOP_K_PLAYBOOK` | playbook 檢索數（預設 6） |
| `RAG_TOP_K_OFFICIAL` | 官方層檢索數（預設 3） |
| `RAG_TOP_K` | 相容舊參數（可選） |
| `KNOWLEDGE_REFRESH_SECRET` | 正式環境觸發官方層自動更新的 Bearer |

首次分析會建立 `data/embeddings_cache/`，之後會重用。

## 支援的報表欄位

會自動辨識常見中英文欄位別名，例如：Campaign、Keyword / Search Term、Impressions、Clicks、Spend、Sales、ACOS、ROAS 等。即使部分欄位對不到，仍會把原始欄位與樣例列交給 LLM。
