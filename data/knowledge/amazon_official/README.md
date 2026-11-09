# Amazon Official knowledge layer

這層放 **Amazon Ads／Seller 官方政策與產品說明的摘要**，供 RAG 與私有 playbook（`data/amazon_huge_knowledge.txt`）分開檢索。

## 規則

1. **不要整頁貼上官方 Help 全文**（版權／TOS）。寫團隊自己的摘要，並標 `source_url`。
2. 檔案格式：`.md` 或 `.txt`；建議用 YAML front matter（見下方）。
3. 新增／修改後跑：

```bash
python scripts/ingest_amazon_official.py
```

4. 政策類建議先放 `staging/`，人工審過再移到本目錄正式區。
5. `changelogs/` 放「某日政策／產品變更」短記，會一併 ingest。

## Front matter 範例

```yaml
---
title: Sponsored Products — bid & match types (summary)
source_url: https://advertising.amazon.com/help
fetched_at: 2026-11-08
locale: en
status: reviewed
---
```

## 與 playbook 的優先序（分析時）

報表數據 > playbook 方法論 > 本層官方摘要（合規相關以本層為準）。
