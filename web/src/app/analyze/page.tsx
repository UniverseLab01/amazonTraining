"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WeChatBanner } from "@/components/WeChatBanner";
import { useI18n } from "@/i18n/context";
import {
  activatePlan,
  consumeOne,
  getApiBase,
  getEntitlement,
  type PlanEntitlement,
} from "@/lib/plan";
import type { PlanId } from "@/i18n/types";

function readPlanParam(): PlanId | null {
  if (typeof window === "undefined") return null;
  const plan = new URLSearchParams(window.location.search).get("plan");
  if (plan === "trial" || plan === "starter" || plan === "pro") return plan;
  return null;
}

async function fetchTrialQuota(): Promise<{ remaining: number; limit: number; allowed: boolean } | null> {
  try {
    const res = await fetch(`${getApiBase()}/api/trial-quota`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default function AnalyzePage() {
  const { t } = useI18n();
  const [entitlement, setEntitlementState] = useState<PlanEntitlement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [planId, setPlanId] = useState<PlanId>("trial");

  useEffect(() => {
    const param = readPlanParam();
    async function boot() {
      if (param === "starter" || param === "pro") {
        const current = getEntitlement();
        if (!current || current.id !== param) {
          window.location.replace(`/checkout/?plan=${param}`);
          return;
        }
        setPlanId(param);
        setEntitlementState(current);
        return;
      }

      // trial (default): sync remaining from server IP quota
      setPlanId("trial");
      activatePlan("trial");
      const quota = await fetchTrialQuota();
      if (quota) {
        const synced: PlanEntitlement = {
          id: "trial",
          quota: quota.limit,
          remaining: quota.remaining,
          activatedAt: new Date().toISOString(),
        };
        // keep local mirror in sync with server
        if (typeof window !== "undefined") {
          window.localStorage.setItem("ul-plan-entitlement", JSON.stringify(synced));
        }
        setEntitlementState(synced);
      } else {
        setEntitlementState(activatePlan("trial"));
      }
    }
    void boot();
  }, []);

  const canRun = useMemo(
    () => Boolean(file && entitlement && entitlement.remaining > 0 && !loading),
    [file, entitlement, loading],
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!file || !entitlement || entitlement.remaining <= 0) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("goal", goal);
    fd.append("plan", planId);

    try {
      const res = await fetch(`${getApiBase()}/api/analyze`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail = typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail || data);
        throw new Error(detail || `${res.status}`);
      }

      if (planId === "trial" && typeof data.trial_remaining === "number") {
        const synced: PlanEntitlement = {
          id: "trial",
          quota: typeof data.trial_limit === "number" ? data.trial_limit : entitlement.quota,
          remaining: data.trial_remaining,
          activatedAt: entitlement.activatedAt,
        };
        window.localStorage.setItem("ul-plan-entitlement", JSON.stringify(synced));
        setEntitlementState(synced);
      } else {
        setEntitlementState(consumeOne());
      }
      setResult(data.advice_markdown || "");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("Failed to fetch") || msg.includes("NetworkError")) {
        setError(`${t.analyze.errorPrefix}：${t.analyze.needBackend}`);
      } else {
        setError(`${t.analyze.errorPrefix}：${msg}`);
      }
      // refresh trial quota after 429
      if (planId === "trial") {
        const quota = await fetchTrialQuota();
        if (quota) {
          setEntitlementState({
            id: "trial",
            quota: quota.limit,
            remaining: quota.remaining,
            activatedAt: new Date().toISOString(),
          });
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-white/10 pt-[env(safe-area-inset-top)]">
        <WeChatBanner />
        <div className="mx-auto flex h-12 max-w-content items-center justify-between safe-px md:h-14">
          <Link href="/" className="font-display text-[15px] font-semibold tracking-[0.04em] text-mist-50">
            Universe Lab
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/#pricing" className="text-[12px] text-mist-300 hover:text-mist-50">
              {t.analyze.buyMore}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl py-10 safe-px md:py-16">
        <h1 className="keep-phrase font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.analyze.title}
        </h1>
        <p className="mt-3 text-[15px] text-mist-300">{t.analyze.subtitle}</p>
        {planId === "trial" ? (
          <p className="mt-2 text-[12px] text-mist-500">{t.analyze.ipQuotaHint}</p>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-mist-400">
          <span>
            {t.analyze.remaining}：{" "}
            <strong className="text-mist-50">
              {entitlement ? `${entitlement.remaining} / ${entitlement.quota}` : "0"}
            </strong>
          </span>
          {entitlement ? (
            <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide">
              {entitlement.id}
            </span>
          ) : null}
        </div>

        {!entitlement || entitlement.remaining <= 0 ? (
          <div className="mt-8 rounded-[20px] border border-white/10 bg-[#111113] p-5 md:p-6">
            <p className="text-mist-200">{t.analyze.noQuota}</p>
            <Link
              href="/#pricing"
              className="mt-4 inline-flex rounded-full bg-mist-50 px-5 py-2.5 text-sm font-medium text-ink-950"
            >
              {t.analyze.buyMore}
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-5 rounded-[20px] border border-white/10 bg-[#111113] p-5 md:p-6">
            <div>
              <label className="text-[13px] text-mist-400">{t.analyze.uploadLabel}</label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                required
                className="mt-2 block w-full text-sm text-mist-200 file:mr-4 file:rounded-full file:border-0 file:bg-mist-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-ink-950"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <p className="mt-2 text-[12px] text-mist-500">{t.analyze.dropHint}</p>
            </div>
            <div>
              <label className="text-[13px] text-mist-400">{t.analyze.goalLabel}</label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                rows={3}
                placeholder={t.analyze.goalPlaceholder}
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-mist-50 outline-none ring-0 placeholder:text-mist-600 focus:border-white/25"
              />
            </div>
            <button
              type="submit"
              disabled={!canRun}
              className="inline-flex rounded-full bg-mist-50 px-6 py-3 text-sm font-medium text-ink-950 transition enabled:hover:bg-white disabled:opacity-40"
            >
              {loading ? t.analyze.analyzing : t.analyze.submit}
            </button>
          </form>
        )}

        {error ? <p className="mt-6 text-sm text-red-300">{error}</p> : null}

        {result ? (
          <section className="mt-10 rounded-[20px] border border-white/10 bg-[#111113] p-5 md:p-6">
            <h2 className="text-lg text-mist-50">{t.analyze.resultTitle}</h2>
            <pre className="mt-4 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-mist-200">
              {result}
            </pre>
          </section>
        ) : null}

        <Link href="/" className="mt-10 inline-block text-sm text-mist-400 hover:text-mist-100">
          ← {t.analyze.backHome}
        </Link>
      </main>
    </div>
  );
}
