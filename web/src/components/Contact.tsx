"use client";

import { useI18n } from "@/i18n/context";

export function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/8 py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.contact.eyebrow}</p>
        <h2 className="keep-phrase mt-4 max-w-2xl font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] text-mist-300">{t.contact.lead}</p>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-[12px] uppercase tracking-[0.16em] text-mist-400">{t.contact.emailLabel}</p>
          <a
            href={`mailto:${t.contact.email}`}
            className="mt-3 inline-block font-display text-2xl text-mist-50 transition hover:text-white md:text-3xl"
          >
            {t.contact.email}
          </a>
          <p className="mt-5 text-[14px] text-mist-300">{t.contact.advisory}</p>
        </div>
      </div>
    </section>
  );
}
