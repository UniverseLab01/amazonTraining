"""Amazon 廣告報表解析：Excel / CSV → 結構化摘要。"""

from __future__ import annotations

import io
import re
from typing import Any

import pandas as pd

# 常見欄位別名 → 標準名稱（大小寫不敏感）
COLUMN_ALIASES: dict[str, list[str]] = {
    "campaign": ["campaign", "campaign name", "廣告活動", "广告活动", "campaignname"],
    "ad_group": ["ad group", "ad group name", "廣告組", "广告组", "adgroup"],
    "targeting": [
        "customer search term",
        "search term",
        "keyword",
        "targeting",
        "搜尋詞",
        "搜索词",
        "關鍵字",
        "关键字",
        "match type",
    ],
    "asin": ["advertised asin", "asin", "sku", "商品 asin"],
    "impressions": ["impressions", "曝光量", "展示次数", "展示次數"],
    "clicks": ["clicks", "點擊", "点击", "點擊次數", "点击次数"],
    "spend": [
        "spend",
        "cost",
        "ad spend",
        "total cost",
        "花費",
        "花费",
        "广告花费",
        "廣告花費",
    ],
    "sales": [
        "7 day total sales",
        "14 day total sales",
        "sales",
        "attributed sales",
        "訂單金額",
        "销售额",
        "銷售額",
        "7 day advertised sku sales",
        "14 day advertised sku sales",
    ],
    "orders": [
        "7 day total orders (#)",
        "14 day total orders (#)",
        "orders",
        "訂單數",
        "订单数",
        "7 day total units (#)",
    ],
    "acos": ["acos", "總 ACOS", "总 ACOS", "total acos"],
    "roas": ["roas", "總 ROAS", "总 ROAS", "return on ad spend"],
    "ctr": ["ctr", "點擊率", "点击率"],
    "cvr": ["cvr", "conversion rate", "轉化率", "转化率"],
    "cpc": ["cpc", "cost per click", "單次點擊成本", "单次点击成本"],
}


def _normalize_col(name: str) -> str:
    return re.sub(r"\s+", " ", str(name).strip().lower())


def _map_columns(df: pd.DataFrame) -> pd.DataFrame:
    mapping: dict[str, str] = {}
    normalized = {_normalize_col(c): c for c in df.columns}
    for standard, aliases in COLUMN_ALIASES.items():
        for alias in aliases:
            key = _normalize_col(alias)
            if key in normalized and standard not in mapping.values():
                mapping[normalized[key]] = standard
                break
    out = df.rename(columns=mapping)
    return out


def _to_numeric(series: pd.Series) -> pd.Series:
    if series.dtype.kind in "biufc":
        return series
    cleaned = (
        series.astype(str)
        .str.replace("%", "", regex=False)
        .str.replace(",", "", regex=False)
        .str.replace("$", "", regex=False)
        .str.replace("¥", "", regex=False)
        .str.replace("£", "", regex=False)
        .str.strip()
    )
    return pd.to_numeric(cleaned, errors="coerce")


def load_report(file_bytes: bytes, filename: str) -> pd.DataFrame:
    """從上傳檔案載入 DataFrame。"""
    name = filename.lower()
    buffer = io.BytesIO(file_bytes)

    if name.endswith((".xlsx", ".xls")):
        # 亞馬遜報表常有標題列；先讀第一個 sheet，失敗再嘗試跳過前幾列
        try:
            df = pd.read_excel(buffer, engine="openpyxl")
        except Exception:
            buffer.seek(0)
            df = pd.read_excel(buffer, engine="openpyxl", header=1)
    elif name.endswith(".csv"):
        for encoding in ("utf-8-sig", "utf-8", "gbk", "latin-1"):
            try:
                buffer.seek(0)
                df = pd.read_csv(buffer, encoding=encoding)
                break
            except UnicodeDecodeError:
                continue
        else:
            raise ValueError("無法解析 CSV 編碼")
    else:
        raise ValueError("僅支援 .xlsx / .xls / .csv")

    if df.empty:
        raise ValueError("報表沒有資料列")

    return _map_columns(df)


def _safe_sum(df: pd.DataFrame, col: str) -> float | None:
    if col not in df.columns:
        return None
    return float(_to_numeric(df[col]).fillna(0).sum())


def _safe_mean(df: pd.DataFrame, col: str) -> float | None:
    if col not in df.columns:
        return None
    s = _to_numeric(df[col]).dropna()
    return float(s.mean()) if len(s) else None


