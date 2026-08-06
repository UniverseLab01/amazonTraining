"use client";

import { HeroDemo } from "@/components/HeroDemo";
import { useI18n } from "@/i18n/context";

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-32"
    >
      <div className="hero-plane absolute inset-0 -z-10" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/20 via-ink-950/55 to-ink-950" aria-hidden />

      <div className="mx-auto grid w-full max-w-content gap-12 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-8">
        <div className="animate-fade-up max-w-xl">
          <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-mist-50 sm:text-5xl md:text-6xl">
            {t.hero.brand}
          </p>
          <h1 className="mt-6 text-balance text-2xl font-medium leading-snug tracking-[-0.02em] text-mist-100 sm:text-3xl md:text-[2.15rem]">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist-300">{t.hero.sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/analyze/?plan=trial"
              className="inline-flex rounded-full bg-mist-50 px-6 py-3 text-sm font-medium text-ink-950 transition hover:bg-white"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#pricing"
              className="inline-flex rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-mist-100 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="animate-fade-up relative w-full md:block" style={{ animationDelay: "120ms" }}>
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
