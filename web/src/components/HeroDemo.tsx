"use client";

import { useI18n } from "@/i18n/context";

export function HeroDemo() {
  const { t } = useI18n();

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
          <p className="text-[11px] text-mist-500">ACOS ↓</p>
        </div>

        <div className="relative aspect-[4/3] bg-gradient-to-br from-[#121214] via-[#0a0a0b] to-[#16161a] p-4 md:p-5">
          {/* Fake spreadsheet strip */}
          <div className="absolute left-4 top-4 right-[42%] bottom-4 overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0e] opacity-90">
            <div className="border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] text-mist-400">
              SP_Search_Term_Report.xlsx
            </div>
            <div className="space-y-1.5 p-3 font-mono text-[9px] leading-4 text-mist-500">
              <p className="text-mist-300">Campaign · Search term · Spend · Sales · ACOS</p>
              <p>Category-Broad · cheap headphones · $95 · $40 · 237%</p>
              <p>Competitor · sony wf-1000 · $48 · $0 · —</p>
              <p>Research · best earbuds 2024 · $35 · $0 · —</p>
              <p className="opacity-50">Auto · … · $55 · $210 · 26%</p>
              <p className="opacity-30">… 1,842 rows</p>
            </div>
          </div>

          {/* Agent output card */}
          <div className="absolute bottom-4 right-4 top-12 w-[55%] overflow-hidden rounded-xl border border-white/15 bg-black/55 p-3 shadow-soft backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.16em] text-mist-400">{t.hero.demoCaption}</p>
            <div className="mt-3 space-y-2 text-[11px] leading-relaxed text-mist-200">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
                <span className="text-mist-50">【核心診斷】</span> Broad 吞噬預算，ACOS 47%
              </div>
              <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-2">
                <span className="text-mist-50">SOP 01</span> Pause：sony wf-1000 / best earbuds 2024
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2">
                <span className="text-mist-50">SOP 02</span> Broad 出價 −30% · Exact 收割 ×1.1 CPC
              </div>
            </div>
          </div>

          {/* Play badge */}
          <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
            <span className="ml-1 border-y-[7px] border-l-[12px] border-y-transparent border-l-mist-50" />
          </div>
        </div>
      </div>
    </div>
  );
}
