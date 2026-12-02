// 亞洲萬里通／國泰官網活動整理。每週由排程檢查官網後更新，也可以手動增修。
// 欄位：
//   id       唯一代碼（不要重複；網站用它判斷哪些是「新活動」）
//   type     累積加碼｜兌換優惠｜機票優惠｜轉點加碼｜合作夥伴｜挑戰任務｜其他
//   markets  適用的會員地區，例如 ["TW"]、["HK"]、["TW","JP","KR","CN"]；空陣列代表沒寫
//   start    開始日 YYYY-MM-DD（沒寫就留空字串）
//   end      結束日 YYYY-MM-DD（長期活動留空字串）
//   cards    跟哪些信用卡有關（data/cards.js 的 id），沒有就留空陣列
//   summary  活動內容（自己的話整理，不要整段複製官網文字）
//   how      怎麼參加
//   link     官網活動頁
//   steps    （選填）參加步驟，給「活動攻略」分頁用：[{ t: "要做的事", by: "YYYY-MM-DD 期限，沒有就省略" }]
//            沒寫的話，網站會用 how 自動產生步驟
window.PROMOS_UPDATED = "2026-12-02";
window.PROMOS = [
  { id: "2026-yearend-bonus-10pct",
    type: "累積加碼", title: "里賞佳節：旅遊、購物夥伴額外 10% 里數",
    markets: [], start: "2026-11-09", end: "2027-01-04", cards: [],
    summary: "活動期間在指定旅遊、酒店、購物合作夥伴累積的里數，另外多給 10%，每人加碼上限 3,000 里（約基本里數 30,000 里封頂），2027-03-31 前入帳。台灣版活動頁列了 OPENPOINT、新光三越 skm points、三井 LaLaport／Outlet、雀客旅館等台灣夥伴；另有個別夥伴自己的加碼，例如香格里拉、凱悅點數轉換多 30%、希爾頓 2 倍（各有截止日）。信用卡點數轉換不在夥伴名單內。條款沒寫明限哪些地區的會員。",
    how: "先到活動頁按登記（要在活動期間內），再到名單上的夥伴消費或轉點；各夥伴另有條款與截止日。",
    link: "https://www.cathaypacific.com/cx/zh_TW/offers/current/2026_yearendbonusmiles.html",
    steps: [
      { t: "到活動頁按登記", by: "2027-01-04" },
      { t: "在名單上的旅遊、酒店、購物夥伴消費或轉點（各夥伴另有截止日）", by: "2027-01-04" },
      { t: "確認加碼的 10% 里數入帳", by: "2027-03-31" }] },
  { id: "2026-rewarding-journeys-row",
    type: "挑戰任務", title: "賞里啟程：7 項任務最高 6,000 里＋US$500 機票禮券",
    markets: ["TW"], start: "2026-11-16", end: "2027-01-16", cards: [],
    summary: "給香港、菲律賓以外地區的會員（以 11/15 帳戶居住地為準）。7 項任務各送一次里數，合計 6,000 里：任一累積或兌換 100、App 簽到並開推播 50、從銀行等支付夥伴轉入累計 8,000 里 800、旅遊夥伴賺 1,000 里 1,500、訂國泰航班 1,200、購物夥伴賺 500 里 550、兌換累計 15,000 里以上 1,800。完成 2 項起送機票禮券，2／3／4／5／6／7 項分別是 US$10／20／50／100／300／500（只拿最高一級），可用於香港以外出發、2027-06-30 前的國泰航班。",
    how: "先在活動頁按「立即登記」，再於 2027-01-16 前完成任務；任務所需里數要在 2027-02-16 前入帳，獎勵 2027-03-16 前發放。",
    link: "https://www.cathaypacific.com/cx/zh_TW/membership/campaigns/row-rewarding-journeys.html",
    steps: [
      { t: "到活動頁按「立即登記」", by: "2027-01-16" },
      { t: "任務 1：任一筆累積或兌換（+100 里）", by: "2027-01-16" },
      { t: "任務 2：國泰 App 簽到並開啟推播（+50 里）", by: "2027-01-16" },
      { t: "任務 3：從銀行等支付夥伴累計轉入 8,000 里（+800 里）", by: "2027-01-16" },
      { t: "任務 4：在旅遊夥伴累積 1,000 里（+1,500 里）", by: "2027-01-16" },
      { t: "任務 5：訂一張國泰航班（+1,200 里）", by: "2027-01-16" },
      { t: "任務 6：在購物夥伴累積 500 里（+550 里）", by: "2027-01-16" },
      { t: "任務 7：累計兌換 15,000 里以上（+1,800 里）", by: "2027-01-16" },
      { t: "確認任務需要的里數都已入帳", by: "2027-02-16" },
      { t: "確認獎勵里數與機票禮券發放", by: "2027-03-16" }] },
  { id: "2026-partner-award-price-change",
    type: "其他", title: "2027/1/5 起夥伴航空獎勵機票漲價、取消同行貴賓獎勵",
    markets: [], start: "", end: "2027-01-04", cards: [],
    summary: "2027-01-05 起開票的夥伴航空獎勵機票所需里數調高（依航線、艙等不同），同行貴賓獎勵也停止。國泰自營航班標準獎勵、升艙獎勵、寰宇一家多航司獎勵不變。已有兌換計畫的話，1/4 前開票仍用舊里數。",
    how: "要換夥伴航空機票就在 2027-01-04 23:59（香港時間）前完成開票；之前開的票只改日期可沿用舊里數。",
    link: "https://www.cathaypacific.com/cx/zh_TW/latest-news/other-news/upcoming-changes-to-airline-partner-awards-redemptions.html",
    steps: [
      { t: "決定要兌換的夥伴航空航班與艙等" },
      { t: "在國泰官網「以里數兌換」查空位" },
      { t: "在 1/4 23:59（香港時間）前完成開票", by: "2027-01-04" }] },
  { id: "2026-cub-am-fare-discount",
    type: "機票優惠", title: "國泰世華亞萬聯名卡：官網購票折扣",
    markets: ["TW"], start: "2026-06-30", end: "2026-12-31",
    cards: ["cub-am-world", "cub-am-titanium", "cub-am-platinum", "cub-am-enjoy"],
    summary: "用國泰世華亞萬聯名卡在國泰官網買台北或高雄出發的指定航點來回票有折扣：世界卡經濟／特選經濟 92 折、商務 95 折；鈦商卡 94／96 折；白金卡 95／97 折；里享卡只有經濟艙 95 折。出發期間到 2027-03-26（有不適用日），經濟艙限標準與彈性票價。",
    how: "登入國泰會員後訂票，輸入卡別對應的優惠編號（如世界卡 CXCUBW），付款時選「新付款方法」手動輸入聯名卡號。",
    link: "https://flights.cathaypacific.com/zh_TW/offers/cub-asia-miles-cobranded-card-offer.html",
    steps: [
      { t: "確認自己卡別對應的優惠編號（例如世界卡 CXCUBW）" },
      { t: "登入國泰會員，查台北或高雄出發的指定航點來回票" },
      { t: "輸入優惠編號，付款時選「新付款方法」手動輸入聯名卡", by: "2026-12-31" }] },
  { id: "2026-happy-glow-up",
    type: "累積加碼", title: "Happy Glow-Up Season 美妝保養里數加碼",
    markets: ["TW", "JP", "KR", "CN"], start: "2026-10-15", end: "2026-11-30", cards: [],
    summary: "指定美妝、保養、健康合作夥伴有里數加碼與優惠。台灣可用的包括：Triplus 消費享雙倍里數；寶雅點數 19,800 點可以換 100 里。",
    how: "在合作夥伴消費時出示國泰會員卡。",
    link: "https://www.cathaypacific.com/cx/en_HK/offers/current/Happy_Glow_Up_Season.html" },
  { id: "2026-sign-once-standing",
    type: "合作夥伴", title: "聯名卡一簽雙賺：LaLaport、三井 Outlet",
    markets: ["TW"], start: "", end: "", cards: ["cub-am-world", "cub-am-titanium", "cub-am-platinum", "cub-am-enjoy", "tsb-cx-world", "tsb-cx-titanium"],
    summary: "台灣 LaLaport 出示會員卡 NT$30 = 1 里，再用聯名卡付款另外累積；日本三井 Outlet Park JPY100 = 1 里加聯名卡 NT$10 = 1 里。",
    how: "結帳時先出示國泰會員卡，再用國泰世華亞萬聯名卡或台新國泰航空聯名卡付款。",
    link: "https://pay.cathaypacific.com/zh_TW/offers/POET.html",
    steps: [
      { t: "結帳時先出示國泰會員卡" },
      { t: "用國泰世華亞萬或台新國泰航空聯名卡付款" }] },
  { id: "2026-tw-new-partners-kx-fizz",
    type: "合作夥伴", title: "台灣新合作夥伴：KX Pilates、Fizz Fizz",
    markets: ["TW"], start: "", end: "", cards: [],
    summary: "KX Pilates（皮拉提斯教室）和 Fizz Fizz（信義區行動飲料車）加入合作夥伴，消費 NT$30 = 1 里。",
    how: "消費時出示國泰會員卡。",
    link: "https://www.asiamiles.com/lifestyle/tw/miles/news.php",
    steps: [
      { t: "消費時出示國泰會員卡" }] },
  { id: "tsb-cx-birthday",
    type: "機票優惠", title: "台新國泰航空聯名卡：生日月官網購票優惠",
    markets: ["TW"], start: "", end: "", cards: ["tsb-cx-world", "tsb-cx-titanium"],
    summary: "生日月在國泰官網用台新國泰航空聯名卡購買指定航線個人來回機票，最高可享 5 折；指定航點另有台北、高雄出發 88 折起。官網頁面仍有部分 2025 年的內容，實際以最新條款為準。",
    how: "生日當月在國泰台灣官網訂票，用台新國泰航空聯名卡付款。",
    link: "https://www.cathaypacific.com/cx/zh_TW/offers/flight/taihsin-bank-cobrand-card-exclusive-offer.html",
    steps: [
      { t: "生日月前先想好要飛的航線與日期" },
      { t: "生日當月在國泰台灣官網訂票，用台新國泰航空聯名卡付款" }] }
];
