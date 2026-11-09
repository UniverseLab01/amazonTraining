#!/usr/bin/env python3
"""掃描 amazon_official／changelogs，重建雙來源 RAG embedding 快取。

用法（專案根目錄）：
  python scripts/ingest_amazon_official.py
  python scripts/ingest_amazon_official.py --force
  python scripts/ingest_amazon_official.py --dry-run

需要 .env 內有效 OPENAI_API_KEY（重建 embedding 時）。
staging/ 目錄不會進入索引。
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def main() -> int:
    parser = argparse.ArgumentParser(description="Ingest amazon_official + changelogs into RAG cache")
    parser.add_argument("--force", action="store_true", help="忽略既有 embedding 快取並重建")
    parser.add_argument("--dry-run", action="store_true", help="只列出檔案／分段，不呼叫 embedding API")
    args = parser.parse_args()

    from app.config import get_settings
    from app.services.knowledge_base import KnowledgeBase, reset_knowledge_base

    settings = get_settings()
    kb = KnowledgeBase(settings)

    official_files = []
    for root in (settings.amazon_official_path, settings.changelogs_path):
        if not root.exists():
            print(f"[skip] missing dir: {root}")
            continue
        for path in sorted(root.rglob("*")):
            if not path.is_file():
                continue
            if path.name.lower() in {"readme.md", ".gitkeep"}:
                continue
            if "staging" in path.parts:
                print(f"[staging skip] {path.relative_to(settings.knowledge_root)}")
                continue
            if path.suffix.lower() not in {".md", ".txt"}:
                continue
            official_files.append(path)

    print("=== Dual-source knowledge ingest ===")
    print(f"playbook:  {settings.knowledge_file} (exists={settings.knowledge_file.exists()})")
    print(f"official:  {settings.amazon_official_path}")
    print(f"changelogs:{settings.changelogs_path}")
    print(f"official docs to index: {len(official_files)}")
    for p in official_files:
        print(f"  - {p.relative_to(settings.knowledge_root)}")

    if args.dry_run:
        # 只做分段統計，不寫 cache
        playbook = kb._load_playbook_chunks()
        official = kb._load_official_chunks()
        print(f"dry-run chunks: playbook={len(playbook)} official={len(official)}")
        return 0

    if not settings.has_valid_api_key():
        print("ERROR: 需要有效 OPENAI_API_KEY 才能建立 embedding。", file=sys.stderr)
        return 1

    from openai import OpenAI

    client = OpenAI(api_key=settings.require_api_key(), base_url=settings.openai_base_url)
    kb.load(client, force_rebuild=args.force)
    reset_knowledge_base()

    print(
        f"OK: indexed playbook={kb.stats['playbook']} official={kb.stats['official']} "
        f"total={len(kb.chunks)}"
    )
    print("Restart uvicorn / Fly API so the running process reloads the new cache.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
