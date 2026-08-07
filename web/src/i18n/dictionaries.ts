import type { Dictionary, Locale } from "./types";

const zhTW: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亞馬遜廣告優化 Agent",
    description:
      "由超過 15 年 Amazon 官方實戰經驗訓練的 AI Agent，幫跨境賣家一眼看穿無效 ACOS，直接輸出可上後台執行的 SOP。",
  },
  nav: {
    pain: "痛點",
    about: "為什麼是我們",
    cases: "實戰案例",
    pricing: "方案價格",
    faq: "常見問題",
    contact: "聯絡我們",
    cta: "免費開始分析",
  },
  hero: {
    brand: "Universe Lab",
    headline: "一眼看穿無效 ACOS，直接給你可執行 SOP。",
    sub: "不是通用聊天機器人。這是以超過 15 年 Amazon 官方實戰經驗訓練出來的廣告優化 Agent，專為台灣與全球跨境賣家設計。",
    primaryCta: "免費開始 2 次分析",
    secondaryCta: "看方案與價格",
    demoLabel: "產品 Demo",
    demoCaption: "上傳報表 → 產出操盤指令",
  },
  pain: {
    eyebrow: "你可能也遇到",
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
        body: "黃金檔期以小時計，等人工复盤排程，流量窗口已經過去。",
      },
    ],
  },
  about: {
    eyebrow: "為什麼是 Universe Lab",
    title: "由超過 15 年 Amazon 官方實戰經驗訓練而成的 AI Agent。",
    lead: "Universe Lab 的底層方法論，來自團隊長期服務 Amazon 廣告生態、陪伴品牌與賣家打穿亞太與歐美市場的第一線操盤經驗。我們把官方訓練邏輯、帳戶健檢框架與高階投手判斷，固化成可複製的決策引擎——不是「會聊天的模型」，而是「會下指令的操盤大腦」。",
    stats: [
      { value: "15+ yrs", label: "Amazon 官方相關實戰累積" },
      { value: "$500M+", label: "服務客戶累計營業額量級" },
      { value: "$80M+", label: "經手廣告營收操盤量級" },
      { value: "APAC → Global", label: "橫跨亞太與歐美站點經驗" },
    ],
    points: [
      {
        title: "官方方法論 × 真實帳戶訊號",
        body: "以 Amazon 廣告體系的結構化思維解讀你的報表，定位無效花費與可擴量結構。",
      },
      {
        title: "對接後台的執行語言",
        body: "點名關鍵字、出價降幅、暫停清單、否定關鍵字——運營打開後台就能照做。",
      },
      {
        title: "為付費決策而生的專業輸出",
        body: "【核心診斷】【數據歸因】【戰略思維】【即刻執行 SOP】，一次給完，減少无效會議。",
      },
    ],
  },
  cases: {
    eyebrow: "實戰案例",
    title: "從原始廣告報表，到運營可直接執行的 SOP。",
    lead: "左側模擬賣家常見的搜尋詞報表；右側是 Agent 產出、可複製到後台的操作步驟。",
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
        detail: "從 Broad/競品活動抽 25% 日預算到 Brand Exact 與新 Exact 收割組。",
      },
    ],
    testimonials: [
      {
        quote: "以前一份報表要盯兩小時，現在十分鐘就有暫停清單跟否詞，當週 ACOS 就往下走。",
        name: "Lisa",
        role: "3C 跨境賣家｜美國站",
      },
      {
        quote: "終於不是『建議優化』。出價降多少、搬哪些詞，投手可以直接進廣告主控台執行。",
        name: "Ken",
        role: "家居品牌廣告經理｜歐洲站",
      },
      {
        quote: "當每週复盤助手，新人也能照 SOP 操作，不用事事等資深投手。",
        name: "Mia",
        role: "代理商投手｜亞太",
      },
    ],
  },
  pricing: {
    eyebrow: "方案價格",
    title: "全球統一定價，全部以美金（USD）計價。",
    lead: "不分地區、不做匯率差價。你看到的美金價格，就是全球一致的結帳基準。",
    currencyNote: "Currency: USD only · Global uniform pricing",
    payNote: "付費方案支援 Stripe（全球信用卡、Apple Pay）與主流跨境聚合支付；付款完成後立即開通分析次數。",
    popular: "最受歡迎",
    plans: [
      {
        id: "trial",
        name: "免費體驗",
        price: "$0",
        unit: "USD",
        quota: "2 次報表分析",
        features: ["完整四大區塊輸出", "支援 Excel / CSV", "立刻進入 Agent 上傳分析"],
        cta: "免費開始使用",
      },
      {
        id: "starter",
        name: "入門訂閱",
        price: "$29",
        unit: "USD / 月",
        quota: "10 次報表分析",
        features: ["付款後立即開通 10 次", "適合個人賣家每週复盤", "多語輸出"],
        cta: "開始訂閱",
        featured: true,
      },
      {
        id: "pro",
        name: "專業訂閱",
        price: "$49",
        unit: "USD / 月",
        quota: "20 次報表分析",
        features: ["付款後立即開通 20 次", "適合團隊協作節奏", "優先功能更新"],
        cta: "升級專業版",
      },
    ],
  },
  faq: {
    eyebrow: "常見問題",
    title: "付款、隱私與產品差異。",
    items: [
      {
        q: "上傳的廣告報表會被拿去訓練模型嗎？",
        a: "預設用於當次分析與維持服務所需的最小處理。我們不會把你的帳戶報表對外販售；資料保留與刪除機制見隱私權條款。",
      },
      {
        q: "為什麼全球都用美金定價？",
        a: "為避免各地匯率與地區價差造成比價混亂，Universe Lab 採全球統一定價（USD），結帳與對帳更單純。",
      },
      {
        q: "支援哪些付款方式？",
        a: "透過 Stripe 支援全球主流信用卡與 Apple Pay，並規劃串接跨境聚合支付，方便台灣、中國大陸與歐美賣家完成訂閱。",
      },
      {
        q: "這跟直接把報表貼給 ChatGPT 有什麼不同？",
        a: "差異在訓練來源與輸出紀律。Universe Lab 以超過 15 年 Amazon 官方實戰經驗與操盤框架訓練／約束 Agent，強制輸出可上後台執行的 SOP（點名關鍵字、出價%、暫停、否定詞），而不是通用模型的空泛建議。",
      },
      {
        q: "免費體驗之後如何升級？",
        a: "在方案價格選擇入門或專業訂閱，完成付款後系統會開通對應分析次數，即可回到 Agent 繼續上傳報表。",
      },
    ],
  },
  contact: {
    eyebrow: "聯絡與顧問",
    title: "需要企業方案或顧問諮詢？",
    lead: "來信告訴我們你的站點、品類與每月廣告花費，我們會回覆合適的導入方式。",
    emailLabel: "聯絡信箱",
    email: "universelab01@gmail.com",
    advisory: "企業／代理商可洽客製次數與私有化部署。",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "隱私權條款",
  },
  privacyPage: {
    title: "隱私權條款",
    updated: "最後更新：2026-08-02",
    body: [
      "Universe Lab（「我們」）重視您的隱私。本條款說明我們如何蒐集、使用與保護您在使用本網站與 AI 廣告分析服務時提供的資訊。",
      "我們可能處理的資料包含：聯絡資訊、訂閱狀態，以及您主動上傳的廣告報表。報表資料僅用於提供分析結果與維持服務運作。",
      "支付由 Stripe 等金流服務商處理，我們不儲存完整信用卡號碼。",
      "如需查詢、更正或刪除個人資料，請聯絡 universelab01@gmail.com。",
    ],
  },
  analyze: {
    title: "廣告優化 Agent",
    subtitle: "上傳 Amazon 廣告報表（Excel / CSV），取得可執行 SOP。",
    uploadLabel: "報表檔案",
    goalLabel: "優化目標（選填）",
    goalPlaceholder: "例：把 ACOS 壓到 25% 以下，並找出可擴量搜尋詞",
    submit: "開始分析",
    analyzing: "分析中，請稍候…",
    remaining: "剩餘分析次數",
    noQuota: "次數已用完，請升級方案後繼續使用。",
    buyMore: "查看方案",
    backHome: "返回官網",
    resultTitle: "分析結果",
    needBackend: "請先啟動分析 API（預設 http://127.0.0.1:8000），並確認已設定 OPENAI_API_KEY。",
    errorPrefix: "分析失敗",
    dropHint: "支援 .xlsx / .xls / .csv",
    ipQuotaHint: "免費額度依網路 IP 計算，同一 IP 最多 2 次（清除瀏覽器無法重置）。",
  },
  checkout: {
    title: "確認訂閱並付款",
    subtitle: "付款完成後，將立即開通分析次數並進入 Agent。",
    payWithStripe: "使用 Stripe 付款",
    demoPay: "模擬付款成功（開發／示範）",
    processing: "處理中…",
    includes: "本方案包含",
    back: "返回方案",
    successRedirect: "付款成功，正在進入 Agent…",
    unknownPlan: "找不到此方案，請回到價格頁重新選擇。",
  },
};

