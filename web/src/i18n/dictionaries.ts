import type { Dictionary, Locale } from "./types";

const zhTW: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亞馬遜廣告優化 Agent",
    description:
      "以團隊在亞馬遜廣告一線操盤經驗訓練的 AI Agent，幫跨境賣家一眼看出無效 ACOS，直接給出可上後台執行的 SOP。獨立產品，與 Amazon 無關。",
  },
  nav: {
    pain: "痛點",
    about: "為什麼是我們",
    agents: "Agents",
    cases: "實戰案例",
    pricing: "方案價格",
    faq: "常見問題",
    contact: "聯絡我們",
    cta: "免費開始分析",
  },
  hero: {
    brand: "Universe Lab",
    headline: "一眼看穿無效 ACOS，直接給你可執行 SOP。",
    sub: "不是通用聊天機器人。這是用團隊多年在亞馬遜廣告一線操盤經驗訓練出來的廣告優化 Agent，給台灣、中國大陸與全球跨境賣家使用。",
    primaryCta: "免費試用 2 次分析",
    secondaryCta: "查看方案價格",
    demoLabel: "產品 Demo",
    demoCaption: "上傳報表 → 產出操盤指令",
  },
  pain: {
    eyebrow: "你是不是也遇過",
    title: "廣告費一直燒，報表卻看不出下一步。",
    items: [
      {
        title: "ACOS 壓不下來",
        body: "預算被廣泛比對／自動投放吃掉，真正能出單的精確比對關鍵字反而沒預算。",
      },
      {
        title: "人少、經驗不夠",
        body: "每天開幾十份搜尋詞報告，優化全靠感覺與加班，資深投手一忙就斷層。",
      },
      {
        title: "通用 AI 只會講空話",
        body: "「請優化文案」「注意預算」——沒有對象、沒有數字，後台根本無法照做。",
      },
      {
        title: "旺季決策太慢",
        body: "黃金檔期以小時計，等人工復盤排程，流量窗口已經過去。",
      },
    ],
  },
  about: {
    eyebrow: "為什麼是 Universe Lab",
    title: "15 年 Amazon 官方實戰經驗訓練而成的 AI Agent。",
    lead: "Universe Lab 的底層方法論，來自團隊長期在 Amazon 廣告生態服務品牌與賣家、打進亞太與歐美市場的一線操盤經驗。我們把官方訓練邏輯、帳戶健檢框架與高階投手判斷，做成可複製的決策引擎——不是會聊天的模型，而是會下指令的操盤大腦。",
    stats: [
      { value: "15+ yrs", label: "Amazon 官方體系實戰經驗" },
      { value: "$1B+", label: "累計操盤營業額" },
      { value: "$200M+", label: "經手廣告營收" },
      { value: "APAC → Global", label: "亞太到歐美站點經驗" },
    ],
    points: [
      {
        title: "官方方法論 × 真實帳戶訊號",
        body: "用 Amazon 廣告體系的結構思維解讀你的報表，找出無效花費與可擴量結構。",
      },
      {
        title: "後台能照做的執行語言",
        body: "點名關鍵字、出價降幅、暫停清單、否定關鍵字——運營打開後台就能照做。",
      },
      {
        title: "一次給完、能拿來決策的輸出",
        body: "【核心診斷】【數據歸因】【戰略思維】【即刻執行 SOP】，一次給完，減少無效會議。",
      },
    ],
  },
  agents: {
    eyebrow: "Agent",
    title: "廣告優化 Agent",
    lead: "上傳亞馬遜廣告報表，拿到可在後台照做的 SOP。",
    live: "已上線",
    soon: "即將推出",
    items: [
      {
        id: "ads",
        status: "live",
        name: "廣告優化 Agent",
        body: "上傳搜尋詞／投放報表，輸出可在廣告後台照做的 SOP。",
        cta: "免費開始分析",
      },
    ],
  },
  cases: {
    eyebrow: "實戰案例",
    title: "從原始廣告報表，到運營可直接執行的 SOP。",
    lead: "左側是賣家常見的搜尋詞報表示意；右側是 Agent 產出、可直接貼進後台的步驟。",
    beforeTitle: "Before｜廣告報表示意",
    afterTitle: "After｜運營執行 SOP",
    tableHeaders: ["廣告活動", "顧客搜尋詞", "曝光", "點擊", "花費", "銷售", "ACOS"],
    tableRows: [
      ["Brand-SP-Exact", "wireless earbuds", "12,000", "340", "$85.5", "$420", "20%"],
      ["Category-SP-Broad", "cheap headphones", "15,000", "400", "$95.0", "$40", "237%"],
      ["Competitor-SP", "sony wf-1000", "5,000", "120", "$48.0", "$0", "—"],
      ["Research-SP", "best earbuds 2024", "3,000", "90", "$35.0", "$0", "—"],
      ["Auto-SP", "noise cancelling buds", "9,000", "180", "$55.0", "$210", "26%"],
    ],
    sopTitle: "今日必做（可直接貼進投手 checklist）",
    sopSteps: [
      {
        step: "01",
        action: "暫停無效花費",
        detail: "後台暫停搜尋詞：sony wf-1000、best earbuds 2024（有花費、零訂單）。",
      },
      {
        step: "02",
        action: "下調出價",
        detail: "Category-SP-Broad 整組出價下調 30%；單次點擊成本高於帳戶均值 1.5 倍的詞再降 15%。",
      },
      {
        step: "03",
        action: "收割到精確比對",
        detail: "將 wireless earbuds、noise cancelling buds 拉進 Exact 廣告組，起始出價 = 目前 CPC × 1.1。",
      },
      {
        step: "04",
        action: "加否定關鍵字",
        detail: "否定 Exact：cheap、sony；否定 Phrase：best 2024。避免研究型流量再燒預算。",
      },
      {
        step: "05",
        action: "預算重分配",
        detail: "從 Broad／競品活動抽 25% 日預算到 Brand Exact 與新 Exact 收割組。",
      },
    ],
    testimonials: [
      {
        quote: "以前一份報表要盯兩小時，現在十分鐘就有暫停清單跟否詞，當週 ACOS 就往下走。",
        name: "Lisa",
        role: "3C 跨境賣家｜美國站",
      },
      {
        quote: "終於不是『建議優化』。出價降多少、搬哪些詞，投手可以直接進廣告後台執行。",
        name: "Ken",
        role: "家居品牌廣告經理｜歐洲站",
      },
      {
        quote: "當成每週復盤助手，新人也能照 SOP 操作，不用事事等資深投手。",
        name: "Mia",
        role: "代理商投手｜亞太",
      },
    ],
  },
  pricing: {
    eyebrow: "方案價格",
    title: "台灣用戶以新台幣（TWD）結帳。",
    lead: "價格對齊 Paddle 結帳顯示。繁中頁面以台幣標示；最終金額以 Paddle 付款頁為準。",
    currencyNote: "顯示幣別：TWD · 由 Paddle 收款",
    popular: "最受歡迎",
    plans: [
      {
        id: "trial",
        name: "免費體驗",
        price: "NT$0",
        unit: "TWD",
        quota: "2 次報表分析",
        features: ["完整四大區塊輸出", "支援 Excel / CSV", "立刻進入 Agent 分析"],
        cta: "免費開始使用",
      },
      {
        id: "starter",
        name: "入門訂閱",
        price: "NT$940",
        unit: "TWD／月",
        quota: "10 次報表分析",
        features: ["付款後立刻開通 10 次", "適合個人賣家每週復盤", "多語輸出"],
        cta: "開始訂閱",
        featured: true,
      },
      {
        id: "pro",
        name: "專業訂閱",
        price: "NT$1,580",
        unit: "TWD／月",
        quota: "20 次報表分析",
        features: ["付款後立刻開通 20 次", "適合團隊協作節奏", "優先取得功能更新"],
        cta: "升級專業版",
      },
    ],
  },
  faq: {
    eyebrow: "常見問題",
    title: "收費與產品差異。",
    items: [
      {
        q: "怎麼收費？",
        a: "透過 Paddle（Merchant of Record）收款。繁中頁以台幣（TWD）標示，對應約 USD 29／49 的方案；結帳支援 Visa／Mastercard 與部分 Apple Pay。最終金額以 Paddle 付款頁為準。",
      },
      {
        q: "這跟直接把報表貼給 ChatGPT 有什麼不同？",
        a: "差在分析來源與輸出邏輯。Agent 來自團隊十五年服務 Amazon 賣家廣告生態的一線操盤經驗，給的是可直接執行的 SOP，不是通用模型的籠統建議。",
      },
      {
        q: "免費試用之後怎麼升級？",
        a: "到方案價格選擇入門或專業訂閱，付款完成後就會開通對應次數，再回到 Agent 上傳報表即可。",
      },
    ],
  },
  contact: {
    eyebrow: "聯絡與顧問",
    title: "企業方案與顧問諮詢。",
    lead: "來信告訴我們站點、品類與每月廣告花費，我們會回你適合的合作方式。",
    emailLabel: "聯絡信箱",
    email: "universelab01@gmail.com",
    advisory: "企業／代理商可洽詢客製次數與私有化部署。",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "隱私權條款",
    terms: "使用條款",
    disclaimer: "獨立產品，與 Amazon.com, Inc. 無關。非官方合作或認證。",
  },
  privacyPage: {
    title: "隱私權條款",
    updated: "最後更新：2026-08-09",
    body: [
      "Universe Lab（以下稱「我們」）重視您的隱私。本條款說明我們如何蒐集、使用與保護您在使用本網站與 AI 分析服務時提供的資訊。",
      "我們可能處理的資料包括：聯絡資訊、訂閱狀態、網路 IP（用於免費額度防濫用），以及您主動上傳的報表。報表僅用於產出分析結果與維持服務運作。",
      "付費由 Paddle（Merchant of Record）或信用卡收單方處理；我們不儲存完整卡號。MoR 可能依其隱私政策與當地法規處理稅務與帳單資料。",
      "Universe Lab 目前由獨立營運者提供服務；之後若設立工作室或公司，本條款中的營運主體名稱會更新並公告。",
      "如需查詢、更正或刪除個人資料，請聯絡 universelab01@gmail.com。",
    ],
  },
  termsPage: {
    title: "使用條款",
    updated: "最後更新：2026-08-09",
    body: [
      "使用 Universe Lab 即表示您同意本條款。本服務是獨立開發的軟體工具，協助賣家解讀自行上傳的廣告或其他營運報表。",
      "品牌與歸屬：Universe Lab 與 Amazon.com, Inc. 及其關係企業無關，不是官方產品、合作夥伴或認證方案。網站所稱方法論，是指團隊在亞馬遜廣告生態一線實務中自行整理的經驗，不含任何保密協議禁止揭露的雇主內部資訊。",
      "服務範圍：目前提供廣告優化 Agent；選品、市場分析等 Agent 將陸續上線。免費額度依 IP 限制。付費方案以各語系標示幣別與 Paddle 結帳頁金額為準。",
      "付款與稅務：全球用戶（含台灣、中國大陸及其他地區）可透過 Paddle（Merchant of Record）支付。結帳幣別依地區與語系顯示（例如台灣 TWD、大陸 CNY、全球 USD）。MoR 為法定賣方，並代為處理部分地區的銷售稅／VAT。Visa／Mastercard 為預設；支付寶需 Paddle 審核且商品需以 CNY 定價。微信支付不適用月費訂閱。若需發票請先來信；在設立台灣工作室或公司前，可能僅能提供 MoR 收據。",
      "中國大陸訪問：微信公眾號可外連本站。我們不保證所有大陸家用網路都能連到國際 CDN／API；也不提供 ICP 備案域名，除非未來設立境內主體。",
      "免責：分析結果僅供決策參考，不構成投資、稅務或平台合規保證。後台操作請自行核對。",
      "聯絡：universelab01@gmail.com",
    ],
  },
  analyze: {
    title: "廣告優化 Agent",
    subtitle: "上傳 Amazon 廣告報表（Excel / CSV），取得可執行的 SOP。",
    uploadLabel: "報表檔案",
    goalLabel: "優化目標（選填）",
    goalPlaceholder: "例：把 ACOS 壓到 25% 以下，並找出可擴量搜尋詞",
    submit: "開始分析",
    analyzing: "分析中，請稍候…",
    remaining: "剩餘分析次數",
    noQuota: "分析次數已用完，請升級方案後再繼續。",
    buyMore: "查看方案",
    backHome: "返回官網",
    resultTitle: "分析結果",
    needBackend: "請先啟動分析 API（預設 http://127.0.0.1:8000），並確認已設定 OPENAI_API_KEY。",
    errorPrefix: "分析失敗",
    dropHint: "支援 .xlsx / .xls / .csv",
    ipQuotaHint: "免費額度依網路 IP 計算，同一 IP 最多 2 次（清除瀏覽器無法重置）。",
  },
  checkout: {
    title: "確認方案並付款",
    subtitle: "以新台幣（TWD）顯示，經 Paddle 結帳。付款完成後開通分析次數，並進入 Agent。",
    payNow: "前往 Paddle 付款",
    demoPay: "模擬付款成功（開發／示範用）",
    processing: "處理中…",
    includes: "本方案包含",
    back: "返回方案",
    successRedirect: "付款成功，正在進入 Agent…",
    unknownPlan: "找不到此方案，請回到價格頁重新選擇。",
    payHint:
      "由 Paddle 以 Merchant of Record 收款。本頁以 TWD 標示；結帳支援 Visa／Mastercard 與部分 Apple Pay。最終金額以 Paddle 付款頁為準。",
    wechatHint: "偵測到微信內建瀏覽器。請用右上角選單「在瀏覽器打開」再付款，成功率較高。",
  },
  wechatBanner: {
    title: "目前在微信內開啟",
    body: "可以先瀏覽與試用。若要付款，請改用系統瀏覽器打開本頁（微信內刷國際卡經常會失敗）。",
  },
};

