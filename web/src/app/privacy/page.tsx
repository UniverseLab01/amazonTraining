"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/context";

export default function PrivacyPage() {
  const { t } = useI18n();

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
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-mist-50">
          {t.privacyPage.title}
        </h1>
        <p className="mt-3 text-sm text-mist-400">{t.privacyPage.updated}</p>
        <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-mist-300">
          {t.privacyPage.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <Link href="/" className="mt-12 inline-block text-sm text-mist-200 underline-offset-4 hover:underline">
          ← Universe Lab
        </Link>
      </main>
    </div>
  );
}