const zhCN: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亚马逊广告优化 Agent",
    description:
      "由超过 15 年 Amazon 官方实战经验训练的 AI Agent，帮跨境卖家一眼看穿无效 ACOS，直接输出可上后台执行的 SOP。",
  },
  nav: {
    pain: "痛点",
    about: "为何选择我们",
    cases: "实战案例",
    pricing: "套餐价格",
    faq: "常见问题",
    contact: "联系我们",
    cta: "免费开始分析",
  },
  hero: {
    brand: "Universe Lab",
    headline: "一眼看穿无效 ACOS，直接给你可执行 SOP。",
    sub: "不是通用聊天机器人。这是以超过 15 年 Amazon 官方实战经验训练出来的广告优化 Agent，专为跨境卖家打造。",
    primaryCta: "免费开始 2 次分析",
    secondaryCta: "查看套餐价格",
    demoLabel: "产品 Demo",
    demoCaption: "上传报表 → 产出操盘指令",
  },
  pain: {
    eyebrow: "你可能也遇到",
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
        body: "「请优化文案」「注意预算」——没有对象、没有数字，后台根本无法照做。",
      },
      {
        title: "大促决策太慢",
        body: "黄金档期以小时计，等人工复盘排期，流量窗口已经过去。",
      },
    ],
  },
  about: {
    eyebrow: "为何是 Universe Lab",
    title: "由超过 15 年 Amazon 官方实战经验训练而成的 AI Agent。",
    lead: "Universe Lab 的底层方法论，来自团队长期服务 Amazon 广告生态、陪伴品牌与卖家打穿亚太与欧美市场的一线操盘经验。我们把官方训练逻辑、账户体检框架与高阶投手判断，固化成可复制的决策引擎——不是「会聊天的模型」，而是「会下指令的操盘大脑」。",
    stats: [
      { value: "15+ yrs", label: "Amazon 官方相关实战积累" },
      { value: "$500M+", label: "服务客户累计营业额量级" },
      { value: "$80M+", label: "经手广告营收操盘量级" },
      { value: "APAC → Global", label: "横跨亚太与欧美站点经验" },
    ],
    points: [
      {
        title: "官方方法论 × 真实账户信号",
        body: "以 Amazon 广告体系的结构化思维解读你的报表，定位无效花费与可放量结构。",
      },
      {
        title: "对接后台的执行语言",
        body: "点名关键词、出价降幅、暂停清单、否定关键词——运营打开后台就能照做。",
      },
      {
        title: "为付费决策而生的专业输出",
        body: "【核心诊断】【数据归因】【战略思维】【即刻执行 SOP】，一次给完，减少无效会议。",
      },
    ],
  },
  cases: {
    eyebrow: "实战案例",
    title: "从原始广告报表，到运营可直接执行的 SOP。",
    lead: "左侧模拟卖家常见的搜索词报表；右侧是 Agent 产出、可复制到后台的操作步骤。",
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
        detail: "从 Broad/竞品活动抽取 25% 日预算到 Brand Exact 与新 Exact 收割组。",
      },
    ],
    testimonials: [
      {
        quote: "以前一份报表要盯两小时，现在十分钟就有暂停清单和否词，当周 ACOS 就往下走。",
        name: "Lisa",
        role: "3C 跨境卖家｜美国站",
      },
      {
        quote: "终于不是「建议优化」。出价降多少、搬哪些词，投手可以直接进广告控制台执行。",
        name: "Ken",
        role: "家居品牌广告经理｜欧洲站",
      },
      {
        quote: "当作每周复盘助手，新人也能按 SOP 操作，不用事事等资深投手。",
        name: "Mia",
        role: "代理商投手｜亚太",
      },
    ],
  },
  pricing: {
    eyebrow: "套餐价格",
    title: "全球统一定价，全部以美元（USD）计价。",
    lead: "不分地区、不做汇率差价。你看到的美元价格，就是全球一致的结算基准。",
    currencyNote: "Currency: USD only · Global uniform pricing",
    payNote: "付费套餐支持 Stripe（全球信用卡、Apple Pay）与主流跨境聚合支付；付款完成后立即开通分析次数。",
    popular: "最受欢迎",
    plans: [
      {
        id: "trial",
        name: "免费体验",
        price: "$0",
        unit: "USD",
        quota: "2 次报表分析",
        features: ["完整四大区块输出", "支持 Excel / CSV", "立刻进入 Agent 上传分析"],
        cta: "免费开始使用",
      },
      {
        id: "starter",
        name: "入门订阅",
        price: "$29",
        unit: "USD / 月",
        quota: "10 次报表分析",
        features: ["付款后立即开通 10 次", "适合个人卖家每周复盘", "多语输出"],
        cta: "开始订阅",
        featured: true,
      },
      {
        id: "pro",
        name: "专业订阅",
        price: "$49",
        unit: "USD / 月",
        quota: "20 次报表分析",
        features: ["付款后立即开通 20 次", "适合团队协作节奏", "优先功能更新"],
        cta: "升级专业版",
      },
    ],
  },
  faq: {
    eyebrow: "常见问题",
    title: "付款、隐私与产品差异。",
    items: [
      {
        q: "上传的广告报表会被拿去训练模型吗？",
        a: "默认用于当次分析与维持服务所需的最小处理。我们不会把你的账户报表对外贩售；数据保留与删除机制见隐私权条款。",
      },
      {
        q: "为什么全球都用美元定价？",
        a: "为避免各地汇率与地区价差造成比价混乱，Universe Lab 采用全球统一定价（USD），结账与对账更简单。",
      },
      {
        q: "支持哪些付款方式？",
        a: "通过 Stripe 支持全球主流信用卡与 Apple Pay，并规划对接跨境聚合支付，方便台湾、中国大陆与欧美卖家完成订阅。",
      },
      {
        q: "这跟直接把报表贴给 ChatGPT 有什么不同？",
        a: "差异在训练来源与输出纪律。Universe Lab 以超过 15 年 Amazon 官方实战经验与操盘框架训练／约束 Agent，强制输出可上后台执行的 SOP（点名关键词、出价%、暂停、否定词），而不是通用模型的空泛建议。",
      },
      {
        q: "免费体验之后如何升级？",
        a: "在套餐价格选择入门或专业订阅，完成付款后系统会开通对应分析次数，即可回到 Agent 继续上传报表。",
      },
    ],
  },
  contact: {
    eyebrow: "联系与顾问",
    title: "需要企业方案或顾问咨询？",
    lead: "来信告诉我们你的站点、品类与每月广告花费，我们会回复合适的导入方式。",
    emailLabel: "联系邮箱",
    email: "universelab01@gmail.com",
    advisory: "企业／代理商可洽定制次数与私有化部署。",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "隐私权条款",
  },
  privacyPage: {
    title: "隐私权条款",
    updated: "最后更新：2026-08-02",
    body: [
      "Universe Lab（「我们」）重视您的隐私。本条款说明我们如何收集、使用与保护您在使用本网站与 AI 广告分析服务时提供的信息。",
      "我们可能处理的数据包含：联系信息、订阅状态，以及您主动上传的广告报表。报表数据仅用于提供分析结果与维持服务运作。",
      "支付由 Stripe 等支付服务商处理，我们不存储完整信用卡号码。",
      "如需查询、更正或删除个人数据，请联系 universelab01@gmail.com。",
    ],
  },
  analyze: {
    title: "广告优化 Agent",
    subtitle: "上传 Amazon 广告报表（Excel / CSV），获取可执行 SOP。",
    uploadLabel: "报表文件",
    goalLabel: "优化目标（选填）",
    goalPlaceholder: "例：把 ACOS 压到 25% 以下，并找出可放量搜索词",
    submit: "开始分析",
    analyzing: "分析中，请稍候…",
    remaining: "剩余分析次数",
    noQuota: "次数已用完，请升级套餐后继续使用。",
    buyMore: "查看套餐",
    backHome: "返回官网",
    resultTitle: "分析结果",
    needBackend: "请先启动分析 API（默认 http://127.0.0.1:8000），并确认已配置 OPENAI_API_KEY。",
    errorPrefix: "分析失败",
    dropHint: "支持 .xlsx / .xls / .csv",
    ipQuotaHint: "免费额度按网络 IP 计算，同一 IP 最多 2 次（清除浏览器无法重置）。",
  },
  checkout: {
    title: "确认订阅并付款",
    subtitle: "付款完成后，将立即开通分析次数并进入 Agent。",
    payWithStripe: "使用 Stripe 付款",
    demoPay: "模拟付款成功（开发／演示）",
    processing: "处理中…",
    includes: "本套餐包含",
    back: "返回套餐",
    successRedirect: "付款成功，正在进入 Agent…",
    unknownPlan: "找不到此套餐，请回到价格页重新选择。",
  },
};

