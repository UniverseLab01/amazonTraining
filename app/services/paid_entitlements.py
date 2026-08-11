"""付費方案額度：依 email 儲存（Paddle webhook 寫入）。"""

from __future__ import annotations

import json
import threading
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from app.config import ROOT_DIR

_lock = threading.Lock()

PLAN_QUOTA = {
    "starter": 10,
    "pro": 20,
}


def _store_path() -> Path:
    path = ROOT_DIR / "data" / "paid_entitlements.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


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


def normalize_email(email: str) -> str:
    return (email or "").strip().lower()


def get_entitlement(email: str) -> dict[str, Any] | None:
    key = normalize_email(email)
    if not key:
        return None
    with _lock:
        data = _load()
        entry = (data.get("entries") or {}).get(key)
        if not entry:
            return None
        return dict(entry)


def grant_plan(
    email: str,
    plan: str,
    *,
    source: str = "paddle",
    txn_id: str = "",
    reset_quota: bool = True,
) -> dict[str, Any]:
    plan_key = (plan or "").strip().lower()
    if plan_key not in PLAN_QUOTA:
        raise ValueError("plan must be starter or pro")
    key = normalize_email(email)
    if not key:
        raise ValueError("email required")
    quota = PLAN_QUOTA[plan_key]
    now = datetime.now(timezone.utc).isoformat()
    with _lock:
        data = _load()
        entries = data.setdefault("entries", {})
        prev = entries.get(key) or {}
        remaining = quota if reset_quota else int(prev.get("remaining", quota))
        entry = {
            "email": key,
            "plan": plan_key,
            "quota": quota,
            "remaining": remaining,
            "source": source,
            "last_txn_id": txn_id or prev.get("last_txn_id", ""),
            "updated_at": now,
            "created_at": prev.get("created_at") or now,
        }
        entries[key] = entry
        data["entries"] = entries
        _save(data)
        return dict(entry)


def consume_one(email: str) -> dict[str, Any]:
    key = normalize_email(email)
    if not key:
        raise ValueError("email required")
    with _lock:
        data = _load()
        entries = data.setdefault("entries", {})
        entry = entries.get(key)
        if not entry:
            raise PermissionError("找不到付費方案，請先完成訂閱。")
        remaining = int(entry.get("remaining", 0))
        if remaining <= 0:
            raise PermissionError("付費分析次數已用完，請續訂或升級方案。")
        entry["remaining"] = remaining - 1
        entry["updated_at"] = datetime.now(timezone.utc).isoformat()
        entries[key] = entry
        data["entries"] = entries
        _save(data)
        return dict(entry)
