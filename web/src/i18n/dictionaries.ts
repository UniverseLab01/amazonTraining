import type { Dictionary, Locale } from "./types";

const zhTW: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亞馬遜廣告優化 Agent",
    description:
      "由團隊在亞馬遜廣告生態一線操盤累積的方法論所訓練的 AI Agent，幫跨境賣家一眼看穿無效 ACOS，直接輸出可上後台執行的 SOP。獨立產品，與 Amazon 無關。",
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
    sub: "不是通用聊天機器人。這是以團隊多年在亞馬遜廣告生態一線操盤累積的方法論所訓練的廣告優化 Agent，專為台灣、中國大陸與全球跨境賣家設計。",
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
    title: "方法論來自團隊在亞馬遜廣告生態的一線操盤累積。",
    lead: "Universe Lab 把團隊多年陪伴品牌與賣家打穿亞太與歐美市場的帳戶健檢、投放結構與高階投手判斷，整理成可複製的決策引擎——不是「會聊天的模型」，而是「會下指令的操盤大腦」。我們描述的是團隊經驗的累積，不是任何平台的官方背書。",
    stats: [
      { value: "15+ yrs", label: "亞馬遜廣告生態實戰累積" },
      { value: "$500M+", label: "服務客戶累計營業額量級" },
      { value: "$80M+", label: "經手廣告營收操盤量級" },
      { value: "APAC → Global", label: "橫跨亞太與歐美站點經驗" },
    ],
    points: [
      {
        title: "生態方法論 × 真實帳戶訊號",
        body: "以亞馬遜廣告體系的結構化思維解讀你的報表，定位無效花費與可擴量結構。",
      },
      {
        title: "對接後台的執行語言",
        body: "點名關鍵字、出價降幅、暫停清單、否定關鍵字——運營打開後台就能照做。",
      },
      {
        title: "為付費決策而生的專業輸出",
        body: "【核心診斷】【數據歸因】【戰略思維】【即刻執行 SOP】，一次給完，減少無效會議。",
      },
    ],
    independentNote:
      "Universe Lab 為獨立產品，與 Amazon.com, Inc. 及其關聯公司無關，亦非官方合作或認證。網站不披露任何前任雇主之保密資訊。",
  },
  agents: {
    eyebrow: "Agent 平台",
    title: "先上廣告 Agent，選品與市場分析接著來。",
    lead: "同一個 Universe Lab 帳戶與點數錢包。新 Agent 上線後，專業方案可優先使用，不必另開三套訂閱。",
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
      {
        id: "sourcing",
        status: "soon",
        name: "選品 Agent",
        body: "依成本、競爭與合規框架給出 Go / Watch / No-go，再接到上市廣告建議。",
        cta: "即將開放",
      },
      {
        id: "market",
        status: "soon",
        name: "市場分析 Agent",
        body: "讀 Brand Analytics、SQP 或種子詞，產出需求地圖與機會關鍵字。",
        cta: "即將開放",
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
    payNote:
      "全球統一以 USD 結帳。台灣、中國大陸與其他地區皆可使用國際信用卡／部分 Apple Pay，經 Lemon Squeezy 或 Paddle（Merchant of Record）代收款與報稅。暫不提供微信支付／支付寶（需中國境內主體）。尚未設立公司前，由 MoR 處理銷售稅，適合個人／工作室階段。",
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
        features: ["付款後立即開通 10 次", "適合個人賣家每週复盤", "多語輸出", "同一點數錢包，未來 Agent 共用"],
        cta: "開始訂閱",
        featured: true,
      },
      {
        id: "pro",
        name: "專業訂閱",
        price: "$49",
        unit: "USD / 月",
        quota: "20 次報表分析",
        features: ["付款後立即開通 20 次", "適合團隊協作節奏", "新 Agent（選品／市場）優先使用"],
        cta: "升級專業版",
      },
    ],
  },
  faq: {
    eyebrow: "常見問題",
    title: "付款、大陸訪問、品牌與合規。",
    items: [
      {
        q: "大陸賣家能用嗎？可以用微信公眾號打開嗎？",
        a: "可以。微信公眾號可外連本站 HTTPS 網址；站內有簡體中文，微信內建瀏覽器可瀏覽與試用。跨境賣家工作室通常已有出境網路。若家用寬頻打不開，請改用可訪問國際網站的網路。完成付款時，建議用系統瀏覽器打開結帳頁（MoR 金流在微信內可能受限）。目前不提供境內備案域名與微信支付。",
      },
      {
        q: "台灣、大陸、全球怎麼付費？",
        a: "全球統一 USD，經 Lemon Squeezy 或 Paddle（Merchant of Record）收國際信用卡／部分 Apple Pay。大陸賣家請用境外卡（Visa／Mastercard 等）。暫無微信支付、支付寶。稅務由 MoR 代處理，個人階段即可對全球收款。",
      },
      {
        q: "你們和 Amazon 官方是什麼關係？",
        a: "無關。Universe Lab 是獨立產品，不代表 Amazon、亦非官方合作或認證。品牌介紹說的是團隊在亞馬遜廣告生態一線操盤累積的方法論，不會披露任何雇主名稱或保密資訊。",
      },
      {
        q: "目前沒有公司，這樣公開收款合法嗎？",
        a: "公開網站本身不要求先設公司。全球向消費者收款，我們走 MoR（Lemon Squeezy／Paddle）代銷售與代報稅，避免個人直接當跨境商戶。台灣若經常性營收，建議下一步登記工作室或有限公司以便開發票與責任隔離；要做微信支付／ICP 備案才需要中國境內主體。詳見使用條款。",
      },
      {
        q: "之後會有選品或市場分析 Agent 嗎？",
        a: "會。官網已預留 Agent 平台：廣告優化已上線；選品與市場分析將接在同一套點數與帳號上，不必另開三套訂閱。",
      },
      {
        q: "上傳的廣告報表會被拿去訓練模型嗎？",
        a: "預設用於當次分析與維持服務所需的最小處理。我們不會把你的帳戶報表對外販售；資料保留與刪除機制見隱私權條款。",
      },
      {
        q: "這跟直接把報表貼給 ChatGPT 有什麼不同？",
        a: "差異在方法論來源與輸出紀律。Agent 被約束成必須輸出可上後台執行的 SOP（點名關鍵字、出價%、暫停、否定詞），而不是通用模型的空泛建議。",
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
    terms: "使用條款",
    disclaimer:
      "獨立產品，與 Amazon.com, Inc. 無關。非官方合作或認證。",
  },
  privacyPage: {
    title: "隱私權條款",
    updated: "最後更新：2026-08-09",
    body: [
      "Universe Lab（「我們」）重視您的隱私。本條款說明我們如何蒐集、使用與保護您在使用本網站與 AI 分析服務時提供的資訊。",
      "我們可能處理的資料包含：聯絡資訊、訂閱狀態、網路 IP（用於免費額度防濫用），以及您主動上傳的報表。報表資料僅用於提供分析結果與維持服務運作。",
      "付費由 Lemon Squeezy、Paddle 等 Merchant of Record 或信用卡收單方處理；我們不儲存完整信用卡號碼。MoR 可能依其隱私政策與所在地法規處理稅務與帳單資料。",
      "Universe Lab 目前由獨立營運者提供服務；設立工作室或公司後，本條款中的營運主體名稱將更新並公告。",
      "如需查詢、更正或刪除個人資料，請聯絡 universelab01@gmail.com。",
    ],
  },
  termsPage: {
    title: "使用條款",
    updated: "最後更新：2026-08-09",
    body: [
      "使用 Universe Lab 即表示您同意本條款。本服務為獨立開發的軟體工具，協助賣家解讀自行上傳的廣告或其他營運報表。",
      "品牌與歸屬：Universe Lab 與 Amazon.com, Inc. 及其關聯公司無關，不是官方產品、合作夥伴或認證方案。網站所稱方法論，指團隊在亞馬遜廣告生態一線實務中自行整理的經驗，不含任何保密協議所禁止揭露的雇主內部資訊。",
      "服務範圍：目前提供廣告優化 Agent；選品、市場分析等 Agent 將陸續上線。免費額度依 IP 限制。付費方案以結帳頁標示的 USD 價格為準。",
      "付款與稅務：全球消費者（含台灣、中國大陸及其他地區）可透過 Lemon Squeezy 或 Paddle 等 MoR 以國際卡支付。MoR 為法定賣方，代為處理部分司法管轄區的銷售稅／VAT。我們暫不提供微信支付、支付寶。開發票需求請先來信；在設立台灣工作室或公司前，可能僅能提供 MoR 收據。",
      "中國大陸訪問：微信公眾號可外連本站。我們不承諾所有大陸家用網路均可訪問國際 CDN／API；亦不提供 ICP 備案域名，除非未來設立境內主體。",
      "免責：分析結果僅供決策參考，不構成投資、稅務或平台合規保證。您須自行核對後台操作。",
      "聯絡：universelab01@gmail.com",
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
    subtitle: "全球統一 USD。付款完成後開通分析次數並進入 Agent。",
    payNow: "使用國際卡付款",
    demoPay: "模擬付款成功（開發／示範）",
    processing: "處理中…",
    includes: "本方案包含",
    back: "返回方案",
    successRedirect: "付款成功，正在進入 Agent…",
    unknownPlan: "找不到此方案，請回到價格頁重新選擇。",
    payHint:
      "由 Lemon Squeezy／Paddle 作為 Merchant of Record 收款。台灣、大陸與全球賣家皆可用 Visa／Mastercard 等國際卡；暫不支援微信支付與支付寶。",
    wechatHint: "偵測到微信內建瀏覽器。請用右上角選單「在瀏覽器打開」再付款，成功率較高。",
  },
  wechatBanner: {
    title: "微信內開啟",
    body: "可瀏覽與試用。若要付款，請用系統瀏覽器打開本頁（國際卡結帳在微信內可能失敗）。",
  },
};

const zhCN: Dictionary = {
  meta: {
    title: "Universe Lab｜AI 亚马逊广告优化 Agent",
    description:
      "由团队在亚马逊广告生态一线操盘积累的方法论所训练的 AI Agent，帮跨境卖家一眼看穿无效 ACOS，直接输出可上后台执行的 SOP。独立产品，与 Amazon 无关。",
  },
  nav: {
    pain: "痛点",
    about: "为何选择我们",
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
    sub: "不是通用聊天机器人。这是以团队多年在亚马逊广告生态一线操盘积累的方法论所训练的广告优化 Agent，专为台湾、中国大陆与全球跨境卖家打造。",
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
    title: "方法论来自团队在亚马逊广告生态的一线操盘积累。",
    lead: "Universe Lab 把团队多年陪伴品牌与卖家打穿亚太与欧美市场的账户体检、投放结构与高阶投手判断，整理成可复制的决策引擎——不是「会聊天的模型」，而是「会下指令的操盘大脑」。我们描述的是团队经验的积累，不是任何平台的官方背书。",
    stats: [
      { value: "15+ yrs", label: "亚马逊广告生态实战积累" },
      { value: "$500M+", label: "服务客户累计营业额量级" },
      { value: "$80M+", label: "经手广告营收操盘量级" },
      { value: "APAC → Global", label: "横跨亚太与欧美站点经验" },
    ],
    points: [
      {
        title: "生态方法论 × 真实账户信号",
        body: "以亚马逊广告体系的结构化思维解读你的报表，定位无效花费与可放量结构。",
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
    independentNote:
      "Universe Lab 为独立产品，与 Amazon.com, Inc. 及其关联公司无关，亦非官方合作或认证。网站不披露任何前任雇主之保密信息。",
  },
  agents: {
    eyebrow: "Agent 平台",
    title: "先上广告 Agent，选品与市场分析接着来。",
    lead: "同一个 Universe Lab 账户与点数钱包。新 Agent 上线后，专业套餐可优先使用，不必另开三套订阅。",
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
      {
        id: "sourcing",
        status: "soon",
        name: "选品 Agent",
        body: "按成本、竞争与合规框架给出 Go / Watch / No-go，再接到上市广告建议。",
        cta: "即将开放",
      },
      {
        id: "market",
        status: "soon",
        name: "市场分析 Agent",
        body: "读 Brand Analytics、SQP 或种子词，产出需求地图与机会关键词。",
        cta: "即将开放",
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
    payNote:
      "全球统一以 USD 结算。台湾、中国大陆与其他地区均可使用国际信用卡／部分 Apple Pay，经 Lemon Squeezy 或 Paddle（Merchant of Record）代收款与报税。暂不提供微信支付／支付宝（需中国境内主体）。尚未设立公司前，由 MoR 处理销售税，适合个人／工作室阶段。",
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
        features: ["付款后立即开通 10 次", "适合个人卖家每周复盘", "多语输出", "同一点数钱包，未来 Agent 共用"],
        cta: "开始订阅",
        featured: true,
      },
      {
        id: "pro",
        name: "专业订阅",
        price: "$49",
        unit: "USD / 月",
        quota: "20 次报表分析",
        features: ["付款后立即开通 20 次", "适合团队协作节奏", "新 Agent（选品／市场）优先使用"],
        cta: "升级专业版",
      },
    ],
  },
  faq: {
    eyebrow: "常见问题",
    title: "付款、大陆访问、品牌与合规。",
    items: [
      {
        q: "大陆卖家能用吗？可以用微信公众号打开吗？",
        a: "可以。微信公众号可外链本站 HTTPS 网址；站内有简体中文，微信内置浏览器可浏览与试用。跨境卖家工作室通常已有出境网络。若家用宽带打不开，请改用可访问国际网站的网络。完成付款时，建议用系统浏览器打开结账页（MoR 金流在微信内可能受限）。目前不提供境内备案域名与微信支付。",
      },
      {
        q: "台湾、大陆、全球怎么付费？",
        a: "全球统一 USD，经 Lemon Squeezy 或 Paddle（Merchant of Record）收国际信用卡／部分 Apple Pay。大陆卖家请用境外卡（Visa／Mastercard 等）。暂无微信支付、支付宝。税务由 MoR 代处理，个人阶段即可对全球收款。",
      },
      {
        q: "你们和 Amazon 官方是什么关系？",
        a: "无关。Universe Lab 是独立产品，不代表 Amazon、亦非官方合作或认证。品牌介绍说的是团队在亚马逊广告生态一线操盘积累的方法论，不会披露任何雇主名称或保密信息。",
      },
      {
        q: "目前没有公司，这样公开收款合法吗？",
        a: "公开网站本身不要求先设公司。全球向消费者收款，我们走 MoR（Lemon Squeezy／Paddle）代销售与代报税，避免个人直接当跨境商户。台湾若经常性营收，建议下一步登记工作室或有限公司以便开发票与责任隔离；要做微信支付／ICP 备案才需要中国境内主体。详见使用条款。",
      },
      {
        q: "之后会有选品或市场分析 Agent 吗？",
        a: "会。官网已预留 Agent 平台：广告优化已上线；选品与市场分析将接在同一套点数与账号上，不必另开三套订阅。",
      },
      {
        q: "上传的广告报表会被拿去训练模型吗？",
        a: "默认用于当次分析与维持服务所需的最小处理。我们不会把你的账户报表对外贩售；数据保留与删除机制见隐私权条款。",
      },
      {
        q: "这跟直接把报表贴给 ChatGPT 有什么不同？",
        a: "差异在方法论来源与输出纪律。Agent 被约束成必须输出可上后台执行的 SOP（点名关键词、出价%、暂停、否定词），而不是通用模型的空泛建议。",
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
    terms: "使用条款",
    disclaimer:
      "独立产品，与 Amazon.com, Inc. 无关。非官方合作或认证。",
  },
  privacyPage: {
    title: "隐私权条款",
    updated: "最后更新：2026-08-09",
    body: [
      "Universe Lab（「我们」）重视您的隐私。本条款说明我们如何收集、使用与保护您在使用本网站与 AI 分析服务时提供的信息。",
      "我们可能处理的数据包含：联系信息、订阅状态、网络 IP（用于免费额度防滥用），以及您主动上传的报表。报表数据仅用于提供分析结果与维持服务运作。",
      "付费由 Lemon Squeezy、Paddle 等 Merchant of Record 或信用卡收单方处理；我们不存储完整信用卡号码。MoR 可能依其隐私政策与所在地法规处理税务与账单数据。",
      "Universe Lab 目前由独立运营者提供服务；设立工作室或公司后，本条款中的运营主体名称将更新并公告。",
      "如需查询、更正或删除个人数据，请联系 universelab01@gmail.com。",
    ],
  },
  termsPage: {
    title: "使用条款",
    updated: "最后更新：2026-08-09",
    body: [
      "使用 Universe Lab 即表示您同意本条款。本服务为独立开发的软件工具，协助卖家解读自行上传的广告或其他运营报表。",
      "品牌与归属：Universe Lab 与 Amazon.com, Inc. 及其关联公司无关，不是官方产品、合作伙伴或认证方案。网站所称方法论，指团队在亚马逊广告生态一线实务中自行整理的经验，不含任何保密协议所禁止披露的雇主内部信息。",
      "服务范围：目前提供广告优化 Agent；选品、市场分析等 Agent 将陆续上线。免费额度按 IP 限制。付费套餐以结账页标示的 USD 价格为准。",
      "付款与税务：全球消费者（含台湾、中国大陆及其他地区）可通过 Lemon Squeezy 或 Paddle 等 MoR 以国际卡支付。MoR 为法定卖方，代为处理部分司法管辖区的销售税／VAT。我们暂不提供微信支付、支付宝。开发票需求请先来信；在设立台湾工作室或公司前，可能仅能提供 MoR 收据。",
      "中国大陆访问：微信公众号可外链本站。我们不承诺所有大陆家用网络均可访问国际 CDN／API；亦不提供 ICP 备案域名，除非未来设立境内主体。",
      "免责：分析结果仅供决策参考，不构成投资、税务或平台合规保证。您须自行核对后台操作。",
      "联系：universelab01@gmail.com",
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
    subtitle: "全球统一 USD。付款完成后开通分析次数并进入 Agent。",
    payNow: "使用国际卡付款",
    demoPay: "模拟付款成功（开发／演示）",
    processing: "处理中…",
    includes: "本套餐包含",
    back: "返回套餐",
    successRedirect: "付款成功，正在进入 Agent…",
    unknownPlan: "找不到此套餐，请回到价格页重新选择。",
    payHint:
      "由 Lemon Squeezy／Paddle 作为 Merchant of Record 收款。台湾、大陆与全球卖家均可用 Visa／Mastercard 等国际卡；暂不支持微信支付与支付宝。",
    wechatHint: "检测到微信内置浏览器。请用右上角菜单「在浏览器打开」再付款，成功率更高。",
  },
  wechatBanner: {
    title: "微信内打开",
    body: "可浏览与试用。若要付款，请用系统浏览器打开本页（国际卡结账在微信内可能失败）。",
  },
};

const en: Dictionary = {
  meta: {
    title: "Universe Lab | AI Amazon Ads Optimization Agent",
    description:
      "An AI Agent trained on team playbooks from years in the Amazon ads ecosystem—spot wasted ACOS and get console-ready SOPs. Independent product, not affiliated with Amazon.",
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
    sub: "Not a generic chatbot. An ads optimization Agent trained on team playbooks from years operating in the Amazon ads ecosystem—built for sellers in Taiwan, mainland China, and worldwide.",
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
    title: "Playbooks from team experience in the Amazon ads ecosystem.",
    lead: "Universe Lab turns years of account reviews, campaign structure, and senior trader judgment—supporting brands and sellers across APAC and Western marketplaces—into a repeatable decision engine: not a model that chats, but an operating brain that issues orders. We describe accumulated team experience, not an official endorsement by any platform.",
    stats: [
      { value: "15+ yrs", label: "Hands-on Amazon ads ecosystem depth" },
      { value: "$500M+", label: "Client GMV scale supported" },
      { value: "$80M+", label: "Ads revenue operated" },
      { value: "APAC → Global", label: "Marketplace coverage" },
    ],
    points: [
      {
        title: "Ecosystem method × live account signals",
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
    independentNote:
      "Universe Lab is an independent product, not affiliated with, endorsed by, or certified by Amazon.com, Inc. or its affiliates. We do not disclose confidential information from any former employer.",
  },
  agents: {
    eyebrow: "Agent platform",
    title: "Ads Agent first. Sourcing and market analysis next.",
    lead: "One Universe Lab wallet. When new Agents ship, Pro unlocks them first—no three separate subscriptions.",
    live: "Live",
    soon: "Coming soon",
    items: [
      {
        id: "ads",
        status: "live",
        name: "Ads Optimization Agent",
        body: "Upload search-term / targeting exports and get SOPs you can run in Ads console.",
        cta: "Start free analysis",
      },
      {
        id: "sourcing",
        status: "soon",
        name: "Sourcing Agent",
        body: "Go / Watch / No-go from cost, competition, and compliance—then launch-ads guidance.",
        cta: "Coming soon",
      },
      {
        id: "market",
        status: "soon",
        name: "Market Analysis Agent",
        body: "Read Brand Analytics, SQP, or seed keywords into a demand map and opportunity list.",
        cta: "Coming soon",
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
    payNote:
      "USD only, worldwide. Sellers in Taiwan, mainland China, and elsewhere can pay with international cards / some Apple Pay via Lemon Squeezy or Paddle (Merchant of Record). WeChat Pay and Alipay are not available yet (they need a China entity). Before incorporating, MoR handles sales tax—fit for an individual / studio stage.",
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
        features: ["10 runs unlock after payment", "Weekly seller cadence", "Multilingual output", "Shared wallet for future Agents"],
        cta: "Subscribe",
        featured: true,
      },
      {
        id: "pro",
        name: "Pro",
        price: "$49",
        unit: "USD / mo",
        quota: "20 report analyses",
        features: ["20 runs unlock after payment", "Team-friendly pace", "Early access to sourcing / market Agents"],
        cta: "Upgrade to Pro",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Payments, China access, brand, and compliance.",
    items: [
      {
        q: "Can mainland China sellers use this? Can a WeChat OA link here?",
        a: "Yes. A WeChat official account can link to this HTTPS site. Simplified Chinese is available; WeChat’s in-app browser can browse and try the product. Cross-border seller studios usually already have outbound internet. If home broadband cannot reach international CDN/API, switch networks. For checkout, open in the system browser—MoR payments often fail inside WeChat. We do not offer an ICP-filed China domain or WeChat Pay yet.",
      },
      {
        q: "How do TW, CN, and global customers pay?",
        a: "One USD price via Lemon Squeezy or Paddle (Merchant of Record) with international cards / some Apple Pay. Mainland sellers should use an overseas Visa/Mastercard. No WeChat Pay or Alipay yet. MoR handles tax, so an individual operator can sell globally.",
      },
      {
        q: "Are you affiliated with Amazon?",
        a: "No. Universe Lab is independent—not an Amazon product, partner, or certification. Brand copy refers to team experience accumulated in the Amazon ads ecosystem. We do not name former employers or disclose confidential information.",
      },
      {
        q: "Is it legal to sell publicly without a company?",
        a: "A public website does not require incorporating first. For consumer payments worldwide we use a MoR (Lemon Squeezy/Paddle) as the seller of record. In Taiwan, if revenue becomes regular, register a studio or limited company for invoices and liability. WeChat Pay / ICP filing needs a China entity. See Terms.",
      },
      {
        q: "Will you add sourcing or market-analysis Agents?",
        a: "Yes. The site is already an Agent platform: ads is live; sourcing and market analysis will share the same wallet and account—no three separate subscriptions.",
      },
      {
        q: "Will my ads reports train your models?",
        a: "Data is processed to deliver your analysis and operate the service. We do not sell your account reports. Retention and deletion are covered in the Privacy Policy.",
      },
      {
        q: "How is this different from pasting into ChatGPT?",
        a: "Playbook source and output discipline. The Agent must emit console-ready SOPs (named terms, bid %, pauses, negatives), not generic advice.",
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
    terms: "Terms",
    disclaimer: "Independent product. Not affiliated with Amazon.com, Inc.",
  },
  privacyPage: {
    title: "Privacy Policy",
    updated: "Last updated: 2026-08-09",
    body: [
      "Universe Lab (“we”) respects your privacy. This policy explains how we collect, use, and protect information when you use our website and AI analysis services.",
      "Data may include contact details, subscription status, network IP (for free-trial abuse limits), and report files you upload. Report data is used to deliver analysis and operate the service.",
      "Payments are processed by Lemon Squeezy, Paddle, or similar Merchants of Record / card processors; we do not store full card numbers. The MoR may process tax and billing data under its own policy and local law.",
      "Universe Lab is currently operated by an independent operator. After a studio or company is formed, the legal entity name in this policy will be updated and announced.",
      "To access, correct, or delete personal data, contact universelab01@gmail.com.",
    ],
  },
  termsPage: {
    title: "Terms of Use",
    updated: "Last updated: 2026-08-09",
    body: [
      "By using Universe Lab you agree to these terms. The service is independently developed software to help sellers interpret ads or operations reports they upload themselves.",
      "Brand: Universe Lab is not affiliated with Amazon.com, Inc. or its affiliates and is not an official product, partner, or certification. “Playbooks” means experience the team compiled from work in the Amazon ads ecosystem, excluding any confidential employer information.",
      "Scope: Ads Optimization Agent is live; sourcing and market-analysis Agents will follow. Free quota is IP-limited. Paid plans are the USD prices shown at checkout.",
      "Payments and tax: Customers worldwide (including Taiwan, mainland China, and elsewhere) may pay with international cards via Lemon Squeezy or Paddle as Merchant of Record. The MoR is the seller of record for applicable sales tax / VAT. We do not offer WeChat Pay or Alipay. For invoices, email us; before a Taiwan studio or company is formed we may only provide MoR receipts.",
      "Mainland China access: A WeChat official account may link here. We do not promise that all mainland home networks can reach international CDN/API, and we do not offer an ICP-filed domain unless a China entity is later established.",
      "Disclaimer: Analysis is decision support only—not investment, tax, or platform-compliance advice. You must verify console actions yourself.",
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
    ipQuotaHint: "Free quota is limited to 2 analyses per IP (clearing the browser will not reset it).",
  },
  checkout: {
    title: "Confirm & pay",
    subtitle: "USD worldwide. After payment, quota unlocks and you enter the Agent.",
    payNow: "Pay with international card",
    demoPay: "Simulate successful payment (dev / demo)",
    processing: "Processing…",
    includes: "This plan includes",
    back: "Back to pricing",
    successRedirect: "Payment successful. Opening Agent…",
    unknownPlan: "Unknown plan. Please pick again on the pricing page.",
    payHint:
      "Lemon Squeezy / Paddle acts as Merchant of Record. TW, CN, and global sellers can use Visa/Mastercard. No WeChat Pay or Alipay yet.",
    wechatHint: "WeChat in-app browser detected. Use “Open in browser” before paying for a higher success rate.",
  },
  wechatBanner: {
    title: "Opened in WeChat",
    body: "You can browse and try. To pay, open this page in your system browser—international card checkout often fails inside WeChat.",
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
