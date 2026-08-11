import type { PlanId } from "@/i18n/types";
import type { Locale } from "@/i18n/types";

export type PlanEntitlement = {
  id: PlanId;
  quota: number;
  remaining: number;
  activatedAt: string;
};

const STORAGE_KEY = "ul-plan-entitlement";
const EMAIL_KEY = "ul-billing-email";

export const PLAN_QUOTA: Record<PlanId, number> = {
  trial: 2,
  starter: 10,
  pro: 20,
};

export function getBillingEmail(): string {
  if (typeof window === "undefined") return "";
  return (window.localStorage.getItem(EMAIL_KEY) || "").trim();
}

export function setBillingEmail(email: string): string {
  const next = email.trim().toLowerCase();
  if (typeof window !== "undefined") {
    if (next) window.localStorage.setItem(EMAIL_KEY, next);
    else window.localStorage.removeItem(EMAIL_KEY);
  }
  return next;
}

export function writeEntitlement(next: PlanEntitlement): PlanEntitlement {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

export async function syncPaidEntitlement(email: string): Promise<PlanEntitlement | null> {
  const key = email.trim().toLowerCase();
  if (!key) return null;
  try {
    const res = await fetch(`${getApiBase()}/api/paid-entitlement?email=${encodeURIComponent(key)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.plan !== "starter" && data.plan !== "pro") return null;
    const next: PlanEntitlement = {
      id: data.plan,
      quota: Number(data.quota) || PLAN_QUOTA[data.plan as PlanId],
      remaining: Number(data.remaining) || 0,
      activatedAt: data.updated_at || new Date().toISOString(),
    };
    setBillingEmail(key);
    return writeEntitlement(next);
  } catch {
    return null;
  }
}

export function getEntitlement(): PlanEntitlement | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlanEntitlement;
  } catch {
    return null;
  }
}

export function setEntitlement(id: PlanId): PlanEntitlement {
  const quota = PLAN_QUOTA[id];
  const next: PlanEntitlement = {
    id,
    quota,
    remaining: quota,
    activatedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

/** Activate trial only if user has no plan yet, or upgrade path replaces. */
export function activatePlan(id: PlanId, opts?: { replace?: boolean }): PlanEntitlement {
  const current = getEntitlement();
  if (id === "trial" && current && !opts?.replace) {
    return current;
  }
  // Paid plans always refresh quota on successful checkout
  if (id === "starter" || id === "pro" || opts?.replace || !current) {
    return setEntitlement(id);
  }
  return current;
}

export function consumeOne(): PlanEntitlement | null {
  const current = getEntitlement();
  if (!current || current.remaining <= 0) return current;
  const next = { ...current, remaining: current.remaining - 1 };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function planHref(id: PlanId): string {
  if (id === "trial") return "/analyze/?plan=trial";
  return `/checkout/?plan=${id}`;
}

export function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";
}

type CurrencyKey = "usd" | "twd" | "cny";

function currencyForLocale(locale?: Locale): CurrencyKey {
  if (locale === "zh-TW") return "twd";
  if (locale === "zh-CN") return "cny";
  return "usd";
}

function envCheckout(plan: "starter" | "pro", currency: CurrencyKey): string | undefined {
  const table: Record<"starter" | "pro", Record<CurrencyKey, string | undefined>> = {
    starter: {
      usd: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_STARTER_USD,
      twd: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_STARTER_TWD,
      cny: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_STARTER_CNY,
    },
    pro: {
      usd: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_PRO_USD,
      twd: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_PRO_TWD,
      cny: process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_PRO_CNY,
    },
  };
  return table[plan][currency]?.trim() || undefined;
}

/**
 * Locale → currency checkout link for Alipay path:
 * zh-CN must use CNY link (Alipay only shows for China + CNY).
 * Fallback order: locale currency → generic STARTER/PRO → LS → Stripe.
 */
export function getPaymentLink(id: "starter" | "pro", locale?: Locale): string | null {
  const currency = currencyForLocale(locale);
  const localized = envCheckout(id, currency);
  if (localized) return localized;

  // fallbacks across currencies (prefer matching product family)
  for (const c of [currency, "usd", "twd", "cny"] as CurrencyKey[]) {
    const v = envCheckout(id, c);
    if (v) return v;
  }

  if (id === "starter") {
    return (
      process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_STARTER ||
      process.env.NEXT_PUBLIC_LS_PAYMENT_LINK_STARTER ||
      process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_STARTER ||
      null
    );
  }
  return (
    process.env.NEXT_PUBLIC_PADDLE_CHECKOUT_PRO ||
    process.env.NEXT_PUBLIC_LS_PAYMENT_LINK_PRO ||
    process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_PRO ||
    null
  );
}

/** @deprecated use getPaymentLink */
export function getStripeLink(id: "starter" | "pro"): string | null {
  return getPaymentLink(id);
}
