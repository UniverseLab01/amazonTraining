"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getDictionary } from "./dictionaries";
import type { Dictionary, Locale } from "./types";

const STORAGE_KEY = "ul-locale";

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function isWeChatBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /MicroMessenger/i.test(navigator.userAgent);
}

function detectLocale(): Locale {
  if (typeof window === "undefined") return "zh-TW";
  const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
  if (saved === "zh-TW" || saved === "zh-CN" || saved === "en") return saved;
  if (isWeChatBrowser()) return "zh-CN";
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("zh-cn") || lang === "zh-hans" || lang.startsWith("zh-sg")) {
    return "zh-CN";
  }
  if (lang.startsWith("zh")) return "zh-TW";
  if (lang.startsWith("en")) return "en";
  return "zh-TW";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("zh-TW");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocaleState(detectLocale());
    setReady(true);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      t: getDictionary(locale),
      setLocale,
    }),
    [locale, setLocale],
  );

  return (
    <I18nContext.Provider value={value}>
      <div className={ready ? "animate-fade-in" : "opacity-0"}>{children}</div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
