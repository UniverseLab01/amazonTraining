"use client";

import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WeChatBanner } from "@/components/WeChatBanner";
import { useI18n } from "@/i18n/context";

const links = [
  { href: "#pain", key: "pain" as const },
  { href: "#about", key: "about" as const },
  { href: "#agents", key: "agents" as const },
  { href: "#cases", key: "cases" as const },
  { href: "#pricing", key: "pricing" as const },
  { href: "#faq", key: "faq" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/75 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <WeChatBanner />
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:h-[4.25rem] md:px-8">
        <a href="#top" className="font-display text-[15px] font-semibold tracking-[0.04em] text-mist-50">
          Universe Lab
        </a>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-mist-300 transition-colors hover:text-mist-50"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="/analyze/?plan=trial"
            className="hidden rounded-full bg-mist-50 px-4 py-2 text-[12px] font-medium text-ink-950 transition hover:bg-white sm:inline-flex"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
