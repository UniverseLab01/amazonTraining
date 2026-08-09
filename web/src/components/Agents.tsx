"use client";

/** Not mounted on the homepage yet. Flip `live` in `@/lib/catalog` then render <Agents />. */

import { AGENTS } from "@/lib/catalog";
import { useI18n } from "@/i18n/context";

export function Agents() {
  const { t } = useI18n();

  return (
    <section id="agents" className="scroll-mt-24 border-t border-white/8 py-20 md:py-28">
      <div className="mx-auto max-w-content safe-px">
        <p className="text-[12px] uppercase tracking-[0.2em] text-mist-400">{t.agents.eyebrow}</p>
        <h2 className="keep-phrase mt-4 font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.agents.title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] text-mist-300">{t.agents.lead}</p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {t.agents.items.map((agent) => {
            const meta = AGENTS.find((a) => a.id === agent.id);
            const live = meta?.live ?? agent.status === "live";
            return (
              <div key={agent.id} className="border-t border-white/10 pt-5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-mist-400">
                  {live ? t.agents.live : t.agents.soon}
                </span>
                <h3 className="mt-3 text-[15px] font-medium text-mist-50">{agent.name}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mist-300">{agent.body}</p>
                {live ? (
                  <a
                    href={meta?.href ?? "/analyze/?plan=trial"}
                    className="mt-6 inline-flex text-sm text-mist-50 underline-offset-4 hover:underline"
                  >
                    {agent.cta}
                  </a>
                ) : (
                  <span className="mt-6 inline-flex text-sm text-mist-500">{agent.cta}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
