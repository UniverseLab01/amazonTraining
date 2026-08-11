#!/usr/bin/env bash
# Interactive checklist printer for public launch + Paddle.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cat <<'EOF'
============================================================
Universe Lab — 官網 + Paddle 支付寶 上線檢查清單
============================================================

【A. 你必須在瀏覽器完成（我無法代登）】
1. 買國際域名（.com / .ai / .io，不要 .cn）
2. 域名 NS 指到 Cloudflare；開 Proxy
3. Cloudflare Email Routing → 轉到你的 Gmail（可選）
4. 註冊 Paddle → 完成 KYC
5. Paddle 建立商品：
   Starter: USD 29 / TWD 940 / CNY 210（月訂）
   Pro:     USD 49 / TWD 1580 / CNY 350（月訂）
6. 每個 Price 的 Success URL：
   https://你的域名/analyze/?plan=starter
   https://你的域名/analyze/?plan=pro
7. 申請並開啟 Alipay（Checkout settings）
8. Developer → Notifications：
   Endpoint: https://api.你的域名/api/webhooks/paddle
   事件: transaction.completed, subscription.activated, subscription.updated
   複製 Webhook secret

【B. Cloudflare Pages】
- Connect GitHub: UniverseLab01/amazonTraining
- Root: web
- Build: npm ci && npm run build
- Output: out
- Env（Production）填入 web/.env.example 裡所有 NEXT_PUBLIC_PADDLE_* 與 API URL

【C. API（建議 Fly sin）】
  cd '"$ROOT"'
  brew install flyctl   # 若尚未安裝
  fly auth login
  fly apps create universe-lab-api
  fly secrets set \
    OPENAI_API_KEY='（N1cA 那把）' \
    ALLOWED_ORIGINS='https://你的域名,https://www.你的域名' \
    PADDLE_WEBHOOK_SECRET='whsec_...' \
    PADDLE_PRICE_STARTER_USD='pri_...' \
    PADDLE_PRICE_STARTER_TWD='pri_...' \
    PADDLE_PRICE_STARTER_CNY='pri_...' \
    PADDLE_PRICE_PRO_USD='pri_...' \
    PADDLE_PRICE_PRO_TWD='pri_...' \
    PADDLE_PRICE_PRO_CNY='pri_...'
  fly deploy
  # 自訂域名：fly certs add api.你的域名

【D. 必測】
- 台灣網開首頁 /analyze /health
- 微信內建瀏覽器開首頁（應見橫幅）
- 出境網開分析
- 家用寬頻（失敗可接受）
- 繁中 → TWD checkout
- 簡中 → CNY checkout（應能見支付寶，審過後）
- EN → USD checkout
- 微信內付款（預期可能失敗）／系統瀏覽器成功
- 付費後查：GET /api/paid-entitlement?email=你的信箱

【E. 微信公眾號】
- 只外連 HTTPS 官網
- 文案：請用系統瀏覽器打開再付款；不承諾全國秒開；不做 ICP

============================================================
程式已備妥：Dockerfile / fly.toml / webhook / 語系 checkout 連結
完成 A–C 後把域名與 Paddle 連結貼回來，我可幫你核對 env。
============================================================
EOF
