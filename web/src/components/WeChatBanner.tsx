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
    <div className="border-b border-white/10 bg-white/[0.06] px-5 py-2.5 text-center text-[12px] leading-relaxed text-mist-200 md:px-8">
      <span className="font-medium text-mist-50">{t.wechatBanner.title} · </span>
      {t.wechatBanner.body}
    </div>
  );
}
