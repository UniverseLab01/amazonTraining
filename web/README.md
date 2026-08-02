# Universe Lab Website

AI 亞馬遜廣告優化 Agent 官方 Landing Page。

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Client-side i18n：`zh-TW` / `zh-CN` / `en`
- `output: "export"` 靜態輸出，便於全球 CDN / 國內對象存儲鏡像

## Develop

```bash
cd web
npm install
npm run dev
```

開啟 http://localhost:3000

## Build static site

```bash
cd web
npm run build
# 輸出於 web/out/
```

## Sections

Hero → Pain Points → About & Solution → Case Study → Pricing (USD) → FAQ → Contact → Footer
