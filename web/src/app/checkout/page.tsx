"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WeChatBanner } from "@/components/WeChatBanner";
import { useI18n } from "@/i18n/context";
import { activatePlan, getPaymentLink } from "@/lib/plan";
import { isWeChatBrowser } from "@/i18n/context";
import type { PlanId } from "@/i18n/types";

function readPlan(): PlanId | null {
  if (typeof window === "undefined") return null;
  const plan = new URLSearchParams(window.location.search).get("plan");
  if (plan === "starter" || plan === "pro") return plan;
  if (plan === "trial") return "trial";
  return null;
}

export default function CheckoutPage() {
  const { t, locale } = useI18n();
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [inWeChat, setInWeChat] = useState(false);

  useEffect(() => {
    const plan = readPlan();
    if (plan === "trial") {
      activatePlan("trial");
      window.location.replace("/analyze/?plan=trial");
      return;
    }
    setPlanId(plan);
    setInWeChat(isWeChatBrowser());
  }, []);

  const plan = useMemo(
    () => t.pricing.plans.find((p) => p.id === planId) || null,
    [t, planId],
  );

  const paymentLink = useMemo(() => {
    if (planId !== "starter" && planId !== "pro") return null;
    return getPaymentLink(planId, locale);
  }, [planId, locale]);

  function completeAndGo(id: "starter" | "pro") {
    setBusy(true);
    activatePlan(id, { replace: true });
    setDone(true);
    window.setTimeout(() => {
      window.location.href = `/analyze/?plan=${id}`;
    }, 600);
  }

  function payNow() {
    if (planId !== "starter" && planId !== "pro") return;
    if (paymentLink) {
      window.location.href = paymentLink;
      return;
    }
    completeAndGo(planId);
  }

  if (planId === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950 text-mist-300">
        Loading…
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
    <div className="min-h-screen bg-black">
      <header className="border-b border-white/10 pt-[env(safe-area-inset-top)]">
        <WeChatBanner />
        <div className="mx-auto flex h-12 max-w-content items-center justify-between safe-px md:h-14">
          <Link href="/" className="font-display text-[15px] font-semibold tracking-[0.02em] text-mist-50">
            Universe Lab
          </Link>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-lg py-12 safe-px md:py-16">
        <h1 className="keep-phrase font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
          {t.checkout.title}
        </h1>
        <p className="mt-3 text-[15px] text-mist-300">{t.checkout.subtitle}</p>
        {inWeChat ? (
          <p className="mt-4 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[13px] text-mist-200">
            {t.checkout.wechatHint}
          </p>
        ) : null}

        <div className="mt-8 rounded-[20px] border border-white/10 bg-[#111113] p-5 md:p-6">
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
                onClick={payNow}
                className="flex w-full justify-center rounded-full bg-mist-50 px-4 py-3 text-sm font-medium text-ink-950 disabled:opacity-50"
              >
                {busy ? t.checkout.processing : paymentLink ? t.checkout.payNow : t.checkout.demoPay}
              </button>
              <p className="text-[12px] leading-relaxed text-mist-400">{t.checkout.payHint}</p>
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
