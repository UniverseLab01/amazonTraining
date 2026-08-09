"use client";

import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WeChatBanner } from "@/components/WeChatBanner";
import { useI18n } from "@/i18n/context";

const links = [
  { href: "#pain", key: "pain" as const },
  { href: "#about", key: "about" as const },
  { href: "#cases", key: "cases" as const },
  { href: "#pricing", key: "pricing" as const },
  { href: "#faq", key: "faq" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-black/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <WeChatBanner />
      <div className="mx-auto flex h-12 max-w-content items-center justify-between safe-px md:h-14">
        <a href="#top" className="font-display text-[15px] font-semibold tracking-[0.02em] text-mist-50">
          Universe Lab
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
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

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <a
            href="/analyze/?plan=trial"
            className="hidden rounded-full bg-mist-50 px-4 py-1.5 text-[12px] font-medium text-ink-950 transition hover:bg-white sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-mist-100 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span className={`h-px w-4 bg-mist-50 transition ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`h-px w-4 bg-mist-50 transition ${open ? "-translate-y-0.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-black lg:hidden">
          <nav className="mx-auto flex max-w-content flex-col gap-1 py-4 safe-px pb-[max(1rem,env(safe-area-inset-bottom))]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-3 text-[17px] text-mist-100"
                onClick={() => setOpen(false)}
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a
              href="/analyze/?plan=trial"
              className="mt-2 inline-flex justify-center rounded-full bg-mist-50 px-4 py-3 text-sm font-medium text-ink-950"
              onClick={() => setOpen(false)}
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
