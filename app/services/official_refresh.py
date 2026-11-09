"""從允許清單抓取 Amazon 官方頁 → LLM 摘要 → 寫入 amazon_official/auto → 重建 embedding。

設計原則：
- 只抓 sources.json 允許的 URL（不跟爬全站）
- 不把 HTML 原文整頁塞進知識庫；只存團隊可用的摘要
- 自動產出放 auto/，人工維護檔放根目錄／staging
"""

from __future__ import annotations

import json
import logging
import re
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

import httpx
from openai import OpenAI

from app.config import ROOT_DIR, Settings, get_settings
from app.services.knowledge_base import KnowledgeBase, reset_knowledge_base

logger = logging.getLogger(__name__)

DEFAULT_SOURCES = ROOT_DIR / "data" / "knowledge" / "amazon_official" / "sources.json"


class _TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self._chunks: list[str] = []
        self._skip = 0

    def handle_starttag(self, tag: str, attrs) -> None:  # noqa: ANN001
        if tag in {"script", "style", "noscript", "svg"}:
            self._skip += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "noscript", "svg"} and self._skip:
            self._skip -= 1

    def handle_data(self, data: str) -> None:
        if self._skip:
            return
        text = data.strip()
        if text:
            self._chunks.append(text)

    def text(self) -> str:
        joined = " ".join(self._chunks)
        return re.sub(r"\s+", " ", joined).strip()


def html_to_text(html: str) -> str:
    parser = _TextExtractor()
    try:
        parser.feed(html)
        parser.close()
    except Exception:
        return re.sub(r"<[^>]+>", " ", html)
    return parser.text()


def load_sources(path: Path | None = None) -> dict[str, Any]:
    src = path or DEFAULT_SOURCES
    if not src.exists():
        raise FileNotFoundError(f"找不到 sources.json：{src}")
    return json.loads(src.read_text(encoding="utf-8"))


def _slug(source_id: str) -> str:
    return re.sub(r"[^a-zA-Z0-9_-]+", "-", source_id).strip("-").lower() or "source"


