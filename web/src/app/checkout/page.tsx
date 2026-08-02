"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/context";
import { activatePlan, getStripeLink } from "@/lib/plan";
import type { PlanId } from "@/i18n/types";

function readPlan(): PlanId | null {
  if (typeof window === "undefined") return null;
  const plan = new URLSearchParams(window.location.search).get("plan");
  if (plan === "starter" || plan === "pro") return plan;
  if (plan === "trial") return "trial";
  return null;
}

export default function CheckoutPage() {
  const { t } = useI18n();
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const plan = readPlan();
    if (plan === "trial") {
      activatePlan("trial");
      window.location.replace("/analyze/?plan=trial");
      return;
    }
    setPlanId(plan);
  }, []);

  const plan = useMemo(
    () => t.pricing.plans.find((p) => p.id === planId) || null,
    [t, planId],
  );

  function completeAndGo(id: "starter" | "pro") {
    setBusy(true);
    activatePlan(id, { replace: true });
    setDone(true);
    window.setTimeout(() => {
      window.location.href = `/analyze/?plan=${id}`;
    }, 600);
  }

  function payStripe() {
    if (planId !== "starter" && planId !== "pro") return;
    const link = getStripeLink(planId);
    if (link) {
      // After Stripe Payment Link, configure success URL to /analyze/?plan=...
      window.location.href = link;
      return;
    }
    completeAndGo(planId);
  }

  if (planId === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950 text-mist-300">
        …
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-ink-950 px-5 py-20 text-center">
        <p className="text-mist-200">{t.checkout.unknownPlan}</p>
        <Link href="/#pricing" className="mt-6 inline-block text-mist-50 underline">
          {t.checkout.back}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-950">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:px-8">
          <Link href="/" className="font-display text-[15px] font-semibold tracking-[0.04em] text-mist-50">
            Universe Lab
          </Link>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-lg px-5 py-14 md:px-8">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-mist-50">
          {t.checkout.title}
        </h1>
        <p className="mt-3 text-[15px] text-mist-300">{t.checkout.subtitle}</p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-mist-400">{plan.name}</p>
              <p className="mt-2 font-display text-4xl font-semibold text-mist-50">{plan.price}</p>
              <p className="mt-1 text-[12px] text-mist-400">{plan.unit}</p>
            </div>
            <p className="text-sm text-mist-300">{plan.quota}</p>
          </div>
          <p className="mt-6 text-[12px] uppercase tracking-[0.16em] text-mist-500">{t.checkout.includes}</p>
          <ul className="mt-3 space-y-2 text-[14px] text-mist-300">
            {plan.features.map((f) => (
              <li key={f}>· {f}</li>
            ))}
          </ul>

          {done ? (
            <p className="mt-8 text-sm text-mist-100">{t.checkout.successRedirect}</p>
          ) : (
            <div className="mt-8 space-y-3">
              <button
                type="button"
                disabled={busy}
                onClick={payStripe}
                className="flex w-full justify-center rounded-full bg-mist-50 px-4 py-3 text-sm font-medium text-ink-950 disabled:opacity-50"
              >
                {busy
                  ? t.checkout.processing
                  : getStripeLink(planId === "starter" || planId === "pro" ? planId : "starter")
                    ? t.checkout.payWithStripe
                    : t.checkout.demoPay}
              </button>
            </div>
          )}
        </div>

        <Link href="/#pricing" className="mt-8 inline-block text-sm text-mist-400 hover:text-mist-100">
          ← {t.checkout.back}
        </Link>
      </main>
    </div>
  );
}
