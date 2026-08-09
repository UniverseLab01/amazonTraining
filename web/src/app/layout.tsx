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
    "由團隊在亞馬遜廣告生態一線操盤累積的方法論所訓練的 AI Agent。獨立產品，與 Amazon 無關。一眼看穿無效 ACOS，輸出可執行 SOP。",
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
