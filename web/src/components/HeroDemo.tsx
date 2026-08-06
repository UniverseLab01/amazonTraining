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
          <p className="text-[11px] text-mist-500">Demo</p>
        </div>

        <div className="relative aspect-video bg-black">
          <video
            className="h-full w-full object-contain"
            controls
            playsInline
            preload="metadata"
            aria-label={t.hero.demoCaption}
          >
            <source src="/demo-upload-analysis.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="border-t border-white/10 px-4 py-3">
          <p className="text-[12px] text-mist-300">{t.hero.demoCaption}</p>
        </div>
      </div>
    </div>
  );
}
