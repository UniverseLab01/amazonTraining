"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/context";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-sm font-semibold tracking-[0.04em] text-mist-50">{t.footer.brand}</p>
        <div className="flex flex-wrap items-center gap-5 text-[13px] text-mist-400">
          <span>{t.footer.rights}</span>
          <Link href="/terms/" className="transition hover:text-mist-100">
            {t.footer.terms}
          </Link>
          <Link href="/privacy/" className="transition hover:text-mist-100">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-content px-5 text-[12px] text-mist-500 md:px-8">{t.footer.disclaimer}</p>
    </footer>
  );
}