const en: Dictionary = {
  meta: {
    title: "Universe Lab | AI Amazon Ads Optimization Agent",
    description:
      "An AI Agent trained on 15+ years of Amazon official operating practice—spot wasted ACOS and get console-ready SOPs.",
  },
  nav: {
    pain: "Pain points",
    about: "Why us",
    cases: "Case study",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    cta: "Start free analysis",
  },
  hero: {
    brand: "Universe Lab",
    headline: "See wasted ACOS instantly. Get console-ready SOPs.",
    sub: "Not a generic chatbot. An ads optimization Agent trained on 15+ years of Amazon official operating practice—built for cross-border sellers worldwide.",
    primaryCta: "Start 2 free analyses",
    secondaryCta: "View pricing",
    demoLabel: "Product demo",
    demoCaption: "Upload report → operator commands",
  },
  pain: {
    eyebrow: "Sound familiar?",
    title: "Spend keeps burning. Reports stay opaque.",
    items: [
      {
        title: "ACOS won’t come down",
        body: "Broad / Auto drains budget while Exact winners starve.",
      },
      {
        title: "Too few people, too little craft",
        body: "Dozens of search-term exports a day—optimization by gut feel and overtime.",
      },
      {
        title: "Generic AI talks in platitudes",
        body: "“Improve creative.” “Watch budget.” No targets. No numbers. Not executable.",
      },
      {
        title: "Too slow for peak windows",
        body: "Peak moves by the hour. Waiting on human review loses the window.",
      },
    ],
  },
  about: {
    eyebrow: "Why Universe Lab",
    title: "An AI Agent trained on 15+ years of Amazon official operating practice.",
    lead: "Universe Lab’s decision engine is built from long-form work inside the Amazon ads ecosystem—supporting brands and sellers across APAC and Western marketplaces. We encode official training logic, account-review frameworks, and senior trader judgment into a repeatable system: not a model that chats, but an operating brain that issues orders.",
    stats: [
      { value: "15+ yrs", label: "Amazon official operating depth" },
      { value: "$500M+", label: "Client GMV scale supported" },
      { value: "$80M+", label: "Ads revenue operated" },
      { value: "APAC → Global", label: "Marketplace coverage" },
    ],
    points: [
      {
        title: "Official methodology × live account signals",
        body: "Read your export through Amazon ads structure—locate waste and scalable builds.",
      },
      {
        title: "Language operators can execute",
        body: "Named keywords, bid cuts, pause lists, negatives—ready for Ads console.",
      },
      {
        title: "Output built for paid decisions",
        body: "Core diagnosis, attribution, strategy, and immediate SOP—in one pass.",
      },
    ],
  },
  cases: {
    eyebrow: "Case study",
    title: "From raw ads export to an operator-ready SOP.",
    lead: "Left: a realistic search-term report mock. Right: steps your trader can paste into today’s checklist.",
    beforeTitle: "Before | Report mock",
    afterTitle: "After | Operator SOP",
    tableHeaders: ["Campaign", "Customer search term", "Impr.", "Clicks", "Spend", "Sales", "ACOS"],
    tableRows: [
      ["Brand-SP-Exact", "wireless earbuds", "12,000", "340", "$85.5", "$420", "20%"],
      ["Category-SP-Broad", "cheap headphones", "15,000", "400", "$95.0", "$40", "237%"],
      ["Competitor-SP", "sony wf-1000", "5,000", "120", "$48.0", "$0", "—"],
      ["Research-SP", "best earbuds 2024", "3,000", "90", "$35.0", "$0", "—"],
      ["Auto-SP", "noise cancelling buds", "9,000", "180", "$55.0", "$210", "26%"],
    ],
    sopTitle: "Do this today (trader checklist)",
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
        detail: "Move wireless earbuds & noise cancelling buds into Exact; start bid = current CPC × 1.1.",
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
        quote: "A report used to take two hours. Now I get pause lists and negatives in minutes—ACOS moved the same week.",
        name: "Lisa",
        role: "3C seller | US",
      },
      {
        quote: "Finally not fluff. Bid cuts and term moves my traders execute in console the same day.",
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
    title: "One global price list. USD only.",
    lead: "No regional FX games. The USD price you see is the global checkout baseline.",
    currencyNote: "Currency: USD only · Global uniform pricing",
    payNote: "Paid plans via Stripe (global cards, Apple Pay) and major cross-border aggregators. Quota unlocks immediately after payment.",
    popular: "Most popular",
    plans: [
      {
        id: "trial",
        name: "Free trial",
        price: "$0",
        unit: "USD",
        quota: "2 report analyses",
        features: ["Full four-block output", "Excel / CSV upload", "Enter Agent immediately"],
        cta: "Start free",
      },
      {
        id: "starter",
        name: "Starter",
        price: "$29",
        unit: "USD / mo",
        quota: "10 report analyses",
        features: ["10 runs unlock after payment", "Weekly seller cadence", "Multilingual output"],
        cta: "Subscribe",
        featured: true,
      },
      {
        id: "pro",
        name: "Pro",
        price: "$49",
        unit: "USD / mo",
        quota: "20 report analyses",
        features: ["20 runs unlock after payment", "Team-friendly pace", "Earlier product updates"],
        cta: "Upgrade to Pro",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Payments, privacy, differentiation.",
    items: [
      {
        q: "Will my ads reports train your models?",
        a: "Data is processed to deliver your analysis and operate the service. We do not sell your account reports. Retention and deletion are covered in the Privacy Policy.",
      },
      {
        q: "Why USD globally?",
        a: "To avoid FX and regional price noise. Universe Lab uses one USD price list worldwide.",
      },
      {
        q: "Which payment methods?",
        a: "Stripe for global cards and Apple Pay, plus planned cross-border aggregators for TW, CN, and Western sellers.",
      },
      {
        q: "How is this different from pasting into ChatGPT?",
        a: "Training source and output discipline. Universe Lab is constrained by 15+ years of Amazon official operating practice and frameworks—forcing console-ready SOPs (named terms, bid %, pauses, negatives), not generic advice.",
      },
      {
        q: "How do I upgrade after the free trial?",
        a: "Pick Starter or Pro on the pricing page, complete payment, and your analysis quota unlocks for the Agent.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact & advisory",
    title: "Need enterprise or advisory?",
    lead: "Email your marketplace, category, and monthly ads spend—we'll reply with a fit path.",
    emailLabel: "Email",
    email: "universelab01@gmail.com",
    advisory: "Enterprises / agencies: ask about custom quotas and private deployment.",
  },
  footer: {
    brand: "Universe Lab",
    rights: "© 2026 Universe Lab. All rights reserved.",
    privacy: "Privacy",
  },
  privacyPage: {
    title: "Privacy Policy",
    updated: "Last updated: 2026-08-02",
    body: [
      "Universe Lab (“we”) respects your privacy. This policy explains how we collect, use, and protect information when you use our website and AI ads analysis services.",
      "Data may include contact details, subscription status, and ads report files you upload. Report data is used to deliver analysis and operate the service.",
      "Payments are processed by Stripe and similar providers; we do not store full card numbers.",
      "To access, correct, or delete personal data, contact universelab01@gmail.com.",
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
    ipQuotaHint: "Free quota is limited to 2 analyses per IP (clearing the browser will not reset it).",
  },
  checkout: {
    title: "Confirm & pay",
    subtitle: "After payment, your analysis quota unlocks and you enter the Agent.",
    payWithStripe: "Pay with Stripe",
    demoPay: "Simulate successful payment (dev / demo)",
    processing: "Processing…",
    includes: "This plan includes",
    back: "Back to pricing",
    successRedirect: "Payment successful. Opening Agent…",
    unknownPlan: "Unknown plan. Please pick again on the pricing page.",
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
