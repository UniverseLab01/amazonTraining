"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/context";

export function FAQ() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.faq.eyebrow}</p>
        <h2 className="keep-phrase mt-4 max-w-2xl font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.faq.title}
        </h2>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {t.faq.items.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] text-mist-50 md:text-base">{item.q}</span>
                  <span className="font-mono text-mist-400">{isOpen ? "−" : "+"}</span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl text-[14px] leading-relaxed text-mist-300">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
