"""
FastAPI 對外服務入口。

啟動：
  uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field

from app.config import ROOT_DIR, get_settings
from app.services.ip_quota import (
    assert_trial_available,
    consume_trial,
    get_client_ip,
    trial_status,
)
from app.services.llm_analyzer import AdsAnalyzer
from app.services.knowledge_base import reset_knowledge_base
from app.services.official_refresh import refresh_official_knowledge
from app.services.paid_entitlements import consume_one as consume_paid
from app.services.paid_entitlements import get_entitlement as get_paid_entitlement
from app.services.paddle_webhook import handle_paddle_event, verify_paddle_signature
from app.services.report_parser import parse_uploaded_report

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

ALLOWED_SUFFIX = {".xlsx", ".xls", ".csv"}


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()
    settings.upload_path.mkdir(parents=True, exist_ok=True)
    logger.info("Upload dir: %s", settings.upload_path)
    logger.info("Knowledge: %s (exists=%s)", settings.knowledge_file, settings.knowledge_file.exists())
    if not settings.has_valid_api_key():
        logger.warning("OPENAI_API_KEY 尚未設定或仍是範例值，請編輯 %s 後重啟服務", ROOT_DIR / ".env")
        app.state.analyzer = None
    elif settings.knowledge_file.exists():
        try:
            analyzer = AdsAnalyzer(settings)
            analyzer.ensure_knowledge_ready()
            app.state.analyzer = analyzer
            logger.info("Knowledge base ready")
        except Exception as e:
            logger.warning("啟動時知識庫預載失敗（首次分析時會重試）: %s", e)
            app.state.analyzer = None
    else:
        app.state.analyzer = None
    yield


app = FastAPI(
    title="Amazon Ads 智能分析服務",
    description="上傳亞馬遜廣告報表，以 APAC 廣告戰略總監視角輸出：核心診斷、數據歸因、戰略思維、即刻執行 SOP。",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_settings().cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeResponse(BaseModel):
    advice_markdown: str
    model: str
    retrieved_sources: List[Dict[str, Any]] = Field(default_factory=list)
    summary: Optional[Dict[str, Any]] = None
    plan: str = "trial"
    locale: Optional[str] = None
    trial_remaining: Optional[int] = None
    trial_limit: Optional[int] = None
    paid_remaining: Optional[int] = None
    paid_quota: Optional[int] = None


class TrialQuotaResponse(BaseModel):
    limit: int
    used: int
    remaining: int
    allowed: bool


class PaidEntitlementResponse(BaseModel):
    email: str
    plan: str
    quota: int
    remaining: int
    updated_at: Optional[str] = None


def _get_analyzer() -> AdsAnalyzer:
    analyzer = getattr(app.state, "analyzer", None)
    if analyzer is None:
        try:
            analyzer = AdsAnalyzer()
            analyzer.ensure_knowledge_ready()
            app.state.analyzer = analyzer
        except Exception as e:
            raise HTTPException(status_code=503, detail=str(e)) from e
    return analyzer


@app.get("/", response_class=HTMLResponse)
def home():
    return """
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Amazon Ads 智能分析</title>
  <style>
    :root {
      --bg: #0f1419;
      --panel: #1a222d;
      --text: #e8eef4;
      --muted: #9aabb8;
      --accent: #ff9900;
      --line: #2a3544;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; font-family: "Segoe UI", "Noto Sans TC", sans-serif;
      background: radial-gradient(1200px 600px at 10% -10%, #243044, transparent),
                  radial-gradient(900px 500px at 100% 0%, #2a1f12, transparent), var(--bg);
      color: var(--text); min-height: 100vh;
    }
    main { max-width: 860px; margin: 0 auto; padding: 48px 20px 80px; }
    h1 { font-size: 1.8rem; margin: 0 0 8px; letter-spacing: 0.02em; }
    .sub { color: var(--muted); margin-bottom: 28px; line-height: 1.6; }
    form {
      background: var(--panel); border: 1px solid var(--line);
      border-radius: 14px; padding: 24px; display: grid; gap: 14px;
    }
    label { font-size: 0.9rem; color: var(--muted); }
    input[type=file], textarea, input[type=text] {
      width: 100%; background: #121820; color: var(--text);
      border: 1px solid var(--line); border-radius: 8px; padding: 10px 12px;
    }
    textarea { min-height: 72px; resize: vertical; }
    button {
      background: var(--accent); color: #111; border: 0; border-radius: 8px;
      padding: 12px 18px; font-weight: 700; cursor: pointer; width: fit-content;
    }
    button:disabled { opacity: 0.6; cursor: wait; }
    #out {
      margin-top: 24px; background: var(--panel); border: 1px solid var(--line);
      border-radius: 14px; padding: 20px; white-space: pre-wrap; line-height: 1.55;
      display: none;
    }
    .err { color: #ff8a8a; }
    a { color: var(--accent); }
  </style>
</head>
<body>
<main>
  <h1>Amazon Ads 智能分析</h1>
  <p class="sub">上傳 SP/SB/SD 報表，系統以戰略總監視角輸出【核心診斷】【數據解讀與歸因】【戰略思維】【即刻執行 SOP】。
    API 文件：<a href="/docs">/docs</a>　·　Streamlit UI：<code>streamlit run app/streamlit_app.py</code>
  </p>
  <form id="f">
    <div>
      <label>廣告報表檔案</label>
      <input type="file" name="file" accept=".xlsx,.xls,.csv" required />
    </div>
    <div>
      <label>優化目標（選填）</label>
      <textarea name="goal" placeholder="例：把 ACOS 壓到 25% 以下，並找出可擴量的搜尋詞"></textarea>
    </div>
    <button type="submit" id="btn">開始分析</button>
  </form>
  <div id="out"></div>
</main>
<script>
const f = document.getElementById('f');
const out = document.getElementById('out');
const btn = document.getElementById('btn');
f.addEventListener('submit', async (e) => {
  e.preventDefault();
  out.style.display = 'block';
  out.className = '';
  out.textContent = '分析中，請稍候（首次會建立知識庫向量，可能較久）…';
  btn.disabled = true;
  const fd = new FormData(f);
  try {
    const res = await fetch('/api/analyze', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || JSON.stringify(data));
    out.textContent = data.advice_markdown;
  } catch (err) {
    out.className = 'err';
    out.textContent = '錯誤：' + err.message;
  } finally {
    btn.disabled = false;
  }
});
</script>
</body>
</html>
"""


@app.get("/health")
def health():
    settings = get_settings()
    kb_stats = {}
    analyzer = getattr(app.state, "analyzer", None)
    if analyzer is not None and getattr(analyzer, "kb", None) is not None:
        kb_stats = dict(getattr(analyzer.kb, "stats", {}) or {})
    return {
        "status": "ok",
        "knowledge_exists": settings.knowledge_file.exists(),
        "official_dir_exists": settings.amazon_official_path.exists(),
        "kb_ready": bool(analyzer),
        "kb_chunks": kb_stats,
        "api_key_configured": settings.has_valid_api_key(),
        "model": settings.openai_model,
    }


@app.post("/api/admin/refresh-official-knowledge")
def admin_refresh_official_knowledge(request: Request):
    """排程／手動更新 Amazon 官方摘要層。需 Authorization: Bearer <KNOWLEDGE_REFRESH_SECRET>。"""
    settings = get_settings()
    secret = (settings.knowledge_refresh_secret or "").strip()
    if not secret:
        raise HTTPException(
            status_code=503,
            detail="未設定 KNOWLEDGE_REFRESH_SECRET，拒絕刷新。",
        )
    auth = request.headers.get("authorization") or request.headers.get("Authorization") or ""
    token = auth.removeprefix("Bearer ").strip() if auth.lower().startswith("bearer ") else ""
    if not token or token != secret:
        raise HTTPException(status_code=401, detail="Unauthorized")

    try:
        result = refresh_official_knowledge(settings, force_ingest=True)
    except Exception as e:
        logger.exception("official knowledge refresh failed")
        raise HTTPException(status_code=502, detail=str(e)[:500]) from e

    # 讓運行中的 API 立刻載入新索引
    try:
        reset_knowledge_base()
        analyzer = AdsAnalyzer(settings)
        analyzer.ensure_knowledge_ready()
        app.state.analyzer = analyzer
        result["reloaded"] = True
        result["kb_chunks"] = dict(analyzer.kb.stats)
    except Exception as e:
        logger.warning("refresh ok but reload failed: %s", e)
        result["reloaded"] = False
        result["reload_error"] = str(e)[:300]

    return result


@app.get("/api/trial-quota", response_model=TrialQuotaResponse)
def get_trial_quota(request: Request):
    """查詢目前 IP 剩餘免費次數。"""
    ip = get_client_ip({k.lower(): v for k, v in request.headers.items()}, request.client.host if request.client else "unknown")
    status = trial_status(ip)
    return TrialQuotaResponse(
        limit=int(status["limit"]),
        used=int(status["used"]),
        remaining=int(status["remaining"]),
        allowed=bool(status["allowed"]),
    )


@app.get("/api/paid-entitlement", response_model=PaidEntitlementResponse)
def paid_entitlement(email: str):
    """依結帳 email 查詢伺服器端付費額度（Paddle webhook 寫入後可用）。"""
    entry = get_paid_entitlement(email)
    if not entry:
        raise HTTPException(status_code=404, detail="找不到此 email 的付費方案")
    return PaidEntitlementResponse(
        email=str(entry["email"]),
        plan=str(entry["plan"]),
        quota=int(entry["quota"]),
        remaining=int(entry["remaining"]),
        updated_at=entry.get("updated_at"),
    )


@app.post("/api/webhooks/paddle")
async def paddle_webhook(request: Request):
    """Paddle Billing webhook：transaction.completed / subscription.* → 開通額度。"""
    import json as _json

    raw = await request.body()
    sig = request.headers.get("Paddle-Signature") or request.headers.get("paddle-signature")
    if not verify_paddle_signature(raw, sig):
        raise HTTPException(status_code=401, detail="Invalid Paddle signature")
    try:
        payload = _json.loads(raw.decode("utf-8"))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid JSON: {e}") from e
    result = handle_paddle_event(payload if isinstance(payload, dict) else {})
    if not result.get("ok") and result.get("error") == "missing_email_or_plan":
        # 回 200 避免 Paddle 無限重試；錯誤已記 log，待補 price id mapping
        logger.warning("Paddle webhook not applied: %s", result)
        return result
    return result


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_report(
    request: Request,
    file: UploadFile = File(..., description="Amazon Ads 報表 Excel/CSV"),
    goal: str = Form("", description="客戶優化目標"),
    plan: str = Form("trial", description="trial | starter | pro"),
    email: str = Form("", description="結帳 email（付費額度同步）"),
    locale: str = Form("zh-TW", description="zh-TW | zh-CN | en — 分析結果語言"),
):
    settings = get_settings()
    if not settings.has_valid_api_key():
        raise HTTPException(
            status_code=401,
            detail=(
                "尚未設定有效的 OPENAI_API_KEY。"
                f"請編輯 {ROOT_DIR / '.env'}，把 OPENAI_API_KEY 改成真實金鑰後重啟服務。"
                "取得金鑰：https://platform.openai.com/account/api-keys"
            ),
        )

    plan_key = (plan or "trial").strip().lower()
    if plan_key not in {"trial", "starter", "pro"}:
        raise HTTPException(status_code=400, detail="plan 僅支援 trial / starter / pro")

    ip = get_client_ip(
        {k.lower(): v for k, v in request.headers.items()},
        request.client.host if request.client else "unknown",
    )

    # 免費方案：後端依 IP 強制上限（預設 2 次）
    # 付費方案：若有 email 且 webhook 已開通，則依伺服器額度扣次
    trial_meta: Optional[dict] = None
    paid_meta: Optional[dict] = None
    billing_email = (email or "").strip().lower()
    if plan_key == "trial":
        try:
            assert_trial_available(ip)
        except PermissionError as e:
            raise HTTPException(status_code=429, detail=str(e)) from e
    elif billing_email:
        entry = get_paid_entitlement(billing_email)
        if entry is not None:
            if int(entry.get("remaining", 0)) <= 0:
                raise HTTPException(
                    status_code=429,
                    detail="付費分析次數已用完，請續訂或升級方案。",
                )
            try:
                paid_meta = consume_paid(billing_email)
            except PermissionError as e:
                raise HTTPException(status_code=429, detail=str(e)) from e

    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in ALLOWED_SUFFIX:
        raise HTTPException(status_code=400, detail="僅支援 .xlsx / .xls / .csv")

    raw = await file.read()
    max_bytes = settings.max_upload_mb * 1024 * 1024
    if len(raw) > max_bytes:
        raise HTTPException(status_code=400, detail=f"檔案超過 {settings.max_upload_mb}MB 限制")
    if not raw:
        raise HTTPException(status_code=400, detail="空檔案")

    try:
        _, summary, report_text = parse_uploaded_report(raw, file.filename or "report.csv")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    except Exception as e:
        logger.exception("報表解析失敗")
        raise HTTPException(status_code=400, detail=f"報表解析失敗: {e}") from e

    try:
        analyzer = _get_analyzer()
        result = analyzer.analyze(
            report_text,
            extra_goal=goal,
            summary=summary,
            locale=locale,
        )
    except HTTPException:
        raise
    except Exception as e:
        msg = str(e)
        if "invalid_api_key" in msg or "Incorrect API key" in msg or "401" in msg:
            raise HTTPException(
                status_code=401,
                detail=(
                    "OpenAI API Key 無效。"
                    f"請檢查 {ROOT_DIR / '.env'} 的 OPENAI_API_KEY 是否正確，存檔後重啟服務。"
                ),
            ) from e
        logger.exception("LLM 分析失敗")
        raise HTTPException(status_code=502, detail=f"分析失敗: {e}") from e

    if plan_key == "trial":
        try:
            trial_meta = consume_trial(ip)
        except PermissionError as e:
            # 分析已完成但額度競態用盡：仍回傳結果，並標示剩餘 0
            logger.warning("trial consume race: %s", e)
            trial_meta = trial_status(ip)

    return AnalyzeResponse(
        **result,
        plan=plan_key,
        trial_remaining=int(trial_meta["remaining"]) if trial_meta else None,
        trial_limit=int(trial_meta["limit"]) if trial_meta else None,
        paid_remaining=int(paid_meta["remaining"]) if paid_meta else None,
        paid_quota=int(paid_meta["quota"]) if paid_meta else None,
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
