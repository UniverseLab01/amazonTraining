"use client";

import { useEffect, useState } from "react";
import { isWeChatBrowser, useI18n } from "@/i18n/context";

export function WeChatBanner() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(isWeChatBrowser());
  }, []);

  if (!show) return null;

  return (
    <div className="border-b border-white/10 bg-[#1d1d1f] px-4 py-2 text-center text-[11px] leading-snug text-mist-200 sm:text-[12px]">
      <span className="text-mist-50">{t.wechatBanner.title} · </span>
      {t.wechatBanner.body}
    </div>
  );
}
