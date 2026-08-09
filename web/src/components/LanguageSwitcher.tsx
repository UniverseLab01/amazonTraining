"use client";

import { LOCALES } from "@/i18n/types";
import { useI18n } from "@/i18n/context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md"
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((item) => {
        const active = item.code === locale;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            className={`min-w-[2.25rem] rounded-full px-2 py-1 text-[10px] tracking-wide transition-colors duration-200 sm:min-w-[2.75rem] sm:px-2.5 sm:text-[11px] ${
              active
                ? "bg-mist-50 text-ink-950"
                : "text-mist-300 hover:text-mist-50"
            }`}
            aria-pressed={active}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
