import type { Metadata } from "next";
import { Outfit, Manrope } from "next/font/google";
import { I18nProvider } from "@/i18n/context";
import "./globals.css";

const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Universe Lab｜AI 亞馬遜廣告優化 Agent",
  description:
    "結合 15 年 APAC 跨境實戰與億級廣告操盤經驗的 AI Agent，一眼看穿無效 ACOS，秒出執行 SOP。",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-TW" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink-950 text-mist-50 antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
