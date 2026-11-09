#!/usr/bin/env python3
"""抓取 sources.json 允許的 Amazon 官方頁 → 摘要 → 重建 RAG。

用法：
  python scripts/refresh_amazon_official.py
  python scripts/refresh_amazon_official.py --no-ingest
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def main() -> int:
    parser = argparse.ArgumentParser(description="Refresh amazon_official auto summaries")
    parser.add_argument("--no-ingest", action="store_true", help="只寫摘要，不重建 embedding")
    args = parser.parse_args()

    from app.services.official_refresh import refresh_official_knowledge

    result = refresh_official_knowledge(force_ingest=not args.no_ingest)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    errors = [r for r in result.get("results", []) if r.get("status") == "error"]
    return 1 if errors and not result.get("ingest", {}).get("total") else 0


if __name__ == "__main__":
    raise SystemExit(main())
