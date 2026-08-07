"""免費試用額度：依 IP 限制（預設每個 IP 2 次）。"""

from __future__ import annotations

import hashlib
import json
import threading
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from app.config import ROOT_DIR, get_settings

_lock = threading.Lock()


def _store_path() -> Path:
    path = ROOT_DIR / "data" / "ip_trial_usage.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


def hash_ip(ip: str) -> str:
    salt = "universe-lab-trial-v1"
    return hashlib.sha256(f"{salt}:{ip.strip()}".encode("utf-8")).hexdigest()[:32]


def _load() -> dict[str, Any]:
    path = _store_path()
    if not path.exists():
        return {"version": 1, "entries": {}}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {"version": 1, "entries": {}}


def _save(data: dict[str, Any]) -> None:
    path = _store_path()
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def get_client_ip(headers: dict[str, str], fallback: str = "unknown") -> str:
    """Prefer proxy headers when behind Cloudflare / nginx."""
    forwarded = headers.get("x-forwarded-for") or headers.get("X-Forwarded-For")
    if forwarded:
        # first hop is original client
        return forwarded.split(",")[0].strip() or fallback
    real_ip = headers.get("x-real-ip") or headers.get("X-Real-IP")
    if real_ip:
        return real_ip.strip()
    cf = headers.get("cf-connecting-ip") or headers.get("CF-Connecting-IP")
    if cf:
        return cf.strip()
    return fallback


def trial_status(ip: str) -> dict[str, int | bool]:
    settings = get_settings()
    limit = settings.trial_limit_per_ip
    key = hash_ip(ip)
    with _lock:
        data = _load()
        used = int((data.get("entries") or {}).get(key, {}).get("used", 0))
    remaining = max(0, limit - used)
    return {
        "limit": limit,
        "used": used,
        "remaining": remaining,
        "allowed": remaining > 0,
    }


def assert_trial_available(ip: str) -> dict[str, int | bool]:
    status = trial_status(ip)
    if not status["allowed"]:
        raise PermissionError(
            f"此網路 IP 的免費分析次數已用完（上限 {status['limit']} 次）。請升級入門或專業方案後繼續使用。"
        )
    return status


def consume_trial(ip: str) -> dict[str, int | bool]:
    """成功完成一次免費分析後呼叫。"""
    settings = get_settings()
    limit = settings.trial_limit_per_ip
    key = hash_ip(ip)
    now = datetime.now(timezone.utc).isoformat()
    with _lock:
        data = _load()
        entries = data.setdefault("entries", {})
        entry = entries.get(key) or {"used": 0, "first_at": now, "last_at": now}
        used = int(entry.get("used", 0))
        if used >= limit:
            raise PermissionError(
                f"此網路 IP 的免費分析次數已用完（上限 {limit} 次）。請升級入門或專業方案後繼續使用。"
            )
        entry["used"] = used + 1
        entry["last_at"] = now
        if "first_at" not in entry:
            entry["first_at"] = now
        entries[key] = entry
        data["entries"] = entries
        _save(data)
        remaining = max(0, limit - int(entry["used"]))
    return {
        "limit": limit,
        "used": int(entry["used"]),
        "remaining": remaining,
        "allowed": remaining > 0,
    }
