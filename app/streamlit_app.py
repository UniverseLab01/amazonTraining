"""
Streamlit 客戶端介面。

啟動：
  streamlit run app/streamlit_app.py
"""

from __future__ import annotations

import sys
from pathlib import Path

# 確保專案根目錄在 path 中
ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

import streamlit as st

from app.config import get_settings
from app.services.llm_analyzer import AdsAnalyzer
from app.services.report_parser import parse_uploaded_report

st.set_page_config(
    page_title="Amazon Ads 智能分析",
    page_icon="📦",
    layout="wide",
)

st.title("Amazon Ads 智能分析")
st.caption(
    "APAC 廣告戰略總監視角：核心診斷 → 數據歸因 → 戰略思維 → 即刻執行 SOP（降本 / 增效 / 結構）。"
)

settings = get_settings()

with st.sidebar:
    st.header("設定")
    st.write(f"**模型**: `{settings.openai_model}`")
    kb_ok = settings.knowledge_file.exists()
    st.write(f"**知識庫**: {'✅ 已找到' if kb_ok else '❌ 未找到'}")
    st.code(str(settings.knowledge_file), language="text")
    if not settings.has_valid_api_key():
        st.error(
            "尚未設定有效的 OPENAI_API_KEY。\n\n"
            "請編輯專案根目錄的 `.env`，填入真實金鑰後重新啟動 Streamlit。\n"
            "https://platform.openai.com/account/api-keys"
        )
    goal = st.text_area(
        "優化目標（選填）",
        placeholder="例：ACOS 控制在 25% 內，同時找出可擴量關鍵字",
        height=100,
    )

uploaded = st.file_uploader(
    "上傳廣告報表（Excel / CSV）",
    type=["xlsx", "xls", "csv"],
)

col1, col2 = st.columns([1, 1])

if uploaded is not None:
    raw = uploaded.getvalue()
    try:
        df, summary, report_text = parse_uploaded_report(raw, uploaded.name)
    except Exception as e:
        st.error(f"報表解析失敗：{e}")
        st.stop()

    with col1:
        st.subheader("數據預覽")
        st.dataframe(df.head(50), use_container_width=True)

    with col2:
        st.subheader("關鍵指標")
        m = summary["derived_metrics"]
        t = summary["totals"]
        c1, c2, c3, c4 = st.columns(4)
        c1.metric("Spend", t["spend"])
        c2.metric("Sales", t["sales"])
        c3.metric("ACOS %", m["acos_pct"])
        c4.metric("ROAS", m["roas"])
        st.json(
            {
                "mapped_columns": summary["mapped_columns"],
                "ctr_pct": m["ctr_pct"],
                "cvr_pct": m["cvr_pct"],
                "cpc": m["cpc"],
                "top_by_spend": summary["top_by_spend"][:5],
                "zero_sale_spenders": summary["zero_sale_spenders"][:5],
            }
        )

    if st.button("開始 AI 分析", type="primary", disabled=not settings.has_valid_api_key()):
        if not kb_ok:
            st.warning("知識庫檔案不存在，將僅依報表數據分析。")
        with st.spinner("分析中（首次會建立 embedding 快取，可能需要數分鐘）…"):
            try:
                analyzer = AdsAnalyzer(settings)
                result = analyzer.analyze(report_text, extra_goal=goal, summary=summary)
            except Exception as e:
                st.error(f"分析失敗：{e}")
                st.stop()

        st.subheader("戰略指令（四大區塊）")
        st.markdown(result["advice_markdown"])

        with st.expander("本次檢索到的知識來源"):
            for src in result["retrieved_sources"]:
                st.markdown(f"- **{src['source']}** — {src['preview']}…")
else:
    st.info("請先上傳 Sponsored Products / Brands / Display 等廣告報表。")
