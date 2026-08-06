"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/context";

type Phase =
  | "idle"
  | "picker"
  | "picked"
  | "typing"
  | "analyzing"
  | "result";

const FILE_NAME = "SP_Search_Term_Report.csv";
const GOAL_TW = "把 ACOS 壓到 25% 以下，並找出可擴量搜尋詞";
const GOAL_CN = "把 ACOS 压到 25% 以下，并找出可放量搜索词";
const GOAL_EN = "Bring ACOS under 25% and find scalable search terms";

const RESULT_TW = `## 【核心診斷】
帳戶致命瓶頸：Broad／競品詞吞噬預算，整體 ACOS 47.3%。

## 【數據解讀與歸因】
- cheap headphones：Spend $95 / Sales $40 / ACOS 237%
- sony wf-1000：Spend $48 / 零訂單
- best earbuds 2024：Spend $35 / 零訂單

## 【戰略思維】
Broad 過度進攻、否定詞防護不足，Exact 未承接潛力詞。

## 【即刻執行 SOP】
1. Pause：sony wf-1000、best earbuds 2024
2. Broad 出價 −30%
3. 收割 wireless earbuds → Exact（CPC×1.1）
4. 否定 Exact：cheap、sony`;

const RESULT_CN = `## 【核心诊断】
账户致命瓶颈：Broad／竞品词吞噬预算，整体 ACOS 47.3%。

## 【数据解读与归因】
- cheap headphones：Spend $95 / Sales $40 / ACOS 237%
- sony wf-1000：Spend $48 / 零订单
- best earbuds 2024：Spend $35 / 零订单

## 【战略思维】
Broad 过度进攻、否定词防护不足，Exact 未承接潜力词。

## 【即刻执行 SOP】
1. Pause：sony wf-1000、best earbuds 2024
2. Broad 出价 −30%
3. 收割 wireless earbuds → Exact（CPC×1.1）
4. 否定 Exact：cheap、sony`;

const RESULT_EN = `## [Core Diagnosis]
Fatal bottleneck: Broad/competitor terms drain budget; ACOS 47.3%.

## [Attribution]
- cheap headphones: Spend $95 / Sales $40 / ACOS 237%
- sony wf-1000: Spend $48 / zero orders
- best earbuds 2024: Spend $35 / zero orders

## [Strategy]
Over-aggressive Broad, weak negatives, Exact not harvesting winners.

## [Immediate SOP]
1. Pause: sony wf-1000, best earbuds 2024
2. Cut Broad bids −30%
3. Harvest wireless earbuds → Exact (CPC×1.1)
4. Negative Exact: cheap, sony`;