const zhCN: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亚马逊广告优化 Agent",
    description:
      "以团队在亚马逊广告一线操盘经验训练的 AI Agent，帮跨境卖家一眼看出无效 ACOS，直接给出可上后台执行的 SOP。独立产品，与 Amazon 无关。",
  },
  nav: {
    pain: "痛点",
    about: "为什么是我们",
    agents: "Agents",
    cases: "实战案例",
    pricing: "套餐价格",
    faq: "常见问题",
    contact: "联系我们",
    cta: "免费开始分析",
  },
  hero: {
    brand: "Universe Lab",
    headline: "一眼看穿无效 ACOS，直接给你可执行 SOP。",
    sub: "不是通用聊天机器人。这是用团队多年在亚马逊广告一线操盘经验训练出来的广告优化 Agent，面向台湾、中国大陆和全球跨境卖家。",
    primaryCta: "免费试用 2 次分析",
    secondaryCta: "查看套餐价格",
    demoLabel: "产品 Demo",
    demoCaption: "上传报表 → 产出操盘指令",
  },
  pain: {
    eyebrow: "你是不是也遇到过",
    title: "广告费一直烧，报表却看不出下一步。",
    items: [
      {
        title: "ACOS 压不下来",
        body: "预算被广泛匹配／自动投放吃掉，真正能出单的精确匹配关键词反而没预算。",
      },
      {
        title: "人少、经验不够",
        body: "每天开几十份搜索词报告，优化全靠感觉和加班，资深投手一忙就断层。",
      },
      {
        title: "通用 AI 只会讲空话",
        body: "「请优化文案」「注意预算」——没有对象、没有数字，后台根本没法照做。",
      },
      {
        title: "大促决策太慢",
        body: "黄金档期按小时计，等人工复盘排期，流量窗口已经过了。",
      },
    ],
  },
  about: {
    eyebrow: "为什么是 Universe Lab",
    title: "15 年 Amazon 官方实战经验训练而成的 AI Agent。",
    lead: "Universe Lab 的底层方法论，来自团队长期在 Amazon 广告生态服务品牌与卖家、打进亚太与欧美市场的一线操盘经验。我们把官方训练逻辑、账户体检框架和高阶投手判断，做成可复制的决策引擎——不是会聊天的模型，而是会下指令的操盘大脑。",
    stats: [
      { value: "15+ yrs", label: "Amazon 官方体系实战经验" },
      { value: "$1B+", label: "累计操盘营业额" },
      { value: "$200M+", label: "经手广告营收" },
      { value: "APAC → Global", label: "亚太到欧美站点经验" },
    ],
    points: [
      {
        title: "官方方法论 × 真实账户信号",
        body: "用 Amazon 广告体系的结构思维解读你的报表，找出无效花费与可放量结构。",
      },
      {
        title: "后台能照做的执行语言",
        body: "点名关键词、出价降幅、暂停清单、否定关键词——运营打开后台就能照做。",
      },
      {
        title: "一次给完、能拿来决策的输出",
        body: "【核心诊断】【数据归因】【战略思维】【即刻执行 SOP】，一次给完，减少无效会议。",
      },
    ],
  },
  agents: {
    eyebrow: "Agent",
    title: "广告优化 Agent",
    lead: "上传亚马逊广告报表，拿到可在后台照做的 SOP。",
    live: "已上线",
    soon: "即将推出",
    items: [
      {
        id: "ads",
        status: "live",
        name: "广告优化 Agent",
        body: "上传搜索词／投放报表，输出可在广告后台照做的 SOP。",
        cta: "免费开始分析",
      },
    ],
  },
  cases: {
    eyebrow: "实战案例",
    title: "从原始广告报表，到运营可直接执行的 SOP。",
    lead: "左侧是卖家常见的搜索词报表示意；右侧是 Agent 产出、可直接贴进后台的步骤。",
    beforeTitle: "Before｜广告报表示意",
    afterTitle: "After｜运营执行 SOP",
    tableHeaders: ["广告活动", "顾客搜索词", "曝光", "点击", "花费", "销售额", "ACOS"],
    tableRows: [
      ["Brand-SP-Exact", "wireless earbuds", "12,000", "340", "$85.5", "$420", "20%"],
      ["Category-SP-Broad", "cheap headphones", "15,000", "400", "$95.0", "$40", "237%"],
      ["Competitor-SP", "sony wf-1000", "5,000", "120", "$48.0", "$0", "—"],
      ["Research-SP", "best earbuds 2024", "3,000", "90", "$35.0", "$0", "—"],
      ["Auto-SP", "noise cancelling buds", "9,000", "180", "$55.0", "$210", "26%"],
    ],
    sopTitle: "今日必做（可直接贴进投手 checklist）",
    sopSteps: [
      {
        step: "01",
        action: "暂停无效花费",
        detail: "后台暂停搜索词：sony wf-1000、best earbuds 2024（有花费、零订单）。",
      },
      {
        step: "02",
        action: "下调出价",
        detail: "Category-SP-Broad 整组出价下调 30%；单次点击成本高于账户均值 1.5 倍的词再降 15%。",
      },
      {
        step: "03",
        action: "收割到精确匹配",
        detail: "将 wireless earbuds、noise cancelling buds 拉进 Exact 广告组，起始出价 = 当前 CPC × 1.1。",
      },
      {
        step: "04",
        action: "加否定关键词",
        detail: "否定 Exact：cheap、sony；否定 Phrase：best 2024。避免研究型流量再烧预算。",
      },
      {
        step: "05",
        action: "预算重分配",
        detail: "从 Broad／竞品活动抽取 25% 日预算到 Brand Exact 与新 Exact 收割组。",
      },
    ],
    testimonials: [
      {
        quote: "以前一份报表要盯两小时，现在十分钟就有暂停清单和否词，当周 ACOS 就往下走。",
        name: "Lisa",
        role: "3C 跨境卖家｜美国站",
      },
      {
        quote: "终于不是「建议优化」。出价降多少、搬哪些词，投手可以直接进广告后台执行。",
        name: "Ken",
        role: "家居品牌广告经理｜欧洲站",
      },
      {
        quote: "当成每周复盘助手，新人也能按 SOP 操作，不用事事等资深投手。",
        name: "Mia",
        role: "代理商投手｜亚太",
      },
    ],
  },
  pricing: {
    eyebrow: "套餐价格",
    title: "简体页面以人民币（CNY）结账。",
    lead: "价格对齐 Paddle 结账显示。简体页面以人民币标示；开通支付宝后，中国地址 + CNY 商品才会出现支付宝选项。最终金额以 Paddle 付款页为准。",
    currencyNote: "显示币别：CNY · 由 Paddle 收款",
    popular: "最受欢迎",
    plans: [
      {
        id: "trial",
        name: "免费体验",
        price: "¥0",
        unit: "CNY",
        quota: "2 次报表分析",
        features: ["完整四大区块输出", "支持 Excel / CSV", "立刻进入 Agent 分析"],
        cta: "免费开始使用",
      },
      {
        id: "starter",
        name: "入门订阅",
        price: "¥210",
        unit: "CNY／月",
        quota: "10 次报表分析",
        features: ["付款后立刻开通 10 次", "适合个人卖家每周复盘", "多语输出"],
        cta: "开始订阅",
        featured: true,
      },
      {
        id: "pro",
        name: "专业订阅",
        price: "¥350",
        unit: "CNY／月",
        quota: "20 次报表分析",
        features: ["付款后立刻开通 20 次", "适合团队协作节奏", "优先获得功能更新"],
        cta: "升级专业版",
      },
    ],
  },
  faq: {
    eyebrow: "常见问题",
    title: "收费与产品差异。",
    items: [
      {
        q: "怎么收费？",
        a: "通过 Paddle（Merchant of Record）收款。简体页以人民币（CNY）标示，对应约 USD 29／49 的方案。支持 Visa／Mastercard；支付宝需 Paddle 审核通过，且结账国家选中国、商品为 CNY。微信支付不支持月费订阅。最终金额以 Paddle 付款页为准。",
      },
      {
        q: "这跟直接把报表贴给 ChatGPT 有什么不同？",
        a: "差在分析来源和输出逻辑。Agent 来自团队十五年服务 Amazon 卖家广告生态的一线操盘经验，给的是可直接执行的 SOP，不是通用模型的笼统建议。",
      },
      {
        q: "免费试用之后怎么升级？",
        a: "在套餐价格选择入门或专业订阅，付款完成后即开通对应次数，再回到 Agent 上传报表即可。",
      },
    ],
  },
  contact: {
    eyebrow: "联系与顾问",
    title: "企业方案与顾问咨询。",
    lead: "来信告诉我们站点、品类和每月广告花费，我们会回复适合你的合作方式。",
    emailLabel: "联系邮箱",
    email: "universelab01@gmail.com",
    advisory: "企业／代理商可咨询定制次数与私有化部署。",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "隐私政策",
    terms: "使用条款",
    disclaimer: "独立产品，与 Amazon.com, Inc. 无关。非官方合作或认证。",
  },
  privacyPage: {
    title: "隐私政策",
    updated: "最后更新：2026-08-09",
    body: [
      "Universe Lab（以下简称「我们」）重视您的隐私。本政策说明我们如何收集、使用和保护您在使用本网站与 AI 分析服务时提供的信息。",
      "我们可能处理的数据包括：联系信息、订阅状态、网络 IP（用于免费额度防滥用），以及您主动上传的报表。报表仅用于产出分析结果与维持服务运转。",
      "付款由 Paddle（Merchant of Record）或信用卡收单方处理；我们不存储完整卡号。MoR 可能按其隐私政策与当地法规处理税务与账单数据。",
      "Universe Lab 目前由独立运营者提供服务；之后若设立工作室或公司，本政策中的运营主体名称会更新并公告。",
      "如需查询、更正或删除个人数据，请联系 universelab01@gmail.com。",
    ],
  },
  termsPage: {
    title: "使用条款",
    updated: "最后更新：2026-08-09",
    body: [
      "使用 Universe Lab 即表示您同意本条款。本服务是独立开发的软件工具，协助卖家解读自行上传的广告或其他运营报表。",
      "品牌与归属：Universe Lab 与 Amazon.com, Inc. 及其关联公司无关，不是官方产品、合作伙伴或认证方案。网站所称方法论，是指团队在亚马逊广告生态一线实务中自行整理的经验，不含任何保密协议禁止披露的雇主内部信息。",
      "服务范围：目前提供广告优化 Agent；选品、市场分析等 Agent 将陆续上线。免费额度按 IP 限制。付费套餐以各语系标示币别与 Paddle 结账页金额为准。",
      "付款与税务：全球用户（含台湾、中国大陆及其他地区）可通过 Paddle（Merchant of Record）支付。结账币别依地区与语系显示（例如台湾 TWD、大陆 CNY、全球 USD）。MoR 为法定卖方，并代为处理部分地区的销售税／VAT。Visa／Mastercard 为默认；支付宝需 Paddle 审核且商品需以 CNY 定价。微信支付不适用于月费订阅。如需发票请先来信；在设立台湾工作室或公司前，可能仅能提供 MoR 收据。",
      "中国大陆访问：微信公众号可外链本站。我们不保证所有大陆家用网络都能连到国际 CDN／API；也不提供 ICP 备案域名，除非未来设立境内主体。",
      "免责：分析结果仅供决策参考，不构成投资、税务或平台合规保证。后台操作请自行核对。",
      "联系：universelab01@gmail.com",
    ],
  },
  analyze: {
    title: "广告优化 Agent",
    subtitle: "上传 Amazon 广告报表（Excel / CSV），获取可执行的 SOP。",
    uploadLabel: "报表文件",
    goalLabel: "优化目标（选填）",
    goalPlaceholder: "例：把 ACOS 压到 25% 以下，并找出可放量搜索词",
    submit: "开始分析",
    analyzing: "分析中，请稍候…",
    remaining: "剩余分析次数",
    noQuota: "分析次数已用完，请升级套餐后再继续。",
    buyMore: "查看套餐",
    backHome: "返回官网",
    resultTitle: "分析结果",
    needBackend: "请先启动分析 API（默认 http://127.0.0.1:8000），并确认已配置 OPENAI_API_KEY。",
    errorPrefix: "分析失败",
    dropHint: "支持 .xlsx / .xls / .csv",
    ipQuotaHint: "免费额度按网络 IP 计算，同一 IP 最多 2 次（清除浏览器无法重置）。",
  },
  checkout: {
    title: "确认套餐并付款",
    subtitle: "以人民币（CNY）显示，经 Paddle 结账。付款完成后开通分析次数，并进入 Agent。",
    payNow: "前往 Paddle 付款",
    demoPay: "模拟付款成功（开发／演示用）",
    processing: "处理中…",
    includes: "本套餐包含",
    back: "返回套餐",
    successRedirect: "付款成功，正在进入 Agent…",
    unknownPlan: "找不到此套餐，请回到价格页重新选择。",
    payHint:
      "由 Paddle 作为 Merchant of Record 收款。本页以 CNY 标示；支持 Visa／Mastercard。支付宝需审核通过后才会出现。微信支付不支持月费订阅。最终金额以 Paddle 付款页为准。",
    wechatHint: "检测到微信内置浏览器。请点右上角菜单「在浏览器打开」再付款，成功率更高。",
  },
  wechatBanner: {
    title: "当前在微信内打开",
    body: "可以先浏览试用。若要付款，请改用系统浏览器打开本页（微信内刷国际卡经常失败）。",
  },
};