def summarize_report(df: pd.DataFrame, top_n: int = 10) -> dict[str, Any]:
    """產出給 LLM 用的結構化摘要（控制 token）。"""
    work = df.copy()
    for col in ("impressions", "clicks", "spend", "sales", "orders", "acos", "roas", "ctr", "cvr", "cpc"):
        if col in work.columns:
            work[col] = _to_numeric(work[col])

    totals = {
        "rows": int(len(work)),
        "impressions": _safe_sum(work, "impressions"),
        "clicks": _safe_sum(work, "clicks"),
        "spend": _safe_sum(work, "spend"),
        "sales": _safe_sum(work, "sales"),
        "orders": _safe_sum(work, "orders"),
    }

    spend = totals["spend"] or 0
    sales = totals["sales"] or 0
    clicks = totals["clicks"] or 0
    impressions = totals["impressions"] or 0
    orders = totals["orders"] or 0

    derived = {
        "acos_pct": round(spend / sales * 100, 2) if sales > 0 else None,
        "roas": round(sales / spend, 2) if spend > 0 else None,
        "ctr_pct": round(clicks / impressions * 100, 2) if impressions > 0 else None,
        "cvr_pct": round(orders / clicks * 100, 2) if clicks > 0 else None,
        "cpc": round(spend / clicks, 2) if clicks > 0 else None,
    }

    # Top spenders
    top_spend: list[dict[str, Any]] = []
    dim = next((c for c in ("campaign", "targeting", "ad_group", "asin") if c in work.columns), None)
    if dim and "spend" in work.columns:
        grouped = (
            work.groupby(dim, dropna=False)
            .agg(
                spend=("spend", "sum"),
                **{k: (k, "sum") for k in ("sales", "clicks", "impressions", "orders") if k in work.columns},
            )
            .reset_index()
            .sort_values("spend", ascending=False)
            .head(top_n)
        )
        for _, row in grouped.iterrows():
            item = {dim: row[dim], "spend": round(float(row["spend"]), 2)}
            if "sales" in grouped.columns:
                s = float(row["sales"])
                sp = float(row["spend"])
                item["sales"] = round(s, 2)
                item["acos_pct"] = round(sp / s * 100, 2) if s > 0 else None
            top_spend.append(item)

    # High ACOS / low conversion candidates
    waste_candidates: list[dict[str, Any]] = []
    if dim and "spend" in work.columns:
        subset = work[work["spend"].fillna(0) > 0].copy()
        if "sales" in subset.columns:
            subset["row_acos"] = subset.apply(
                lambda r: (r["spend"] / r["sales"] * 100) if r.get("sales", 0) and r["sales"] > 0 else 999,
                axis=1,
            )
            high = subset.sort_values(["row_acos", "spend"], ascending=[False, False]).head(top_n)
            for _, row in high.iterrows():
                waste_candidates.append(
                    {
                        dim: row[dim],
                        "spend": round(float(row["spend"]), 2),
                        "sales": round(float(row["sales"]), 2) if "sales" in row else None,
                        "acos_pct": round(float(row["row_acos"]), 2),
                    }
                )

    # Zero-sale spenders
    zero_sale: list[dict[str, Any]] = []
    if dim and "spend" in work.columns and "sales" in work.columns:
        zs = work[(work["spend"].fillna(0) > 0) & (work["sales"].fillna(0) <= 0)]
        zs = zs.sort_values("spend", ascending=False).head(top_n)
        for _, row in zs.iterrows():
            zero_sale.append({dim: row[dim], "spend": round(float(row["spend"]), 2)})

    mapped_cols = [c for c in COLUMN_ALIASES if c in work.columns]

    return {
        "mapped_columns": mapped_cols,
        "raw_columns": [str(c) for c in df.columns],
        "totals": totals,
        "derived_metrics": derived,
        "top_by_spend": top_spend,
        "high_acos_candidates": waste_candidates,
        "zero_sale_spenders": zero_sale,
        "sample_rows": work.head(5).fillna("").astype(str).to_dict(orient="records"),
    }


def report_to_prompt_text(summary: dict[str, Any]) -> str:
    """把摘要轉成給 LLM 的文字區塊。"""
    lines = [
        "## 報表總覽",
        f"- 資料列數: {summary['totals']['rows']}",
        f"- 辨識欄位: {', '.join(summary['mapped_columns']) or '（未對應到標準欄位，請依原始欄位判斷）'}",
        f"- 曝光: {summary['totals']['impressions']}",
        f"- 點擊: {summary['totals']['clicks']}",
        f"- 花費: {summary['totals']['spend']}",
        f"- 銷售: {summary['totals']['sales']}",
        f"- 訂單: {summary['totals']['orders']}",
        f"- ACOS%: {summary['derived_metrics']['acos_pct']}",
        f"- ROAS: {summary['derived_metrics']['roas']}",
        f"- CTR%: {summary['derived_metrics']['ctr_pct']}",
        f"- CVR%: {summary['derived_metrics']['cvr_pct']}",
        f"- CPC: {summary['derived_metrics']['cpc']}",
        "",
        "## 花費最高項目 (Top)",
        str(summary["top_by_spend"]),
        "",
        "## 高 ACOS / 效率偏低候選",
        str(summary["high_acos_candidates"]),
        "",
        "## 有花費無銷售",
        str(summary["zero_sale_spenders"]),
        "",
        "## 原始欄位",
        ", ".join(summary["raw_columns"]),
        "",
        "## 資料樣例 (前 5 列)",
        str(summary["sample_rows"]),
    ]
    return "\n".join(lines)


def parse_uploaded_report(file_bytes: bytes, filename: str) -> tuple[pd.DataFrame, dict[str, Any], str]:
    df = load_report(file_bytes, filename)
    summary = summarize_report(df)
    text = report_to_prompt_text(summary)
    return df, summary, text
