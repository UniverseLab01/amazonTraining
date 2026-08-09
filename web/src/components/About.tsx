"use client";

import { useI18n } from "@/i18n/context";

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="scroll-mt-24 bg-ink-900/80 py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <p className="text-[12px] uppercase tracking-[0.22em] text-mist-400">{t.about.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-mist-50 md:text-4xl">
          {t.about.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-mist-300">{t.about.lead}</p>
        <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-mist-500">{t.about.independentNote}</p>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.about.stats.map((stat) => (
            <div key={stat.label} className="border-t border-white/15 pt-4">
              <p className="font-display text-2xl font-semibold tracking-tight text-mist-50 md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[12px] leading-snug text-mist-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {t.about.points.map((point) => (
            <div key={point.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
              <h3 className="text-base font-medium text-mist-50">{point.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-mist-300">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
