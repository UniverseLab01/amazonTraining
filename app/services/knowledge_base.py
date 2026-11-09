"""亞馬遜廣告知識庫：playbook + amazon_official 雙來源分段與 embedding 檢索 (RAG)。"""

from __future__ import annotations

import hashlib
import json
import logging
import re
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np
from openai import OpenAI

from app.config import Settings, get_settings

logger = logging.getLogger(__name__)

FRONT_MATTER_RE = re.compile(r"^---\s*\n(.*?)\n---\s*\n(.*)$", re.DOTALL)
SKIP_OFFICIAL_NAMES = {"readme.md", ".gitkeep"}


@dataclass
class Chunk:
    id: str
    text: str
    source: str
    layer: str = "playbook"  # playbook | official
    source_url: str = ""
    meta: dict = field(default_factory=dict)


class KnowledgeBase:
    """載入私有 playbook + amazon_official／changelogs，建立可檢索向量索引。"""

    def __init__(self, settings: Settings | None = None):
        self.settings = settings or get_settings()
        self.chunks: list[Chunk] = []
        self.embeddings: np.ndarray | None = None
        self._ready = False
        self.stats: dict[str, int] = {"playbook": 0, "official": 0}

    @property
    def ready(self) -> bool:
        return self._ready

    def load(self, client: OpenAI | None = None, *, force_rebuild: bool = False) -> None:
        playbook = self._load_playbook_chunks()
        official = self._load_official_chunks()
        self.chunks = playbook + official
        self.stats = {"playbook": len(playbook), "official": len(official)}
        if not self.chunks:
            raise FileNotFoundError(
                "知識庫為空：請放置 playbook（KNOWLEDGE_PATH）或 "
                f"{self.settings.amazon_official_dir} 內的 .md／.txt。"
            )

        logger.info(
            "知識庫分段完成：playbook=%s official=%s total=%s",
            self.stats["playbook"],
            self.stats["official"],
            len(self.chunks),
        )

        cache_key = self._cache_key()
        cache_dir = self.settings.embeddings_cache_dir
        cache_dir.mkdir(parents=True, exist_ok=True)
        emb_path = cache_dir / f"{cache_key}.npy"
        meta_path = cache_dir / f"{cache_key}.json"

        if not force_rebuild and emb_path.exists() and meta_path.exists():
            loaded = np.load(emb_path)
            if loaded.shape[0] == len(self.chunks):
                self.embeddings = loaded
                logger.info("已載入 embedding 快取：%s", emb_path.name)
                self._ready = True
                return
            logger.warning(
                "embedding 快取筆數不符（cache=%s chunks=%s），將重建",
                loaded.shape[0],
                len(self.chunks),
            )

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
                    "playbook_chunks": self.stats["playbook"],
                    "official_chunks": self.stats["official"],
                    "model": self.settings.openai_embedding_model,
                    "playbook_path": str(self.settings.knowledge_file),
                    "official_dir": str(self.settings.amazon_official_path),
                    "changelogs_dir": str(self.settings.changelogs_path),
                },
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )
        logger.info("embedding 已寫入快取：%s", emb_path.name)
        self._ready = True

    def retrieve(
        self,
        query: str,
        client: OpenAI,
        top_k: int | None = None,
        top_k_playbook: int | None = None,
        top_k_official: int | None = None,
    ) -> list[Chunk]:
        if not self._ready or self.embeddings is None:
            self.load(client)

        assert self.embeddings is not None
        k_play = (
            top_k_playbook
            if top_k_playbook is not None
            else self.settings.rag_top_k_playbook
        )
        k_off = (
            top_k_official
            if top_k_official is not None
            else self.settings.rag_top_k_official
        )
        if top_k is not None:
            # 相容舊參數：依比例拆到兩層
            k_play = max(1, int(round(top_k * 0.7)))
            k_off = max(0, top_k - k_play)

        q_vec = np.array(self._embed_texts(client, [query])[0], dtype=np.float32)
        emb = self.embeddings
        norms = np.linalg.norm(emb, axis=1) * (np.linalg.norm(q_vec) + 1e-9)
        scores = (emb @ q_vec) / (norms + 1e-9)

        play_idx = [i for i, c in enumerate(self.chunks) if c.layer == "playbook"]
        off_idx = [i for i, c in enumerate(self.chunks) if c.layer == "official"]

        def top_from(indices: list[int], k: int) -> list[Chunk]:
            if k <= 0 or not indices:
                return []
            ranked = sorted(indices, key=lambda i: float(scores[i]), reverse=True)
            out: list[Chunk] = []
            for i in ranked:
                if scores[i] <= 0:
                    break
                out.append(self.chunks[i])
                if len(out) >= k:
                    break
            return out

        # 官方層在前（合規優先可見），再接 playbook 方法論
        return top_from(off_idx, k_off) + top_from(play_idx, k_play)

    def format_context(self, chunks: list[Chunk]) -> str:
        parts = []
        for i, c in enumerate(chunks, 1):
            label = "amazon-official" if c.layer == "official" else "playbook"
            head = f"[知識片段 {i} | {label} | {c.source}]"
            if c.source_url:
                head += f"\nsource_url: {c.source_url}"
            parts.append(f"{head}\n{c.text}")
        return "\n\n---\n\n".join(parts)

    def _load_playbook_chunks(self) -> list[Chunk]:
        path = self.settings.knowledge_file
        if not path.exists():
            logger.warning("找不到 playbook：%s", path)
            return []
        raw = path.read_text(encoding="utf-8", errors="ignore")
        chunks = self._chunk_playbook_text(raw, self.settings.rag_chunk_max_chars)
        for c in chunks:
            c.layer = "playbook"
        return chunks

    def _load_official_chunks(self) -> list[Chunk]:
        roots = [
            self.settings.amazon_official_path,
            self.settings.changelogs_path,
        ]
        files: list[Path] = []
        for root in roots:
            if not root.exists():
                continue
            for path in sorted(root.rglob("*")):
                if not path.is_file():
                    continue
                if path.name.lower() in SKIP_OFFICIAL_NAMES:
                    continue
                # staging 不進正式索引
                if "staging" in path.parts:
                    continue
                if path.suffix.lower() not in {".md", ".txt"}:
                    continue
                files.append(path)

        chunks: list[Chunk] = []
        max_chars = self.settings.rag_chunk_max_chars
        for path in files:
            raw = path.read_text(encoding="utf-8", errors="ignore")
            meta, body = self._parse_front_matter(raw)
            body = body.strip()
            if len(body) < 40:
                continue
            source = str(meta.get("title") or path.stem)[:120]
            source_url = str(meta.get("source_url") or "")
            rel = path.relative_to(self.settings.knowledge_root).as_posix()
            pieces = self._split_markdown(body, max_chars)
            for j, piece in enumerate(pieces):
                chunks.append(
                    Chunk(
                        id=hashlib.md5(f"{rel}:{j}:{piece[:160]}".encode()).hexdigest()[:12],
                        text=piece,
                        source=f"{rel} :: {source}" if j == 0 else f"{rel} :: {source} #{j+1}",
                        layer="official",
                        source_url=source_url,
                        meta=dict(meta),
                    )
                )
        return chunks

    @staticmethod
    def _parse_front_matter(raw: str) -> tuple[dict, str]:
        m = FRONT_MATTER_RE.match(raw.strip())
        if not m:
            return {}, raw
        meta: dict[str, str] = {}
        for line in m.group(1).splitlines():
            if ":" not in line:
                continue
            key, val = line.split(":", 1)
            meta[key.strip()] = val.strip().strip("\"'")
        return meta, m.group(2)

    @staticmethod
    def _split_markdown(body: str, max_chars: int) -> list[str]:
        if len(body) <= max_chars:
            return [body]
        parts = re.split(r"(?=^#{1,3}\s)", body, flags=re.MULTILINE)
        out: list[str] = []
        buf = ""
        for part in parts:
            part = part.strip()
            if not part:
                continue
            if len(buf) + len(part) + 2 <= max_chars:
                buf = f"{buf}\n\n{part}".strip()
            else:
                if buf:
                    out.append(buf)
                if len(part) <= max_chars:
                    buf = part
                else:
                    for j in range(0, len(part), max_chars):
                        out.append(part[j : j + max_chars])
                    buf = ""
        if buf:
            out.append(buf)
        return out

    def _cache_key(self) -> str:
        h = hashlib.sha256()
        h.update(self.settings.openai_embedding_model.encode())
        h.update(str(self.settings.rag_chunk_max_chars).encode())
        h.update(b"dual-v1")
        playbook = self.settings.knowledge_file
        if playbook.exists():
            raw = playbook.read_bytes()
            h.update(str(playbook.resolve()).encode())
            h.update(str(len(raw)).encode())
            h.update(raw[:50_000])
        for root_name, root in (
            ("official", self.settings.amazon_official_path),
            ("changelogs", self.settings.changelogs_path),
        ):
            h.update(root_name.encode())
            if not root.exists():
                continue
            for path in sorted(root.rglob("*")):
                if not path.is_file() or path.name.lower() in SKIP_OFFICIAL_NAMES:
                    continue
                if "staging" in path.parts:
                    continue
                if path.suffix.lower() not in {".md", ".txt"}:
                    continue
                data = path.read_bytes()
                h.update(path.as_posix().encode())
                h.update(str(len(data)).encode())
                h.update(data[:20_000])
        return h.hexdigest()[:16]

    def _embed_texts(self, client: OpenAI, texts: list[str]) -> list[list[float]]:
        model = self.settings.openai_embedding_model
        out: list[list[float]] = []
        batch_size = 64
        for i in range(0, len(texts), batch_size):
            batch = [t[:8000] for t in texts[i : i + batch_size]]
            resp = client.embeddings.create(model=model, input=batch)
            ordered = sorted(resp.data, key=lambda x: x.index)
            out.extend([d.embedding for d in ordered])
        return out

    @staticmethod
    def _chunk_playbook_text(raw: str, max_chars: int) -> list[Chunk]:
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
                        layer="playbook",
                    )
                )
                continue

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
                                layer="playbook",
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
                                    layer="playbook",
                                )
                            )
                        buf = ""
            if buf:
                chunks.append(
                    Chunk(
                        id=hashlib.md5(buf[:200].encode()).hexdigest()[:12],
                        text=buf,
                        source=source,
                        layer="playbook",
                    )
                )
        return chunks


_kb: KnowledgeBase | None = None


def get_knowledge_base() -> KnowledgeBase:
    global _kb
    if _kb is None:
        _kb = KnowledgeBase()
    return _kb


def reset_knowledge_base() -> None:
    """ingest 後清除單例，下次分析會重載。"""
    global _kb
    _kb = None
