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

type AdviceBlock = { title: string; body: string };

function adviceFor(locale: string): AdviceBlock[] {
  if (locale === "zh-CN") {
    return [
      {
        title: "【核心诊断】",
        body: "账户致命瓶颈：Broad／竞品词吞噬预算，整体 ACOS 47.3%。",
      },
      {
        title: "【数据归因】",
        body: "cheap headphones ACOS 237%；sony wf-1000、best earbuds 2024 有花费零订单。",
      },
      {
        title: "【战略思维】",
        body: "Broad 进攻过猛、否定词不够，Exact 没有承接潜力搜索词。",
      },
      {
        title: "【即刻执行 SOP】",
        body: "1) Pause sony wf-1000、best earbuds 2024  2) Broad 出价 −30%  3) 收割至 Exact（CPC×1.1）  4) 否定 cheap / sony",
      },
    ];
  }
  if (locale === "en") {
    return [
      {
        title: "[Core Diagnosis]",
        body: "Account bottleneck: Broad and competitor terms are eating budget. Account ACOS is 47.3%.",
      },
      {
        title: "[Attribution]",
        body: "cheap headphones ACOS 237%; sony wf-1000 and best earbuds 2024 have spend with zero orders.",
      },
      {
        title: "[Strategy]",
        body: "Broad is too aggressive, negatives are thin, and Exact isn’t harvesting winning terms.",
      },
      {
        title: "[Immediate SOP]",
        body: "1) Pause sony wf-1000, best earbuds 2024  2) Cut Broad −30%  3) Harvest to Exact (CPC×1.1)  4) Negate cheap / sony",
      },
    ];
  }
  return [
    {
      title: "【核心診斷】",
      body: "帳戶致命瓶頸：Broad／競品詞吞噬預算，整體 ACOS 47.3%。",
    },
    {
      title: "【數據歸因】",
      body: "cheap headphones ACOS 237%；sony wf-1000、best earbuds 2024 有花費零訂單。",
    },
    {
      title: "【戰略思維】",
      body: "Broad 進攻過猛、否定詞不夠，Exact 沒有承接潛力搜尋詞。",
    },
    {
      title: "【即刻執行 SOP】",
      body: "1) Pause sony wf-1000、best earbuds 2024  2) Broad 出價 −30%  3) 收割至 Exact（CPC×1.1）  4) 否定 cheap / sony",
    },
  ];
}

export function HeroDemo() {
  const { t, locale } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");
  const [goalText, setGoalText] = useState("");
  const [fileLabel, setFileLabel] = useState("");
  const [visibleBlocks, setVisibleBlocks] = useState(0);

  const goalFull = useMemo(() => {
    if (locale === "zh-CN") return GOAL_CN;
    if (locale === "en") return GOAL_EN;
    return GOAL_TW;
  }, [locale]);

  const advice = useMemo(() => adviceFor(locale), [locale]);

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
        resultTitle: "分析结果",
        noFile: "尚未选择文件",
        footerResult: "已产出可执行 SOP",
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
        onlyFile: "Ads reports only",
        remaining: "2 / 2 left",
        resultTitle: "Analysis result",
        noFile: "No file selected",
        footerResult: "Executable SOP ready",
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
      resultTitle: "分析結果",
      noFile: "尚未選擇檔案",
      footerResult: "已產出可執行 SOP",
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
        setVisibleBlocks(0);
        await wait(800);

        setPhase("picker");
        await wait(1000);

        setPhase("picked");
        setFileLabel(FILE_NAME);
        await wait(450);

        setPhase("typing");
        for (let i = 1; i <= goalFull.length; i += 1) {
          if (cancelled) return;
          setGoalText(goalFull.slice(0, i));
          await wait(36);
        }
        await wait(400);

        setPhase("analyzing");
        await wait(1100);

        setPhase("result");
        for (let i = 1; i <= advice.length; i += 1) {
          if (cancelled) return;
          setVisibleBlocks(i);
          await wait(550);
        }
        await wait(4800);
      }
    }

    void run();
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [goalFull, advice.length]);

  const showForm = phase !== "result";

  return (
    <div className="relative">
      <div className="glass-panel overflow-hidden rounded-[20px]">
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
            {showForm ? (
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
                    {fileLabel || labels.noFile}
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
                      phase === "analyzing" || phase === "typing" || phase === "picked"
                        ? "bg-mist-50 text-ink-950"
                        : "bg-white/10 text-mist-400"
                    }`}
                  >
                    {phase === "analyzing" ? labels.analyzing : labels.submit}
                  </span>
                </div>
              </div>
            ) : null}

            <div
              className={`min-h-0 flex-1 overflow-hidden rounded-xl border p-3 md:p-4 ${
                phase === "result"
                  ? "border-emerald-400/25 bg-gradient-to-br from-emerald-400/[0.07] to-white/[0.03]"
                  : "border-white/10 bg-black/35"
              }`}
            >
              {phase === "analyzing" ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-mist-300">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-mist-50" />
                  <p className="text-[12px]">{labels.analyzing}</p>
                </div>
              ) : phase === "result" ? (
                <div className="flex h-full flex-col">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-[13px] font-medium tracking-wide text-mist-50">
                      {labels.resultTitle}
                    </p>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] text-emerald-200">
                      SOP
                    </span>
                  </div>
                  <div className="min-h-0 flex-1 space-y-2 overflow-hidden">
                    {advice.slice(0, visibleBlocks).map((block) => (
                      <div
                        key={block.title}
                        className="animate-fade-up rounded-lg border border-white/10 bg-black/40 px-3 py-2"
                      >
                        <p className="text-[11px] font-medium text-mist-50">{block.title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-mist-300">{block.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-[12px] text-mist-500">
                  {t.hero.demoCaption}
                </div>
              )}
            </div>
          </div>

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
                    {locale === "en" ? "Cancel" : "取消"}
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
          <p className="text-[12px] text-mist-300">
            {phase === "result" ? labels.footerResult : t.hero.demoCaption}
          </p>
        </div>
      </div>
    </div>
  );
}
