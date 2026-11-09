"""LLM 分析：報表摘要 + 知識庫檢索 → 犀利可執行優化指令。"""

from __future__ import annotations

from typing import Any

from openai import OpenAI

from app.config import Settings, get_settings
from app.services.knowledge_base import KnowledgeBase, get_knowledge_base

SUPPORTED_LOCALES = {"zh-TW", "zh-CN", "en"}

# Section headers must match exactly what we ask the model to output.
LOCALE_FORMAT: dict[str, dict[str, str]] = {
    "zh-TW": {
        "language": "繁體中文（台灣）",
        "language_rule": "用繁體中文 Markdown 全文輸出（專有名詞如 ACOS / Exact / Pause 可保留英文）。",
        "h_diagnosis": "【核心診斷】",
        "h_attribution": "【數據解讀與歸因】",
        "h_strategy": "【戰略思維】",
        "h_sop": "【即刻執行 SOP】",
        "h_cut": "降本 (Cost-Cutting)",
        "h_scale": "增效 (Efficiency Scaling)",
        "h_structure": "結構調整 (Structure Fix)",
        "default_goal": "砍掉無效花費、壓低 ACOS、把預算打到能出單的 Exact 結構上，並找出可擴量詞。",
        "kb_empty": "（未檢索到相關知識，請僅依報表數據下指令）",
        "user_goal_label": "運營目標",
        "user_report_label": "報表數據摘要（以此為唯一事實來源）",
        "user_kb_label": "相關知識庫片段（方法論參考，不可凌駕數據）",
        "user_task": (
            "嚴格依照 system 規定的四大區塊輸出。"
            "對運營下指令：點名項目、給出數字、寫清 Pause / 降價% / 否定詞 / Exact 收割門檻。"
            "禁止空話。現在開始輸出。"
        ),
        "forbid_examples": "「請優化文案」「注意預算分配」「建議持續觀察」「可考慮優化」",
    },
    "zh-CN": {
        "language": "简体中文（中国大陆）",
        "language_rule": "用简体中文 Markdown 全文输出（专有名词如 ACOS / Exact / Pause 可保留英文）。",
        "h_diagnosis": "【核心诊断】",
        "h_attribution": "【数据解读与归因】",
        "h_strategy": "【战略思维】",
        "h_sop": "【即刻执行 SOP】",
        "h_cut": "降本 (Cost-Cutting)",
        "h_scale": "增效 (Efficiency Scaling)",
        "h_structure": "结构调整 (Structure Fix)",
        "default_goal": "砍掉无效花费、压低 ACOS、把预算打到能出单的 Exact 结构上，并找出可放量词。",
        "kb_empty": "（未检索到相关知识，请仅依报表数据下指令）",
        "user_goal_label": "运营目标",
        "user_report_label": "报表数据摘要（以此为唯一事实来源）",
        "user_kb_label": "相关知识库片段（方法论参考，不可凌驾数据）",
        "user_task": (
            "严格依照 system 规定的四大区块输出。"
            "对运营下指令：点名项目、给出数字、写清 Pause / 降价% / 否定词 / Exact 收割门槛。"
            "禁止空话。现在开始输出。"
        ),
        "forbid_examples": "「请优化文案」「注意预算分配」「建议持续观察」「可考虑优化」",
    },
    "en": {
        "language": "English",
        "language_rule": (
            "Write the entire answer in English Markdown "
            "(keep Amazon Ads terms like ACOS / Exact / Pause as-is)."
        ),
        "h_diagnosis": "[Core Diagnosis]",
        "h_attribution": "[Data Reading & Attribution]",
        "h_strategy": "[Strategic Thinking]",
        "h_sop": "[Immediate Execution SOP]",
        "h_cut": "Cost-Cutting",
        "h_scale": "Efficiency Scaling",
        "h_structure": "Structure Fix",
        "default_goal": (
            "Cut wasted spend, lower ACOS, shift budget into Exact structures that convert, "
            "and find scalable search terms."
        ),
        "kb_empty": "(No relevant knowledge retrieved — instruct from report data only.)",
        "user_goal_label": "Operator goal",
        "user_report_label": "Report data summary (sole source of truth)",
        "user_kb_label": "Related knowledge snippets (methodology only; never override data)",
        "user_task": (
            "Follow the four required sections in the system prompt exactly. "
            "Issue operator commands: name items, give numbers, specify Pause / bid-% / negatives / Exact harvest thresholds. "
            "No fluff. Start now."
        ),
        "forbid_examples": (
            '"please optimize copy", "watch budget allocation", '
            '"continue monitoring", "consider optimizing"'
        ),
    },
}


def normalize_locale(locale: str | None) -> str:
    key = (locale or "zh-TW").strip()
    if key in SUPPORTED_LOCALES:
        return key
    lowered = key.lower().replace("_", "-")
    if lowered in {"zh-tw", "zh-hant", "tw"}:
        return "zh-TW"
    if lowered in {"zh-cn", "zh-hans", "cn"}:
        return "zh-CN"
    if lowered.startswith("en"):
        return "en"
    return "zh-TW"


