"""亞馬遜廣告知識庫：分段 + embedding 檢索 (RAG)。"""

from __future__ import annotations

import hashlib
import json
import logging
import re
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from openai import OpenAI

from app.config import Settings, get_settings

logger = logging.getLogger(__name__)

SECTION_SPLIT = re.compile(
    r"(?=^={5,}\s*$)|(?=^# 來源檔案:)|(?=^----- \(本節結束)",
    re.MULTILINE,
)


@dataclass
class Chunk:
    id: str
    text: str
    source: str


class KnowledgeBase:
    """載入 amazon_huge_knowledge.txt，建立可檢索向量索引。"""

    def __init__(self, settings: Settings | None = None):
        self.settings = settings or get_settings()
        self.chunks: list[Chunk] = []
        self.embeddings: np.ndarray | None = None
        self._ready = False

    @property
    def ready(self) -> bool:
        return self._ready

    def load(self, client: OpenAI | None = None) -> None:
        path = self.settings.knowledge_file
        if not path.exists():
            raise FileNotFoundError(
                f"找不到知識庫檔案: {path}\n"
                "請將 amazon_huge_knowledge.txt 放到 data/，或設定 KNOWLEDGE_PATH。"
            )

        raw = path.read_text(encoding="utf-8", errors="ignore")
        self.chunks = self._chunk_text(raw, self.settings.rag_chunk_max_chars)
        logger.info("知識庫分段完成：%s chunks from %s", len(self.chunks), path)

        cache_key = self._cache_key(path, raw)
        cache_dir = self.settings.embeddings_cache_dir
        cache_dir.mkdir(parents=True, exist_ok=True)
        emb_path = cache_dir / f"{cache_key}.npy"
        meta_path = cache_dir / f"{cache_key}.json"

        if emb_path.exists() and meta_path.exists():
            self.embeddings = np.load(emb_path)
            logger.info("已載入 embedding 快取：%s", emb_path.name)
            self._ready = True
            return

        if client is None:
            if not self.settings.openai_api_key:
                raise RuntimeError("需要 OPENAI_API_KEY 才能建立知識庫 embedding")
            client = OpenAI(
                api_key=self.settings.openai_api_key,
                base_url=self.settings.openai_base_url,
            )

        vectors = self._embed_texts(client, [c.text for c in self.chunks])
        self.embeddings = np.array(vectors, dtype=np.float32)
        np.save(emb_path, self.embeddings)
        meta_path.write_text(
            json.dumps(
                {
                    "chunk_count": len(self.chunks),
                    "model": self.settings.openai_embedding_model,
                    "path": str(path),
                },
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )
        logger.info("embedding 已寫入快取：%s", emb_path.name)
        self._ready = True

    def retrieve(self, query: str, client: OpenAI, top_k: int | None = None) -> list[Chunk]:
        if not self._ready or self.embeddings is None:
            self.load(client)

        k = top_k or self.settings.rag_top_k
        q_vec = np.array(self._embed_texts(client, [query])[0], dtype=np.float32)
        # cosine similarity
        emb = self.embeddings
        norms = np.linalg.norm(emb, axis=1) * (np.linalg.norm(q_vec) + 1e-9)
        scores = (emb @ q_vec) / (norms + 1e-9)
        idx = np.argsort(scores)[::-1][:k]
        return [self.chunks[i] for i in idx if scores[i] > 0]

    def format_context(self, chunks: list[Chunk]) -> str:
        parts = []
        for i, c in enumerate(chunks, 1):
            parts.append(f"[知識片段 {i} | {c.source}]\n{c.text}")
        return "\n\n---\n\n".join(parts)

    def _cache_key(self, path: Path, raw: str) -> str:
        h = hashlib.sha256()
        h.update(str(path.resolve()).encode())
        h.update(self.settings.openai_embedding_model.encode())
        h.update(str(self.settings.rag_chunk_max_chars).encode())
        h.update(raw[:50_000].encode("utf-8", errors="ignore"))
        h.update(str(len(raw)).encode())
        return h.hexdigest()[:16]

    def _embed_texts(self, client: OpenAI, texts: list[str]) -> list[list[float]]:
        model = self.settings.openai_embedding_model
        out: list[list[float]] = []
        batch_size = 64
        for i in range(0, len(texts), batch_size):
            batch = [t[:8000] for t in texts[i : i + batch_size]]
            resp = client.embeddings.create(model=model, input=batch)
            # 依 index 排序，避免回傳順序不保證
            ordered = sorted(resp.data, key=lambda x: x.index)
            out.extend([d.embedding for d in ordered])
        return out

    @staticmethod
    def _chunk_text(raw: str, max_chars: int) -> list[Chunk]:
        # 先依來源檔 / 分隔線切大段
        rough = re.split(r"(?=^={10,})", raw, flags=re.MULTILINE)
        if len(rough) <= 1:
            rough = re.split(r"(?=^# 來源檔案:)", raw, flags=re.MULTILINE)

        chunks: list[Chunk] = []
        for block in rough:
            block = block.strip()
            if len(block) < 80:
                continue
            source = "unknown"
            m = re.search(r"# 來源檔案:\s*(.+)", block)
            if m:
                source = m.group(1).strip()[:120]

            if len(block) <= max_chars:
                chunks.append(
                    Chunk(
                        id=hashlib.md5(block[:200].encode()).hexdigest()[:12],
                        text=block,
                        source=source,
                    )
                )
                continue

            # 大段再依 slide / 空行切開
            pieces = re.split(r"(?=^--- Slide \d+ ---)", block, flags=re.MULTILINE)
            buf = ""
            for piece in pieces:
                piece = piece.strip()
                if not piece:
                    continue
                if len(buf) + len(piece) + 2 <= max_chars:
                    buf = f"{buf}\n\n{piece}".strip()
                else:
                    if buf:
                        chunks.append(
                            Chunk(
                                id=hashlib.md5(buf[:200].encode()).hexdigest()[:12],
                                text=buf,
                                source=source,
                            )
                        )
                    if len(piece) <= max_chars:
                        buf = piece
                    else:
                        for j in range(0, len(piece), max_chars):
                            sub = piece[j : j + max_chars]
                            chunks.append(
                                Chunk(
                                    id=hashlib.md5(sub[:200].encode()).hexdigest()[:12],
                                    text=sub,
                                    source=source,
                                )
                            )
                        buf = ""
            if buf:
                chunks.append(
                    Chunk(
                        id=hashlib.md5(buf[:200].encode()).hexdigest()[:12],
                        text=buf,
                        source=source,
                    )
                )
        return chunks


_kb: KnowledgeBase | None = None


def get_knowledge_base() -> KnowledgeBase:
    global _kb
    if _kb is None:
        _kb = KnowledgeBase()
    return _kb
