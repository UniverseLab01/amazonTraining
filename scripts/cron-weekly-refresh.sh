#!/usr/bin/env bash
# 週更：觸發正式 API 刷新 Amazon 官方知識層
# 建議排程：每週一 00:05（台北時間）
#
# 用法：
#   export KNOWLEDGE_REFRESH_SECRET='你的密鑰'
#   export API_BASE='https://api.universelabai.com'   # 上線後改成正式 API
#   bash scripts/cron-weekly-refresh.sh
#
# 本機測試可用：
#   API_BASE=http://127.0.0.1:8000 bash scripts/cron-weekly-refresh.sh
set -euo pipefail

API_BASE="${API_BASE:-https://api.universelabai.com}"
SECRET="${KNOWLEDGE_REFRESH_SECRET:-}"
URL="${API_BASE%/}/api/admin/refresh-official-knowledge"

if [[ -z "$SECRET" ]]; then
  echo "ERROR: 請設定環境變數 KNOWLEDGE_REFRESH_SECRET" >&2
  exit 1
fi

echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] POST $URL"
HTTP=$(curl -sS -o /tmp/ul-knowledge-refresh.json -w "%{http_code}" \
  -X POST "$URL" \
  -H "Authorization: Bearer ${SECRET}" \
  -H "Content-Type: application/json" \
  --max-time 600)

echo "HTTP $HTTP"
python3 - <<'PY' || cat /tmp/ul-knowledge-refresh.json
import json
from pathlib import Path
p = Path("/tmp/ul-knowledge-refresh.json")
data = json.loads(p.read_text(encoding="utf-8"))
print(json.dumps(data, ensure_ascii=False, indent=2)[:4000])
PY

if [[ "$HTTP" != "200" ]]; then
  exit 1
fi