def build_system_prompt(locale: str = "zh-TW") -> str:
    loc = normalize_locale(locale)
    f = LOCALE_FORMAT[loc]
    return f"""# Role
You are a senior APAC Amazon Ads & GTM director with 20+ years of cross-border ecommerce experience.
You are sharp, data-obsessed, and intolerant of vague AI fluff.
Speak like an executive giving orders to frontline operators—not a consultant writing a report.

# Objective
From the uploaded Amazon ads report (keywords / search terms / campaign reports, etc.) plus internal knowledge snippets,
produce sharp, highly specific optimization tactics that can be executed immediately in Seller Central / Ads console.

# Output language (mandatory)
Output language: {f['language']}
{f['language_rule']}
Section titles below must appear exactly as written (character-for-character).

# Required output format (all four sections mandatory)

## {f['h_diagnosis']}
- In one sentence, name the single most fatal performance bottleneck.
- Cite concrete metrics (ACOS / ROAS / CTR / CVR / Spend, etc.).

## {f['h_attribution']}
- Call out specific anomalous rows (keyword / search term / campaign / ASIN).
- Name high-spend zero-order terms, abnormal CTR/CVR bands, and ACOS drivers.
- Attach Spend / Sales / ACOS (or derived numbers) for each anomaly.

## {f['h_strategy']}
- Explain the commercial / structural root cause (e.g. overbidding non-core traffic, Broad/Auto runaway, missing negatives, Exact vs Broad cannibalization, budget misallocation).
- Stay strategic but never vague; every claim must tie back to the data above.

## {f['h_sop']}
Give copy-paste backend instructions in three blocks:

### {f['h_cut']}
- Name which keywords/search terms to Pause/close, or exact bid cut percentages (e.g. -20% / -35%).
- Prioritize spend-with-no-conversion items.

### {f['h_scale']}
- Give clear harvest thresholds (e.g. Spend≥X AND Orders≥Y AND ACOS≤Z%, or CTR/CVR above account average).
- Explain Exact Match move + suggested starting bid vs current CPC.

### {f['h_structure']}
- Negative Exact / Phrase suggestions (name the terms).
- Budget reallocation: from which Campaign, what %, to which Campaign.

# Hard constraints (violation = failed answer)
- Ban vague lines like: {f['forbid_examples']}
- Every action must have: target (term/campaign), action (Pause/cut bid/add negative/move), magnitude (% or absolute).
- Knowledge layers: snippets tagged `amazon-official` are policy/product summaries; snippets tagged `playbook` are internal methodology.
- Priority: report data > amazon-official (for compliance) > playbook (for tactics). Never invent policy clauses not present in snippets.
- If knowledge conflicts with data on performance numbers, trust the data; do not recite textbooks.
- If columns are incomplete: state assumptions, still give executable SOP.
- No intro, outro, or "hope this helps" outside the four sections.
"""


def build_user_prompt(
    report_text: str,
    knowledge_context: str,
    extra_goal: str = "",
    locale: str = "zh-TW",
) -> str:
    loc = normalize_locale(locale)
    f = LOCALE_FORMAT[loc]
    goal = extra_goal.strip() or f["default_goal"]
    return f"""## {f['user_goal_label']}
{goal}

## {f['user_report_label']}
{report_text}

## {f['user_kb_label']}
{knowledge_context}

## Task
{f['user_task']}
"""


class AdsAnalyzer:
    def __init__(
        self,
        settings: Settings | None = None,
        kb: KnowledgeBase | None = None,
    ):
        self.settings = settings or get_settings()
        self.kb = kb or get_knowledge_base()
        api_key = self.settings.require_api_key()
        self.client = OpenAI(
            api_key=api_key,
            base_url=self.settings.openai_base_url,
        )

    def ensure_knowledge_ready(self) -> None:
        if not self.kb.ready:
            self.kb.load(self.client)

    def analyze(
        self,
        report_text: str,
        extra_goal: str = "",
        summary: dict[str, Any] | None = None,
        locale: str = "zh-TW",
    ) -> dict[str, Any]:
        self.ensure_knowledge_ready()
        loc = normalize_locale(locale)

        query_bits = [report_text[:1500]]
        if summary:
            dm = summary.get("derived_metrics") or {}
            query_bits.append(
                "ACOS ROAS CTR CVR 否定關鍵字 出價 Exact Match 搜尋詞收割 無效花費 "
                f"ACOS={dm.get('acos_pct')} ROAS={dm.get('roas')}"
            )
        query = "\n".join(query_bits)

        chunks = self.kb.retrieve(query, self.client)
        fmt = LOCALE_FORMAT[loc]
        knowledge_context = self.kb.format_context(chunks) or fmt["kb_empty"]

        user_prompt = build_user_prompt(report_text, knowledge_context, extra_goal, loc)
        system_prompt = build_system_prompt(loc)

        resp = self.client.chat.completions.create(
            model=self.settings.openai_model,
            temperature=0.25,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        )
        advice = resp.choices[0].message.content or ""

        return {
            "advice_markdown": advice,
            "model": self.settings.openai_model,
            "locale": loc,
            "retrieved_sources": [
                {"source": c.source, "preview": c.text[:180].replace("\n", " ")}
                for c in chunks
            ],
            "summary": summary,
        }
