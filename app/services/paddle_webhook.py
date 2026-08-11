"""Paddle Billing webhook：驗證簽章並開通付費額度。"""

from __future__ import annotations

import hashlib
import hmac
import logging
import time
from typing import Any

from app.config import get_settings
from app.services.paid_entitlements import grant_plan

logger = logging.getLogger(__name__)


def _price_plan_map() -> dict[str, str]:
    s = get_settings()
    mapping: dict[str, str] = {}
    pairs = [
        (s.paddle_price_starter_usd, "starter"),
        (s.paddle_price_starter_twd, "starter"),
        (s.paddle_price_starter_cny, "starter"),
        (s.paddle_price_pro_usd, "pro"),
        (s.paddle_price_pro_twd, "pro"),
        (s.paddle_price_pro_cny, "pro"),
    ]
    for price_id, plan in pairs:
        pid = (price_id or "").strip()
        if pid:
            mapping[pid] = plan
    return mapping


def verify_paddle_signature(raw_body: bytes, signature_header: str | None) -> bool:
    """Paddle Billing: Paddle-Signature = ts=...;h1=..."""
    secret = (get_settings().paddle_webhook_secret or "").strip()
    if not secret:
        # 未設定密鑰時僅記錄，方便本機開發；正式環境務必設定
        logger.warning("PADDLE_WEBHOOK_SECRET 未設定，略過簽章驗證")
        return True
    if not signature_header:
        return False

    parts: dict[str, str] = {}
    for item in signature_header.split(";"):
        item = item.strip()
        if "=" in item:
            k, v = item.split("=", 1)
            parts[k.strip()] = v.strip()
    ts = parts.get("ts")
    h1 = parts.get("h1")
    if not ts or not h1:
        return False
    try:
        ts_i = int(ts)
    except ValueError:
        return False
    # 允許 5 分鐘時鐘差
    if abs(int(time.time()) - ts_i) > 300:
        return False

    signed = f"{ts}:{raw_body.decode('utf-8')}".encode("utf-8")
    expected = hmac.new(secret.encode("utf-8"), signed, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, h1)


def _extract_email(payload: dict[str, Any]) -> str:
    data = payload.get("data") or {}
    # transaction / subscription shapes
    for key in ("customer", "custom_data"):
        node = data.get(key) or {}
        if isinstance(node, dict):
            email = node.get("email") or node.get("customer_email")
            if email:
                return str(email)
    email = data.get("email") or data.get("customer_email")
    if email:
        return str(email)
    # nested details
    details = data.get("details") or {}
    totals = details.get("totals") if isinstance(details, dict) else None
    _ = totals
    return ""


def _extract_price_ids(payload: dict[str, Any]) -> list[str]:
    data = payload.get("data") or {}
    ids: list[str] = []
    items = data.get("items") or data.get("details", {}).get("line_items") or []
    if isinstance(items, list):
        for item in items:
            if not isinstance(item, dict):
                continue
            price = item.get("price") or {}
            pid = price.get("id") if isinstance(price, dict) else None
            if not pid:
                pid = item.get("price_id")
            if pid:
                ids.append(str(pid))
    # subscription.items
    sub_items = data.get("items") if data.get("items") else None
    if isinstance(sub_items, list):
        for item in sub_items:
            if isinstance(item, dict):
                price = item.get("price") or {}
                if isinstance(price, dict) and price.get("id"):
                    ids.append(str(price["id"]))
    return list(dict.fromkeys(ids))


def handle_paddle_event(payload: dict[str, Any]) -> dict[str, Any]:
    event_type = str(payload.get("event_type") or payload.get("eventType") or "")
    interesting = {
        "transaction.completed",
        "subscription.activated",
        "subscription.updated",
        "subscription.created",
    }
    if event_type and event_type not in interesting:
        return {"ok": True, "ignored": True, "event_type": event_type}

    email = _extract_email(payload)
    price_ids = _extract_price_ids(payload)
    mapping = _price_plan_map()
    plan = None
    for pid in price_ids:
        if pid in mapping:
            plan = mapping[pid]
            break

    # fallback: custom_data.plan
    data = payload.get("data") or {}
    custom = data.get("custom_data") or {}
    if not plan and isinstance(custom, dict):
        cand = str(custom.get("plan") or "").lower()
        if cand in {"starter", "pro"}:
            plan = cand

    txn_id = str(data.get("id") or payload.get("notification_id") or "")

    if not email or not plan:
        logger.warning(
            "Paddle webhook missing email/plan event=%s email=%s prices=%s",
            event_type,
            bool(email),
            price_ids,
        )
        return {
            "ok": False,
            "error": "missing_email_or_plan",
            "event_type": event_type,
            "price_ids": price_ids,
        }

    entry = grant_plan(email, plan, source="paddle", txn_id=txn_id, reset_quota=True)
    logger.info("Granted %s to %s via %s", plan, email, event_type)
    return {"ok": True, "event_type": event_type, "entitlement": entry}
