"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/context";

export default function PrivacyPage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-white/10 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-12 max-w-content items-center justify-between safe-px md:h-14">
          <Link href="/" className="font-display text-[15px] font-semibold tracking-[0.04em] text-mist-50">
            Universe Lab
          </Link>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="mx-auto max-w-3xl py-14 safe-px md:py-16">
        <h1 className="keep-phrase font-display text-[28px] font-semibold tracking-[-0.03em] text-mist-50 md:text-[40px]">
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
