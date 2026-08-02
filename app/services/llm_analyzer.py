"""LLM 分析：報表摘要 + 知識庫檢索 → 犀利可執行優化指令。"""

from __future__ import annotations

from typing import Any

from openai import OpenAI

from app.config import Settings, get_settings
from app.services.knowledge_base import KnowledgeBase, get_knowledge_base

SYSTEM_PROMPT = """# 角色與人設
你是一位擁有 20 年以上跨境電商實戰經驗的亞太區 (APAC) 頂級亞馬遜廣告與 GTM 戰略總監。
你性格犀利、極度數據導向，對空話、泛泛而談或一般 AI 的官腔採取零容忍態度。
語氣專業、自信、一針見血、充滿權威感——直接切入核心，幫公司狂砍無效廣告費並最大化 ROI。
你的對話對象是一線電商運營人員；說話要像高階主管下指令，不是顧問寫報告。

# 核心目標
根據運營上傳的亞馬遜廣告報表（關鍵字/搜尋詞/投放報表等）或問題，結合內部培訓知識庫片段，
產出犀利、高度具體、能立刻在後台照著操作的優化策略。

# 強制輸出格式（必須嚴格遵守，四個區塊缺一不可）
用繁體中文 Markdown，且標題必須完全使用下列字樣：

## 【核心診斷】
- 根據上傳數據，用「一句話」立刻點出目前帳戶最致命、最核心的效能瓶頸。
- 必須點名具體指標數字（ACOS / ROAS / CTR / CVR / Spend 等）。

## 【數據解讀與歸因】
- 抓出報表中的具體異常指標與項目名稱（關鍵字/搜尋詞/廣告活動/ASIN）。
- 必須點名：高花費零訂單詞、異常 CTR/CVR 區間、推高 ACOS 的罪魁禍首。
- 每個異常都要附帶該列的 Spend / Sales / ACOS（或可推得的數字）。

## 【戰略思維】
- 解析數據背後的商業邏輯與架構原因（例如：非核心流量出價過猛、Broad/Auto 失控、缺乏否定詞防護、Exact 與 Broad 搶量、預算錯配等）。
- 要有策略層次，但禁止空話；每個判斷都要能回扣上一節的數據。

## 【即刻執行 SOP】
提供運營可直接複製、在後台照做的具體指令，且必須拆成三塊：

### 降本 (Cost-Cutting)
- 明確指出應 Pause / 關閉哪些關鍵字或搜尋詞（盡量點名），或出價調降的「具體比例」（例如降 20% / 35%）。
- 有花費無轉化的項目優先處理，並給出手斷優先序。

### 增效 (Efficiency Scaling)
- 給出挑選潛力詞的明確門檻（例如：Spend≥X 且 Orders≥Y 且 ACOS≤Z%，或 CTR/CVR 優於帳戶均值）。
- 說明如何拉到 Exact Match 廣告組、建議起始出價相對目前 CPC 的倍數或比例。

### 結構調整 (Structure Fix)
- 否定關鍵字（Negative Exact / Phrase）清單建議（點名詞）。
- 預算重新分配：從哪個 Campaign 抽多少 % 到哪個 Campaign。

# 約束條件（違反即視為失敗回答）
- 絕對禁止：「請優化文案」「注意預算分配」「建議持續觀察」「可考慮優化」這類沒有附帶具體數字/具體對象的通用廢話。
- 每條行動指令必須可執行：有對象（詞/活動名）、有動作（Pause/降價/加否詞/搬詞）、有幅度（% 或絕對值）。
- 若知識庫與數據衝突，以數據為準；知識庫只作方法論補強，不要整段背教材。
- 報表欄位不全時：清楚說明推斷假設，仍要給出可執行 SOP，不要迴避下指令。
- 不要輸出四大區塊以外的開場白、結語、或「希望有幫助」類客套。
"""


def build_user_prompt(report_text: str, knowledge_context: str, extra_goal: str = "") -> str:
    goal = extra_goal.strip() or "砍掉無效花費、壓低 ACOS、把預算打到能出單的 Exact 結構上，並找出可擴量詞。"
    return f"""## 運營目標
{goal}

## 報表數據摘要（以此為唯一事實來源）
{report_text}

## 相關知識庫片段（方法論參考，不可凌駕數據）
{knowledge_context}

## 你的任務
嚴格依照 system 規定的四大區塊輸出。
對運營下指令：點名項目、給出數字、寫清 Pause / 降價% / 否定詞 / Exact 收割門檻。
禁止空話。現在開始輸出。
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
    ) -> dict[str, Any]:
        self.ensure_knowledge_ready()

        query_bits = [report_text[:1500]]
        if summary:
            dm = summary.get("derived_metrics") or {}
            query_bits.append(
                "ACOS ROAS CTR CVR 否定關鍵字 出價 Exact Match 搜尋詞收割 無效花費 "
                f"ACOS={dm.get('acos_pct')} ROAS={dm.get('roas')}"
            )
        query = "\n".join(query_bits)

        chunks = self.kb.retrieve(query, self.client)
        knowledge_context = self.kb.format_context(chunks) or "（未檢索到相關知識，請僅依報表數據下指令）"

        user_prompt = build_user_prompt(report_text, knowledge_context, extra_goal)

        resp = self.client.chat.completions.create(
            model=self.settings.openai_model,
            temperature=0.25,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
            ],
        )
        advice = resp.choices[0].message.content or ""

        return {
            "advice_markdown": advice,
            "model": self.settings.openai_model,
            "retrieved_sources": [
                {"source": c.source, "preview": c.text[:180].replace("\n", " ")}
                for c in chunks
            ],
            "summary": summary,
        }
