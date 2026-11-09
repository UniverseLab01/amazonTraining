"""應用設定：從環境變數 / .env 讀取。"""

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parent.parent

_PLACEHOLDER_KEYS = {
    "",
    "sk-your-key-here",
    "sk-xxx",
    "your-api-key",
    "changeme",
}


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=str(ROOT_DIR / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    openai_api_key: str = ""
    openai_base_url: str = "https://api.openai.com/v1"
    openai_model: str = "gpt-4o-mini"
    openai_embedding_model: str = "text-embedding-3-small"

    knowledge_path: str = str(ROOT_DIR / "data" / "amazon_huge_knowledge.txt")
    # 官方政策／產品摘要 + changelogs（雙來源 RAG）
    amazon_official_dir: str = str(ROOT_DIR / "data" / "knowledge" / "amazon_official")
    changelogs_dir: str = str(ROOT_DIR / "data" / "knowledge" / "changelogs")
    rag_top_k: int = 8  # 相容舊設定；實際以 playbook + official 為準
    rag_top_k_playbook: int = 6
    rag_top_k_official: int = 3
    rag_chunk_max_chars: int = 2000

    # 正式環境排程／手動觸發官方層更新（Bearer token）
    knowledge_refresh_secret: str = ""

    upload_dir: str = str(ROOT_DIR / "uploads")
    max_upload_mb: int = 20
    trial_limit_per_ip: int = 2

    # CORS：逗號分隔正式官網來源，例如 https://universelab.com,https://www.universelab.com
    allowed_origins: str = "*"

    # Paddle Billing webhook + price IDs（pri_...）
    paddle_webhook_secret: str = ""
    paddle_price_starter_usd: str = ""
    paddle_price_starter_twd: str = ""
    paddle_price_starter_cny: str = ""
    paddle_price_pro_usd: str = ""
    paddle_price_pro_twd: str = ""
    paddle_price_pro_cny: str = ""

    @property
    def cors_origins(self) -> list[str]:
        raw = (self.allowed_origins or "*").strip()
        if raw == "*":
            return ["*"]
        return [o.strip() for o in raw.split(",") if o.strip()]

    @property
    def knowledge_file(self) -> Path:
        path = Path(self.knowledge_path)
        if not path.is_absolute():
            path = ROOT_DIR / path
        return path

    @property
    def knowledge_root(self) -> Path:
        return ROOT_DIR / "data" / "knowledge"

    @property
    def amazon_official_path(self) -> Path:
        path = Path(self.amazon_official_dir)
        if not path.is_absolute():
            path = ROOT_DIR / path
        return path

    @property
    def changelogs_path(self) -> Path:
        path = Path(self.changelogs_dir)
        if not path.is_absolute():
            path = ROOT_DIR / path
        return path

    @property
    def upload_path(self) -> Path:
        path = Path(self.upload_dir)
        if not path.is_absolute():
            path = ROOT_DIR / path
        return path

    @property
    def embeddings_cache_dir(self) -> Path:
        return ROOT_DIR / "data" / "embeddings_cache"

    def has_valid_api_key(self) -> bool:
        key = (self.openai_api_key or "").strip()
        if key in _PLACEHOLDER_KEYS:
            return False
        if "your-key" in key.lower() or key.endswith("here"):
            return False
        # OpenAI 正式 key 通常以 sk- 開頭且長度足夠；相容端點可放寬
        if key.startswith("sk-") and len(key) < 20:
            return False
        return len(key) >= 8

    def require_api_key(self) -> str:
        if not self.has_valid_api_key():
            raise RuntimeError(
                "尚未設定有效的 OPENAI_API_KEY。\n"
                f"請編輯專案根目錄的 .env（路徑：{ROOT_DIR / '.env'}），\n"
                "把 OPENAI_API_KEY= 改成你在 https://platform.openai.com/account/api-keys 建立的真實金鑰，\n"
                "存檔後重新啟動服務（uvicorn / streamlit）。"
            )
        return self.openai_api_key.strip()


@lru_cache
def get_settings() -> Settings:
    return Settings()


def reload_settings() -> Settings:
    """修改 .env 後可呼叫，清除快取並重新載入。"""
    get_settings.cache_clear()
    return get_settings()