export function HeroDemo() {
  const { t, locale } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");
  const [goalText, setGoalText] = useState("");
  const [fileLabel, setFileLabel] = useState("");

  const goalFull = useMemo(() => {
    if (locale === "zh-CN") return GOAL_CN;
    if (locale === "en") return GOAL_EN;
    return GOAL_TW;
  }, [locale]);

  const resultFull = useMemo(() => {
    if (locale === "zh-CN") return RESULT_CN;
    if (locale === "en") return RESULT_EN;
    return RESULT_TW;
  }, [locale]);

  const labels = useMemo(() => {
    if (locale === "zh-CN") {
      return {
        upload: "报表文件",
        choose: "选择文件",
        goal: "优化目标",
        submit: "开始分析",
        analyzing: "分析中…",
        pickerTitle: "选择报表",
        onlyFile: "仅显示可上传报表",
        remaining: "剩余 2 / 2",
        result: "分析结果",
      };
    }
    if (locale === "en") {
      return {
        upload: "Report file",
        choose: "Choose file",
        goal: "Goal",
        submit: "Run analysis",
        analyzing: "Analyzing…",
        pickerTitle: "Choose report",
        onlyFile: "Reports only",
        remaining: "2 / 2 left",
        result: "Result",
      };
    }
    return {
      upload: "報表檔案",
      choose: "選擇檔案",
      goal: "優化目標",
      submit: "開始分析",
      analyzing: "分析中…",
      pickerTitle: "選擇報表",
      onlyFile: "僅顯示可上傳報表",
      remaining: "剩餘 2 / 2",
      result: "分析結果",
    };
  }, [locale]);

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timers.push(id);
      });

    async function run() {
      while (!cancelled) {
        setPhase("idle");
        setGoalText("");
        setFileLabel("");
        await wait(900);

        setPhase("picker");
        await wait(1100);

        setPhase("picked");
        setFileLabel(FILE_NAME);
        await wait(500);

        setPhase("typing");
        for (let i = 1; i <= goalFull.length; i += 1) {
          if (cancelled) return;
          setGoalText(goalFull.slice(0, i));
          await wait(38);
        }
        await wait(450);

        setPhase("analyzing");
        await wait(1200);

        setPhase("result");
        await wait(5200);
      }
    }

    void run();
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [goalFull]);

  return (
    <div className="relative">
      <div className="glass-panel overflow-hidden rounded-2xl shadow-glass">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-mist-400">{t.hero.demoLabel}</p>
          <p className="text-[11px] text-mist-500">{labels.remaining}</p>
        </div>

        <div className="relative aspect-[16/11] bg-[#070708] p-4 md:p-5">
          <div className="flex h-full flex-col gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
              <p className="text-[11px] text-mist-400">{labels.upload}</p>
              <div className="mt-2 flex items-center gap-3">
                <span
                  className={`inline-flex rounded-full px-3 py-1.5 text-[12px] transition ${
                    phase === "picker" || phase === "idle"
                      ? "bg-mist-50 text-ink-950"
                      : "border border-white/15 bg-white/5 text-mist-200"
                  }`}
                >
                  {labels.choose}
                </span>
                <span className="truncate font-mono text-[11px] text-mist-300">
                  {fileLabel || (locale === "en" ? "No file selected" : "尚未選擇檔案")}
                </span>
              </div>

              <p className="mt-4 text-[11px] text-mist-400">{labels.goal}</p>
              <div className="mt-2 min-h-[52px] rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] leading-relaxed text-mist-100">
                {goalText}
                {(phase === "typing" || (phase === "idle" && !goalText)) && (
                  <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-mist-200 align-middle" />
                )}
              </div>

              <div className="mt-3">
                <span
                  className={`inline-flex rounded-full px-4 py-2 text-[12px] font-medium ${
                    phase === "analyzing" || phase === "result" || phase === "typing" || phase === "picked"
                      ? "bg-mist-50 text-ink-950"
                      : "bg-white/10 text-mist-400"
                  }`}
                >
                  {phase === "analyzing" ? labels.analyzing : labels.submit}
                </span>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/35 p-3">
              {phase === "analyzing" ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-mist-300">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-mist-50" />
                  <p className="text-[12px]">{labels.analyzing}</p>
                </div>
              ) : phase === "result" ? (
                <div className="h-full overflow-hidden">
                  <p className="text-[11px] text-mist-400">{labels.result}</p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-[10px] leading-relaxed text-mist-200 md:text-[11px]">
                    {resultFull}
                  </pre>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-[12px] text-mist-500">
                  {t.hero.demoCaption}
                </div>
              )}
            </div>
          </div>

          {/* Clean file picker — only one report file, no desktop clutter */}
          {phase === "picker" ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]">
              <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/15 bg-[#141416] shadow-glass">
                <div className="border-b border-white/10 px-4 py-3">
                  <p className="text-[13px] text-mist-50">{labels.pickerTitle}</p>
                  <p className="mt-1 text-[11px] text-mist-500">{labels.onlyFile}</p>
                </div>
                <div className="p-2">
                  <div className="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-400/15 text-[10px] font-medium text-emerald-200">
                      CSV
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] text-mist-50">{FILE_NAME}</p>
                      <p className="text-[11px] text-mist-500">24 KB</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2 border-t border-white/10 px-3 py-2">
                  <span className="rounded-md px-3 py-1.5 text-[12px] text-mist-400">
                    {locale === "en" ? "Cancel" : locale === "zh-CN" ? "取消" : "取消"}
                  </span>
                  <span className="rounded-md bg-mist-50 px-3 py-1.5 text-[12px] font-medium text-ink-950">
                    {locale === "en" ? "Open" : locale === "zh-CN" ? "打开" : "打開"}
                  </span>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="border-t border-white/10 px-4 py-3">
          <p className="text-[12px] text-mist-300">{t.hero.demoCaption}</p>
        </div>
      </div>
    </div>
  );
}
