export type Locale = "zh-TW" | "zh-CN" | "en";

export const LOCALES: { code: Locale; label: string }[] = [
  { code: "zh-TW", label: "繁中" },
  { code: "zh-CN", label: "简中" },
  { code: "en", label: "EN" },
];

export type PlanId = "trial" | "starter" | "pro";

export type AgentStatus = "live" | "soon";

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    pain: string;
    about: string;
    agents: string; // reserved for future multi-agent nav
    cases: string;
    pricing: string;
    faq: string;
    contact: string;
    cta: string;
  };
  hero: {
    brand: string;
    headline: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    demoLabel: string;
    demoCaption: string;
  };
  pain: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    stats: { value: string; label: string }[];
    points: { title: string; body: string }[];
  };
  agents: {
    eyebrow: string;
    title: string;
    lead: string;
    live: string;
    soon: string;
    items: {
      id: string;
      status: AgentStatus;
      name: string;
      body: string;
      cta: string;
    }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    lead: string;
    beforeTitle: string;
    afterTitle: string;
    tableHeaders: string[];
    tableRows: string[][];
    sopTitle: string;
    sopSteps: { step: string; action: string; detail: string }[];
    testimonials: { quote: string; name: string; role: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    currencyNote: string;
    popular: string;
    plans: {
      id: PlanId;
      name: string;
      price: string;
      unit: string;
      quota: string;
      features: string[];
      cta: string;
      featured?: boolean;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    emailLabel: string;
    email: string;
    advisory: string;
  };
  footer: {
    brand: string;
    rights: string;
    privacy: string;
    terms: string;
    disclaimer: string;
  };
  privacyPage: {
    title: string;
    updated: string;
    body: string[];
  };
  termsPage: {
    title: string;
    updated: string;
    body: string[];
  };
  analyze: {
    title: string;
    subtitle: string;
    uploadLabel: string;
    goalLabel: string;
    goalPlaceholder: string;
    submit: string;
    analyzing: string;
    remaining: string;
    noQuota: string;
    buyMore: string;
    backHome: string;
    resultTitle: string;
    needBackend: string;
    errorPrefix: string;
    dropHint: string;
    ipQuotaHint: string;
    emailHint: string;
    emailPlaceholder: string;
    emailSync: string;
    emailSyncing: string;
    emailSynced: string;
    emailSyncMiss: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    payNow: string;
    demoPay: string;
    processing: string;
    includes: string;
    back: string;
    successRedirect: string;
    unknownPlan: string;
    payHint: string;
    wechatHint: string;
  };
  wechatBanner: {
    title: string;
    body: string;
  };
};
