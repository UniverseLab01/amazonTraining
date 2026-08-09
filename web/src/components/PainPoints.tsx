"use client";

import { useI18n } from "@/i18n/context";

export function PainPoints() {
  const { t } = useI18n();

  return (
    <section id="pain" className="scroll-mt-24 border-t border-white/8 py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.pain.eyebrow}</p>
        <h2 className="keep-phrase mt-4 max-w-2xl font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.pain.title}
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {t.pain.items.map((item, i) => (
            <div key={item.title} className="border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] text-mist-400">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg text-mist-50">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist-300">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
