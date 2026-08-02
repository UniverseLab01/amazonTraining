"use client";

import { useI18n } from "@/i18n/context";

export function CaseStudy() {
  const { t } = useI18n();

  return (
    <section id="cases" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <p className="text-[12px] uppercase tracking-[0.22em] text-mist-400">{t.cases.eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-mist-50 md:text-4xl">
          {t.cases.title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] text-mist-300">{t.cases.lead}</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <p className="text-[12px] text-mist-400">{t.cases.beforeTitle}</p>
              <p className="font-mono text-[10px] text-mist-500">SP_Search_Term.xlsx</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-[11px]">
                <thead>
                  <tr className="bg-white/[0.04] text-mist-400">
                    {t.cases.tableHeaders.map((h) => (
                      <th key={h} className="whitespace-nowrap border-b border-white/10 px-3 py-2 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono text-mist-300">
                  {t.cases.tableRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 ? "bg-white/[0.02]" : undefined}>
                      {row.map((cell, i) => (
                        <td
                          key={`${idx}-${i}`}
                          className={`whitespace-nowrap border-b border-white/5 px-3 py-2 ${
                            i === 6 && (cell === "237%" || cell === "—") ? "text-red-300/90" : ""
                          } ${i === 6 && cell === "20%" ? "text-emerald-300/90" : ""}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.07] to-white/[0.02] shadow-glass backdrop-blur-md">
            <div className="border-b border-white/10 px-5 py-3 text-[12px] text-mist-200">
              {t.cases.afterTitle}
            </div>
            <div className="p-5 md:p-6">
              <p className="text-[13px] font-medium text-mist-50">{t.cases.sopTitle}</p>
              <ol className="mt-5 space-y-4">
                {t.cases.sopSteps.map((item) => (
                  <li key={item.step} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="font-mono text-[11px] text-mist-400">{item.step}</span>
                    <div>
                      <p className="text-[14px] font-medium text-mist-50">{item.action}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-mist-300">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {t.cases.testimonials.map((item) => (
            <figure key={item.name} className="border-t border-white/10 pt-6">
              <blockquote className="text-[15px] leading-relaxed text-mist-200">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-[13px] text-mist-400">
                <span className="text-mist-100">{item.name}</span>
                <span className="mx-2 text-white/20">·</span>
                {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
