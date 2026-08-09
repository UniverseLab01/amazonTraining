"use client";

/** Homepage teaser for multiple Agents. Not mounted yet — only ads is live.
 *  To expand: add items in i18n dictionaries, then render <Agents /> on the home page. */

import { useI18n } from "@/i18n/context";

export function Agents() {
  const { t } = useI18n();

  return (
    <section id="agents" className="scroll-mt-24 border-t border-white/8 py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <p className="text-[12px] uppercase tracking-[0.22em] text-mist-400">{t.agents.eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-mist-50 md:text-4xl">
          {t.agents.title}
        </h2>
        <p className="mt-5 max-w-xl text-[15px] text-mist-300">{t.agents.lead}</p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {t.agents.items.map((agent) => {
            const live = agent.status === "live";
            return (
              <div
                key={agent.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              >
                <span className="text-[10px] uppercase tracking-[0.16em] text-mist-400">
                  {live ? t.agents.live : t.agents.soon}
                </span>
                <h3 className="mt-3 text-base font-medium text-mist-50">{agent.name}</h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-mist-300">{agent.body}</p>
                {live ? (
                  <a
                    href="/analyze/?plan=trial"
                    className="mt-8 inline-flex justify-center rounded-full bg-mist-50 px-4 py-3 text-sm font-medium text-ink-950 transition hover:bg-white"
                  >
                    {agent.cta}
                  </a>
                ) : (
                  <span className="mt-8 inline-flex justify-center rounded-full border border-white/10 px-4 py-3 text-sm text-mist-500">
                    {agent.cta}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
