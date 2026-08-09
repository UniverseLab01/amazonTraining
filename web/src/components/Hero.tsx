"use client";

import { HeroDemo } from "@/components/HeroDemo";
import { useI18n } from "@/i18n/context";

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end pb-14 pt-24 md:min-h-[100dvh] md:items-center md:pb-24 md:pt-28"
    >
      <div className="hero-plane absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid w-full max-w-content gap-10 safe-px md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-14">
        <div className="animate-fade-up max-w-xl">
          <p className="font-display text-[40px] font-semibold tracking-[-0.04em] text-mist-50 sm:text-5xl md:text-[64px] md:leading-none">
            {t.hero.brand}
          </p>
          <h1 className="keep-phrase mt-6 text-[22px] font-medium leading-snug tracking-[-0.025em] text-mist-100 sm:text-[28px] md:text-[34px] md:leading-tight">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist-300 md:text-[16px]">{t.hero.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="/analyze/?plan=trial"
              className="inline-flex justify-center rounded-full bg-mist-50 px-6 py-3 text-sm font-medium text-ink-950 transition hover:bg-white"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#pricing"
              className="inline-flex justify-center rounded-full border border-white/15 px-6 py-3 text-sm text-mist-100 transition hover:border-white/30 hover:bg-white/5"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="animate-fade-up w-full min-w-0" style={{ animationDelay: "120ms" }}>
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
