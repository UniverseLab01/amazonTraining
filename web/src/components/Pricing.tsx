"use client";

import { planHref } from "@/lib/plan";
import { useI18n } from "@/i18n/context";

export function Pricing() {
  const { t } = useI18n();

  return (
    <section id="pricing" className="scroll-mt-24 border-t border-white/8 bg-[#0b0b0d] py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.pricing.eyebrow}</p>
        <h2 className="keep-phrase mt-4 max-w-2xl font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.pricing.title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] text-mist-300">{t.pricing.lead}</p>
        <p className="mt-3 font-mono text-[11px] tracking-wide text-mist-400">{t.pricing.currencyNote}</p>

        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {t.pricing.plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col rounded-[20px] border p-6 ${
                plan.featured ? "border-white/20 bg-white/[0.06]" : "border-white/10 bg-transparent"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base text-mist-50">{plan.name}</h3>
                {plan.featured ? (
                  <span className="text-[10px] uppercase tracking-[0.16em] text-mist-300">
                    {t.pricing.popular}
                  </span>
                ) : null}
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-mist-50">
                  {plan.price}
                </span>
                <span className="pb-1 text-[12px] text-mist-400">{plan.unit}</span>
              </div>
              <p className="mt-2 text-sm text-mist-300">{plan.quota}</p>
              <ul className="mt-6 space-y-2.5 text-[14px] text-mist-300">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mist-300" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={planHref(plan.id)}
                className={`mt-8 inline-flex justify-center rounded-full px-4 py-3 text-sm font-medium transition ${
                  plan.featured
                    ? "bg-mist-50 text-ink-950 hover:bg-white"
                    : "border border-white/15 bg-white/5 text-mist-50 hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[13px] text-mist-400">{t.pricing.payNote}</p>
      </div>
    </section>
  );
}
