"use client";

import { SectionTitle } from "@/components/SectionTitle";
import { useI18n } from "@/i18n/context";

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="scroll-mt-24 bg-[#0b0b0d] py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.about.eyebrow}</p>
        <SectionTitle>{t.about.title}</SectionTitle>
        <p className="keep-phrase mt-6 max-w-2xl text-[15px] leading-relaxed text-mist-300 md:text-[17px]">
          {t.about.lead}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-8">
          {t.about.stats.map((stat) => (
            <div key={stat.label} className="border-t border-white/12 pt-4">
              <p className="whitespace-nowrap font-display text-[22px] font-semibold tracking-tight text-mist-50 md:text-[28px]">
                {stat.value}
              </p>
              <p className="mt-2 text-[12px] leading-snug text-mist-400 md:text-[13px]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {t.about.points.map((point) => (
            <div key={point.title} className="border-t border-white/10 pt-5">
              <h3 className="keep-phrase text-[15px] font-medium text-mist-50 md:text-base">{point.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-mist-300">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