const en: Dictionary = {
  meta: {
    title: "Universe Lab | AI Amazon Ads Optimization Agent",
    description:
      "An AI Agent trained on the team’s Amazon ads operating playbooks. Spot wasted ACOS and get console-ready SOPs. Independent product—not affiliated with Amazon.",
  },
  nav: {
    pain: "Pain points",
    about: "Why us",
    agents: "Agents",
    cases: "Case study",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    cta: "Start free analysis",
  },
  hero: {
    brand: "Universe Lab",
    headline: "See wasted ACOS instantly. Get console-ready SOPs.",
    sub: "Not a generic chatbot. An ads optimization Agent trained on years of frontline Amazon ads work—built for sellers in Taiwan, mainland China, and worldwide.",
    primaryCta: "Try 2 free analyses",
    secondaryCta: "View pricing",
    demoLabel: "Product demo",
    demoCaption: "Upload a report → get operator instructions",
  },
  pain: {
    eyebrow: "Sound familiar?",
    title: "Ad spend keeps burning. The report still doesn’t tell you what to do next.",
    items: [
      {
        title: "ACOS won’t come down",
        body: "Broad and Auto eat the budget while Exact winners starve.",
      },
      {
        title: "Too few people, not enough experience",
        body: "Dozens of search-term reports a day—optimization by gut feel and overtime.",
      },
      {
        title: "Generic AI only talks in generalities",
        body: "“Improve the creative.” “Watch the budget.” No targets. No numbers. Nothing you can run in console.",
      },
      {
        title: "Too slow for peak",
        body: "Peak windows move by the hour. If you wait on a human review cycle, the traffic is gone.",
      },
    ],
  },
  about: {
    eyebrow: "Why Universe Lab",
    title: "An AI Agent trained on 15 years of Amazon Ads operating practice.",
    lead: "Universe Lab’s decision engine comes from years inside the Amazon ads ecosystem—working with brands and sellers across APAC, the US, and Europe. We encode official training logic, account-review frameworks, and senior operator judgment into a repeatable system: not a model that chats, but an operating brain that issues orders.",
    stats: [
      { value: "15+ yrs", label: "Amazon Ads operating experience" },
      { value: "$1B+", label: "Cumulative GMV managed" },
      { value: "$200M+", label: "Ads revenue managed" },
      { value: "APAC → Global", label: "APAC to US & EU coverage" },
    ],
    points: [
      {
        title: "Official methodology × live account signals",
        body: "We read your export through Amazon ads structure—find wasted spend and scalable builds.",
      },
      {
        title: "Language your team can run in console",
        body: "Named keywords, bid cuts, pause lists, negatives—ready for Ads console.",
      },
      {
        title: "Output built for paid decisions",
        body: "Core diagnosis, attribution, strategy, and an immediate SOP—in one pass.",
      },
    ],
  },
  agents: {
    eyebrow: "Agent",
    title: "Ads Optimization Agent",
    lead: "Upload an Amazon ads report and get SOPs you can run in console.",
    live: "Live",
    soon: "Coming soon",
    items: [
      {
        id: "ads",
        status: "live",
        name: "Ads Optimization Agent",
        body: "Upload search-term or targeting reports and get SOPs you can execute in Ads console.",
        cta: "Start free analysis",
      },
    ],
  },
  cases: {
    eyebrow: "Case study",
    title: "From a raw ads report to an SOP your team can run.",
    lead: "Left: a typical search-term report. Right: steps your operator can paste into today’s checklist.",
    beforeTitle: "Before | Sample ads report",
    afterTitle: "After | Operator SOP",
    tableHeaders: ["Campaign", "Customer search term", "Impr.", "Clicks", "Spend", "Sales", "ACOS"],
    tableRows: [
      ["Brand-SP-Exact", "wireless earbuds", "12,000", "340", "$85.5", "$420", "20%"],
      ["Category-SP-Broad", "cheap headphones", "15,000", "400", "$95.0", "$40", "237%"],
      ["Competitor-SP", "sony wf-1000", "5,000", "120", "$48.0", "$0", "—"],
      ["Research-SP", "best earbuds 2024", "3,000", "90", "$35.0", "$0", "—"],
      ["Auto-SP", "noise cancelling buds", "9,000", "180", "$55.0", "$210", "26%"],
    ],
    sopTitle: "Do this today (operator checklist)",
    sopSteps: [
      {
        step: "01",
        action: "Pause wasted spend",
        detail: "Pause search terms: sony wf-1000, best earbuds 2024 (spend with zero orders).",
      },
      {
        step: "02",
        action: "Cut bids",
        detail: "Cut Category-SP-Broad bids −30%; terms with CPC > 1.5× account avg cut another −15%.",
      },
      {
        step: "03",
        action: "Harvest to Exact",
        detail: "Move wireless earbuds and noise cancelling buds into Exact; start bid = current CPC × 1.1.",
      },
      {
        step: "04",
        action: "Add negatives",
        detail: "Negative Exact: cheap, sony; Negative Phrase: best 2024. Block research traffic.",
      },
      {
        step: "05",
        action: "Reallocate budget",
        detail: "Shift 25% daily budget from Broad/competitor campaigns into Brand Exact + new Exact harvest.",
      },
    ],
    testimonials: [
      {
        quote: "A report used to take two hours. Now I get pause lists and negatives in minutes—and ACOS moved the same week.",
        name: "Lisa",
        role: "3C seller | US",
      },
      {
        quote: "Finally not “please optimize.” Bid cuts and term moves my team can run in console the same day.",
        name: "Ken",
        role: "Home brand ads lead | EU",
      },
      {
        quote: "Our weekly review assistant—juniors follow the SOP without waiting on seniors.",
        name: "Mia",
        role: "Agency trader | APAC",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Global customers check out in USD.",
    lead: "Prices match what Paddle shows for the English experience. Traditional Chinese uses TWD; Simplified Chinese uses CNY. The amount on the Paddle checkout page is final.",
    currencyNote: "Display currency: USD · Collected by Paddle",
    popular: "Most popular",
    plans: [
      {
        id: "trial",
        name: "Free trial",
        price: "$0",
        unit: "USD",
        quota: "2 report analyses",
        features: ["Full four-block output", "Excel / CSV upload", "Jump straight into the Agent"],
        cta: "Start free",
      },
      {
        id: "starter",
        name: "Starter",
        price: "$29",
        unit: "USD / mo",
        quota: "10 report analyses",
        features: ["10 runs unlock after payment", "Built for weekly seller reviews", "Multilingual output"],
        cta: "Subscribe",
        featured: true,
      },
      {
        id: "pro",
        name: "Pro",
        price: "$49",
        unit: "USD / mo",
        quota: "20 report analyses",
        features: ["20 runs unlock after payment", "Built for team workflows", "Earlier feature updates"],
        cta: "Upgrade to Pro",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Pricing and what makes us different.",
    items: [
      {
        q: "How do you charge?",
        a: "Through Paddle (Merchant of Record). English shows USD ($29 / $49). Traditional Chinese shows TWD; Simplified Chinese shows CNY. Cards (Visa / Mastercard) and some Apple Pay are available. Alipay needs Paddle approval and CNY pricing with a China billing address. WeChat Pay does not support monthly subscriptions. The Paddle checkout amount is final.",
      },
      {
        q: "How is this different from pasting the report into ChatGPT?",
        a: "The difference is the source of the analysis and the output logic. The Agent is built from the team’s 15 years on the Amazon seller ads front line, and it delivers executable SOPs—not generic model advice.",
      },
      {
        q: "How do I upgrade after the free trial?",
        a: "Choose Starter or Pro on the pricing page. After payment, your analysis quota unlocks and you can return to the Agent.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact & advisory",
    title: "Enterprise plans and advisory.",
    lead: "Email your marketplace, category, and monthly ads spend. We’ll suggest the right way to start.",
    emailLabel: "Email",
    email: "universelab01@gmail.com",
    advisory: "Enterprises and agencies: ask about custom quotas and private deployment.",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
    disclaimer: "Independent product. Not affiliated with Amazon.com, Inc.",
  },
  privacyPage: {
    title: "Privacy Policy",
    updated: "Last updated: 2026-08-09",
    body: [
      "Universe Lab (“we”) respects your privacy. This policy explains how we collect, use, and protect information when you use our website and AI analysis services.",
      "We may process contact details, subscription status, network IP (to limit free-trial abuse), and report files you upload. Report data is used to deliver your analysis and run the service.",
      "Payments are processed by Paddle as Merchant of Record / card processors. We do not store full card numbers. The MoR may process tax and billing data under its own policy and local law.",
      "Universe Lab is currently run by an independent operator. If a studio or company is formed later, we will update and announce the legal entity name in this policy.",
      "To access, correct, or delete personal data, contact universelab01@gmail.com.",
    ],
  },
  termsPage: {
    title: "Terms of Use",
    updated: "Last updated: 2026-08-09",
    body: [
      "By using Universe Lab, you agree to these terms. The service is independently developed software that helps sellers interpret ads or operations reports they upload themselves.",
      "Brand: Universe Lab is not affiliated with Amazon.com, Inc. or its affiliates, and is not an official product, partner, or certification. “Playbooks” means experience the team compiled from work in the Amazon ads ecosystem, excluding any confidential employer information.",
      "Scope: The Ads Optimization Agent is live; sourcing and market-analysis Agents will follow. Free quota is limited by IP. Paid plans follow the currency shown for each locale and the amount on the Paddle checkout page.",
      "Payments and tax: Customers worldwide (including Taiwan, mainland China, and elsewhere) can pay via Paddle as Merchant of Record. Display currency follows locale (TWD for Traditional Chinese, CNY for Simplified Chinese, USD for English). The MoR is the seller of record for applicable sales tax / VAT. Visa / Mastercard are available by default; Alipay requires Paddle approval and CNY-priced products. WeChat Pay does not support monthly subscriptions. For invoices, email us; before a Taiwan studio or company is formed, we may only provide MoR receipts.",
      "Mainland China access: A WeChat official account may link here. We do not guarantee that every mainland home network can reach international CDN/API, and we do not offer an ICP-filed domain unless a China entity is later established.",
      "Disclaimer: Analysis is decision support only—not investment, tax, or platform-compliance advice. Verify console actions yourself.",
      "Contact: universelab01@gmail.com",
    ],
  },
  analyze: {
    title: "Ads Optimization Agent",
    subtitle: "Upload an Amazon ads report (Excel / CSV) and get an executable SOP.",
    uploadLabel: "Report file",
    goalLabel: "Goal (optional)",
    goalPlaceholder: "e.g. Bring ACOS under 25% and find scalable search terms",
    submit: "Run analysis",
    analyzing: "Analyzing…",
    remaining: "Analyses left",
    noQuota: "No analyses left. Upgrade to continue.",
    buyMore: "View pricing",
    backHome: "Back to site",
    resultTitle: "Result",
    needBackend: "Start the analysis API (default http://127.0.0.1:8000) and set OPENAI_API_KEY.",
    errorPrefix: "Analysis failed",
    dropHint: "Accepts .xlsx / .xls / .csv",
    ipQuotaHint: "Free quota is 2 analyses per IP. Clearing your browser will not reset it.",
  },
  checkout: {
    title: "Confirm and pay",
    subtitle: "Shown in USD and billed through Paddle. After payment, your quota unlocks and you enter the Agent.",
    payNow: "Continue to Paddle",
    demoPay: "Simulate successful payment (dev / demo)",
    processing: "Processing…",
    includes: "This plan includes",
    back: "Back to pricing",
    successRedirect: "Payment successful. Opening the Agent…",
    unknownPlan: "We couldn’t find that plan. Please choose again on the pricing page.",
    payHint:
      "Paddle acts as Merchant of Record. This page shows USD. Cards (Visa / Mastercard) and some Apple Pay are supported. The amount on the Paddle checkout page is final.",
    wechatHint:
      "You’re in WeChat’s in-app browser. Tap “Open in browser” in the top-right menu before paying—success rates are much higher.",
  },
  wechatBanner: {
    title: "Opened in WeChat",
    body: "You can browse and try the product here. To pay, open this page in Safari or Chrome—international card checkout often fails inside WeChat.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = {
  "zh-TW": zhTW,
  "zh-CN": zhCN,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries["zh-TW"];
}
