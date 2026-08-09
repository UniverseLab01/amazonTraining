import type { Metadata, Viewport } from "next";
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
    "由超過 15 年 Amazon 官方實戰經驗訓練的 AI Agent，一眼看穿無效 ACOS，直接輸出可上後台執行的 SOP。",
  icons: { icon: "/favicon.ico" },
  formatDetection: { telephone: false, email: false, address: false },
  other: {
    "x-dns-prefetch-control": "on",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-TW" className={`${display.variable} ${body.variable}`}>
      <body className="bg-black text-mist-50 antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