def summarize_page(
    client: OpenAI,
    *,
    model: str,
    title: str,
    url: str,
    page_text: str,
    locale: str,
) -> str:
    clipped = page_text[:12000]
    system = (
        "You summarize Amazon Advertising / Seller help pages for an internal Ads SOP agent. "
        "Write a concise operator-facing markdown summary (not a full mirror of the page). "
        "Do not invent policy clauses that are not supported by the provided text. "
        "If the page is thin or blocked, say so explicitly."
    )
    user = f"""Source title: {title}
Source URL: {url}
Locale hint: {locale}

Extracted page text:
\"\"\"
{clipped}
\"\"\"

Write markdown with these sections when possible:
## Summary
## Operator implications (what Ads SOP writers must respect)
## Product / policy notes
## Gaps / verify live page

Keep under ~800 words. English is fine even if locale is zh.
"""
    resp = client.chat.completions.create(
        model=model,
        temperature=0.2,
        messages=[
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
    )
    return (resp.choices[0].message.content or "").strip()


def write_auto_doc(
    *,
    out_dir: Path,
    source_id: str,
    title: str,
    url: str,
    locale: str,
    body: str,
) -> Path:
    out_dir.mkdir(parents=True, exist_ok=True)
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    path = out_dir / f"auto-{_slug(source_id)}.md"
    front = (
        f"---\n"
        f"title: {title} (auto summary)\n"
        f"source_url: {url}\n"
        f"fetched_at: {today}\n"
        f"locale: {locale}\n"
        f"status: auto\n"
        f"source_id: {source_id}\n"
        f"---\n\n"
    )
    path.write_text(front + body.strip() + "\n", encoding="utf-8")
    return path


def write_refresh_changelog(changelogs_dir: Path, results: list[dict[str, Any]]) -> Path:
    changelogs_dir.mkdir(parents=True, exist_ok=True)
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    path = changelogs_dir / f"{today}-auto-refresh-{stamp}.md"
    lines = [
        "---",
        f"title: Auto refresh Amazon official layer",
        f"source_url: https://universelabai.com",
        f"fetched_at: {today}",
        "locale: en",
        "status: auto",
        "---",
        "",
        f"# Auto refresh — {today}",
        "",
    ]
    for r in results:
        status = r.get("status")
        lines.append(f"- `{r.get('id')}` → **{status}** {r.get('detail', '')}")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return path


def fetch_url(url: str, user_agent: str, timeout: float = 30.0) -> str:
    headers = {
        "User-Agent": user_agent,
        "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.8",
    }
    with httpx.Client(follow_redirects=True, timeout=timeout, headers=headers) as client:
        resp = client.get(url)
        resp.raise_for_status()
        return resp.text


def refresh_official_knowledge(
    settings: Settings | None = None,
    *,
    force_ingest: bool = True,
    sources_path: Path | None = None,
) -> dict[str, Any]:
    settings = settings or get_settings()
    catalog = load_sources(sources_path)
    user_agent = str(catalog.get("user_agent") or "UniverseLabKnowledgeBot/1.0")
    sources = [s for s in catalog.get("sources", []) if s.get("enabled", True)]

    if not settings.has_valid_api_key():
        raise RuntimeError("需要有效 OPENAI_API_KEY 才能摘要與重建 embedding")

    client = OpenAI(api_key=settings.require_api_key(), base_url=settings.openai_base_url)
    auto_dir = settings.amazon_official_path / "auto"
    results: list[dict[str, Any]] = []

    for src in sources:
        sid = str(src.get("id") or "unknown")
        url = str(src.get("url") or "").strip()
        title = str(src.get("title") or sid)
        locale = str(src.get("locale") or "en")
        if not url.startswith("https://"):
            results.append({"id": sid, "status": "skipped", "detail": "url must be https"})
            continue
        try:
            html = fetch_url(url, user_agent=user_agent)
            text = html_to_text(html)
            if len(text) < 200:
                results.append(
                    {
                        "id": sid,
                        "status": "thin_page",
                        "detail": f"extracted {len(text)} chars — wrote placeholder",
                    }
                )
                body = (
                    f"## Summary\nPage fetch returned little usable text ({len(text)} chars). "
                    f"Verify live: {url}\n\n## Operator implications\n"
                    "Do not invent policy. Re-check the live Amazon page before SOP changes.\n"
                )
            else:
                body = summarize_page(
                    client,
                    model=settings.openai_model,
                    title=title,
                    url=url,
                    page_text=text,
                    locale=locale,
                )
                results.append({"id": sid, "status": "ok", "detail": f"chars={len(text)}"})
            out = write_auto_doc(
                out_dir=auto_dir,
                source_id=sid,
                title=title,
                url=url,
                locale=locale,
                body=body,
            )
            results[-1]["path"] = _rel(out)
        except Exception as e:
            logger.exception("refresh failed for %s", sid)
            results.append({"id": sid, "status": "error", "detail": str(e)[:300]})

    changelog = write_refresh_changelog(settings.changelogs_path, results)

    ingest_stats = {"playbook": 0, "official": 0, "total": 0}
    if force_ingest:
        kb = KnowledgeBase(settings)
        kb.load(client, force_rebuild=True)
        reset_knowledge_base()
        ingest_stats = {
            "playbook": kb.stats.get("playbook", 0),
            "official": kb.stats.get("official", 0),
            "total": len(kb.chunks),
        }

    return {
        "ok": True,
        "fetched_at": datetime.now(timezone.utc).isoformat(),
        "results": results,
        "changelog": _rel(changelog),
        "ingest": ingest_stats,
    }


def _rel(path: Path) -> str:
    try:
        return str(path.resolve().relative_to(ROOT_DIR.resolve()))
    except ValueError:
        return str(path)
