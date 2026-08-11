#!/usr/bin/env bash
# Rebuild web if needed and start durable local UI + API.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -f web/out/index.html ]]; then
  (cd web && npm run build)
fi

if ! lsof -nP -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1; then
  (cd web && nohup npx --yes serve out -l 3000 > /tmp/amazon-serve.log 2>&1 &)
  echo "Frontend starting: http://127.0.0.1:3000"
else
  echo "Frontend already on :3000"
fi

if ! lsof -nP -iTCP:8000 -sTCP:LISTEN >/dev/null 2>&1; then
  PY="$ROOT/.venv/bin/python"
  if [[ ! -x "$PY" ]]; then PY="$(command -v python3)"; fi
  nohup "$PY" -m uvicorn app.main:app --host 127.0.0.1 --port 8000 > /tmp/amazon-uvicorn.log 2>&1 &
  echo "API starting: http://127.0.0.1:8000"
else
  echo "API already on :8000"
fi

sleep 2
curl -s -o /dev/null -w "Frontend http://127.0.0.1:3000 -> %{http_code}\n" http://127.0.0.1:3000 || true
curl -s -o /dev/null -w "API http://127.0.0.1:8000/docs -> %{http_code}\n" http://127.0.0.1:8000/docs || true
