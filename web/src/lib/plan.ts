import type { PlanId } from "@/i18n/types";

export type PlanEntitlement = {
  id: PlanId;
  quota: number;
  remaining: number;
  activatedAt: string;
};

const STORAGE_KEY = "ul-plan-entitlement";

export const PLAN_QUOTA: Record<PlanId, number> = {
  trial: 2,
  starter: 10,
  pro: 20,
};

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

/** Prefer Paddle MoR links (supports localized currency / Alipay path); LS then Stripe as fallback. */
export function getPaymentLink(id: "starter" | "pro"): string | null {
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
