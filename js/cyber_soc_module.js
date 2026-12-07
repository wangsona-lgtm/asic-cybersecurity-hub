/**
 * CYBER//SOC 資安股監控中心（整合自 Google Apps Script 課堂專題系統）
 * 完整涵蓋 10 大模組：總覽驅動因子・26檔台美行情與ETF・台美商業對照・8場駭客事件研究・
 * 避險屬性實測・Rule of 40 排行與試算・政策與季節性・資安實驗室釣魚測驗・情資焦點・13篇文獻回顧
 */
(function () {
  const GAS_SOURCE_URL =
    'https://script.google.com/macros/s/AKfycbwUvG1ZXEaNjfsAkyE0rpnPecZrO4SDE0mkWJKf1dll6k5FHH8KaeMTbFDNTSZ9Adj9Lg/exec';

  const DATA = {
    updatedAt: '2026-12-07 10:51',
    marketSnapshot: {
      twAvg: -0.32,
      usAvg: 3.76,
      taiex: { price: '39,532', chg: -3.5 },
      sp500: { price: '7,297', chg: -1.47 },
      etf00875: { price: '70.50', chg: 2.4 },
      cibr: { price: '111.5', chg: 0.66 },
    },
    drivers: [
      { id: 'd1', title: '駭客事件與新聞熱度', horizon: '短期', tw: 70, us: 80, target: 'events', desc: '大型勒索軟體、供應鏈攻擊與資料外洩爆發後，市場短期資金常湧入資安概念股；但若是資安公司自身當機事故（如 2024 CrowdStrike）則反向重挫。' },
      { id: 'd2', title: '政府法規與預算', horizon: '中長期', tw: 95, us: 75, target: 'policy', desc: '「資安即國安」、2019《資通安全管理法》、2022 數位發展部資安署與金管會金融業資安規範，是台灣資安股最核心的剛性訂單來源。' },
      { id: 'd3', title: '地緣政治', horizon: '事件型', tw: 90, us: 70, target: 'events', desc: '2022 俄烏戰爭、2022/08 裴洛西訪台引發政府網站 DDoS 攻擊等衝突事件，使國防與關鍵基礎設施資安成為市場焦點。' },
      { id: 'd4', title: 'AI 與雲端轉型', horizon: '長期', tw: 60, us: 95, target: 'compare', desc: '企業上雲與生成式 AI 普及推升零信任（Zero Trust）、SASE、雲端工作負載與 AI 安全（AI-SPM）長期需求。' },
      { id: 'd5', title: '訂閱制與續約率', horizon: '長期', tw: 45, us: 98, target: 'rule40', desc: '美股資安多採雲端 SaaS 訂閱制，ARR 年經常性營收與淨留存率（NDR > 100%）直接決定估值與 Rule of 40 表現。' },
      { id: 'd6', title: '利率與估值環境', horizon: '總經', tw: 40, us: 92, target: 'compare', desc: '高本銷比（P/S）雲端成長股對美債殖利率高度敏感，如 2022 年聯準會暴力升息重創美股資安估值。' },
      { id: 'd7', title: '年底結案季節性', horizon: '季節', tw: 88, us: 45, target: 'policy', desc: '台灣政府與國營事業資安標案多集中在下半年與 Q4 驗收認列，使 8 檔台股資安中有 5 檔呈現 H2 報酬優於 H1。' },
      { id: 'd8', title: '併購與大廠動態', horizon: '事件型', tw: 35, us: 88, target: 'news', desc: '科技巨頭大額併購（例如 Google 2025 宣布重金收購雲端資安獨角獸 Wiz）會直接重塑整個資安板塊的估值天花板。' },
    ],
    quotes: [
      // TW 8
      { id: '7765', name: '中華資安', en: 'CHT Security', group: 'TW', cat: '資安服務型', price: 424.0, chg: 18.5, pct: 4.56, mcapUsdB: 3, pe: 23.2, ps: 4.7, gm: 45.9, revG: 14.6, fcfM: 17.8, r40: 32.4, yield: 3.28, ret1y: 62.8, beta: 0.42, downCap: 38, date: '2026-12-07', desc: '中華電信旗下資安旗艦，主攻 SOC 監控、MDR、滲透測試與紅隊演練，毛利率居台股資安之冠。' },
      { id: '6690', name: '安碁資訊', en: 'Acer e-Enabling Security', group: 'TW', cat: '資安服務型', price: 308.5, chg: 28.0, pct: 9.98, mcapUsdB: 2, pe: 16.2, ps: 2.1, gm: 40.7, revG: 8.6, fcfM: 11.7, r40: 20.3, yield: 4.81, ret1y: 88.1, beta: 0.48, downCap: 44, date: '2026-12-07', desc: '宏碁集團旗下純資安股，擁有台灣最大 SOC 監控中心與數位鑑識能量，受惠政府與金融資安法規。' },
      { id: '6214', name: '精誠', en: 'SYSTEX', group: 'TW', cat: '系統整合型', price: 180.5, chg: -8.0, pct: -4.24, mcapUsdB: 14, pe: 17.0, ps: 0.8, gm: 18.7, revG: 50.7, fcfM: 6.6, r40: 57.3, yield: 3.57, ret1y: 54.5, beta: 0.58, downCap: 51, date: '2026-12-07', desc: '台灣資訊服務與系統整合龍頭，跨足企業雲端、AI 應用與全方位資安代理／整合，Rule of 40 達 57.3。' },
      { id: '2480', name: '敦陽科', en: 'Stark Technology', group: 'TW', cat: '系統整合型', price: 192.5, chg: -14.5, pct: -7.0, mcapUsdB: 5, pe: 18.3, ps: 1.9, gm: 23.1, revG: 30.9, fcfM: 6.2, r40: 37.1, yield: 4.67, ret1y: 35.1, beta: 0.51, downCap: 46, date: '2026-12-07', desc: '大型企業與科技製造業系統整合大廠，長期維持穩定高配息與高黏著度維護合約。' },
      { id: '6163', name: '華電網', en: 'HwaCom Systems', group: 'TW', cat: '系統整合型', price: 38.25, chg: -3.35, pct: -8.05, mcapUsdB: 1, pe: 25.7, ps: 0.6, gm: 18.4, revG: 32.5, fcfM: -5.8, r40: 26.7, yield: 1.87, ret1y: -12.4, beta: 0.72, downCap: 62, date: '2026-12-07', desc: '聚焦寬頻網路、智慧城市與政府關鍵基礎設施資安專案建置，營收具明顯年底結案季節性。' },
      { id: '6865', name: '偉康', en: 'WebComm Technology', group: 'TW', cat: '系統整合型', price: 37.5, chg: 3.4, pct: 9.97, mcapUsdB: 0.4, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: 4.69, ret1y: -12.6, beta: 0.61, downCap: 55, date: '2026-12-07', desc: '專精數位金融身分認證（FIDO / 零信任 IAM）與金融業資安解決方案。' },
      { id: '3029', name: '零壹', en: 'Zero One Technology', group: 'TW', cat: '代理經銷型', price: 152.0, chg: 0.5, pct: 0.33, mcapUsdB: 5, pe: 14.4, ps: 0.6, gm: 12.1, revG: 47.3, fcfM: -1.1, r40: 46.2, yield: 5.09, ret1y: 36.3, beta: 0.64, downCap: 56, date: '2026-12-07', desc: '台灣網路暨資安軟硬體代理龍頭，代理眾多國際一線資安與 AI 基礎架構品牌，殖利率逾 5%。' },
      { id: '6112', name: '邁達特', en: 'MetaAge', group: 'TW', cat: '代理經銷型', price: 50.8, chg: -4.5, pct: -8.14, mcapUsdB: 2, pe: 16.4, ps: 0.3, gm: 14.1, revG: 13.7, fcfM: -9.0, r40: 4.7, yield: 4.08, ret1y: 13.3, beta: 0.55, downCap: 50, date: '2026-12-07', desc: '佳世達大艦隊旗下 IT 代理與雲端資安服務商，整合三大公有雲與國際資安原廠產品線。' },
      // US 8
      { id: 'PANW', name: 'Palo Alto', en: 'Palo Alto Networks', group: 'US', cat: '網路防護平台', price: 466.6, chg: 4.7, pct: 1.02, mcapUsdB: 2927, pe: 625.5, ps: 23.5, gm: 69.0, revG: 39.2, fcfM: 36.0, r40: 75.2, yield: null, ret1y: 138.5, beta: 1.18, downCap: 109, date: '2026-12-04', desc: '全球市值最大資安平台霸主，推動平台化（Platformization）整合 NGFW、雲端 Prisma 與 AI SOC Cortex，Rule of 40 居冠（75.2）。' },
      { id: 'CRWD', name: 'CrowdStrike', en: 'CrowdStrike Holdings', group: 'US', cat: '雲端原生 SaaS', price: 267.3, chg: -4.3, pct: -1.59, mcapUsdB: 2145, pe: 3490.7, ps: 39.7, gm: 75.2, revG: 25.8, fcfM: 37.0, r40: 62.8, yield: null, ret1y: 108.4, beta: 1.32, downCap: 121, date: '2026-12-04', desc: '雲端原生端點防護（EDR/XDR）龍頭，Falcon 平台擁有超高自由現金流率（37%）與客戶黏著度。' },
      { id: 'NET', name: 'Cloudflare', en: 'Cloudflare, Inc.', group: 'US', cat: '雲端原生 SaaS', price: 384.0, chg: 10.4, pct: 2.77, mcapUsdB: 1050, pe: null, ps: 38.4, gm: 71.9, revG: 39.2, fcfM: 29.3, r40: 68.5, yield: null, ret1y: 88.1, beta: 1.54, downCap: 138, date: '2026-12-04', desc: '全球邊緣網路、DDoS 防護、CDN 與零信任 SASE 巨頭，Rule of 40 高達 68.5。' },
      { id: 'FTNT', name: 'Fortinet', en: 'Fortinet, Inc.', group: 'US', cat: '網路防護平台', price: 178.3, chg: 13.7, pct: 8.31, mcapUsdB: 953, pe: 42.4, ps: 12.1, gm: 79.8, revG: 20.5, fcfM: 31.6, r40: 52.1, yield: null, ret1y: 109.3, beta: 1.12, downCap: 102, date: '2026-12-04', desc: '自研 FortiASIC 資安晶片加速防火牆與 SD-WAN 效能，兼具近 80% 毛利率與穩健本益比。' },
      { id: 'ZS', name: 'Zscaler', en: 'Zscaler, Inc.', group: 'US', cat: '雲端原生 SaaS', price: 296.9, chg: -5.8, pct: -1.92, mcapUsdB: 375, pe: null, ps: 11.2, gm: 76.9, revG: 24.9, fcfM: 32.1, r40: 57.0, yield: null, ret1y: 22.8, beta: 1.38, downCap: 126, date: '2026-12-04', desc: '零信任雲端安全（Zero Trust Exchange / SASE）純度最高代表，Rule of 40 達 57.0。' },
      { id: 'OKTA', name: 'Okta', en: 'Okta, Inc.', group: 'US', cat: '雲端原生 SaaS', price: 228.4, chg: -3.8, pct: -1.62, mcapUsdB: 359, pe: 123.6, ps: 11.7, gm: 78.1, revG: 10.6, fcfM: 33.8, r40: 44.4, yield: null, ret1y: 165.9, beta: 1.29, downCap: 118, date: '2026-12-04', desc: '雲端身分與存取管理（IAM）獨立龍頭，轉型強調高自由現金流（33.8%）與 AI Agent 身分驗證。' },
      { id: 'CHKP', name: 'Check Point', en: 'Check Point Software', group: 'US', cat: '網路防護平台', price: 181.8, chg: 5.5, pct: 3.1, mcapUsdB: 158, pe: 18.7, ps: 5.7, gm: 87.2, revG: -1.1, fcfM: 26.0, r40: 24.9, yield: null, ret1y: -7.2, beta: 0.78, downCap: 74, date: '2026-12-04', desc: '以色列老牌防火牆與資安軟體巨頭，毛利率高達 87.2%、估值最溫和（P/E 18.7x），波動最低。' },
      { id: 'S', name: 'SentinelOne', en: 'SentinelOne, Inc.', group: 'US', cat: '雲端原生 SaaS', price: 31.89, chg: 5.31, pct: 19.98, mcapUsdB: 85, pe: null, ps: 7.7, gm: 72.5, revG: 20.6, fcfM: 27.0, r40: 47.6, yield: null, ret1y: 87.9, beta: 1.48, downCap: 134, date: '2026-12-04', desc: 'AI 自主端點防護（Purple AI / Singularity）挑戰者，跨過自由現金流正轉門檻，Rule of 40 達 47.6。' },
      // ETF 4
      { id: '00875', name: '國泰網路資安', en: 'Cathay Global Cybersecurity ETF', group: 'ETF', cat: '台掛全球資安 ETF', price: 70.5, chg: 1.65, pct: 2.4, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: null, beta: 0.89, downCap: 82, date: '2026-12-07', desc: '台灣掛牌追蹤全球資安指數 ETF，一鍵配置 CrowdStrike、Palo Alto、Fortinet、Zscaler 等全球龍頭。' },
      { id: 'CIBR', name: 'First Trust 資安 ETF', en: 'First Trust NASDAQ Cybersecurity', group: 'ETF', cat: '美股資安 ETF', price: 111.5, chg: 0.7, pct: 0.66, mcapUsdB: null, pe: 27.0, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: 0.39, ret1y: null, beta: 1.14, downCap: 105, date: '2026-12-04', desc: '美股規模最大資安 ETF，追蹤那斯達克資安指數。' },
      { id: 'HACK', name: 'Amplify 資安 ETF', en: 'Amplify Cybersecurity ETF', group: 'ETF', cat: '美股資安 ETF', price: 143.3, chg: 1.9, pct: 1.33, mcapUsdB: null, pe: 28.8, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: 0.05, ret1y: null, beta: 1.11, downCap: 103, date: '2026-12-04', desc: '歷史最悠久的美股資安主題 ETF。' },
      { id: 'BUG', name: 'Global X 資安 ETF', en: 'Global X Cybersecurity ETF', group: 'ETF', cat: '美股資安 ETF', price: 57.93, chg: 1.2, pct: 2.12, mcapUsdB: null, pe: 32.9, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: 0.02, ret1y: null, beta: 1.21, downCap: 112, date: '2026-12-04', desc: '高純度（資安營收占比 >50%）美股資安 ETF。' },
      // Benchmarks & Safe Havens 6
      { id: '^TWII', name: '台股加權指數', en: 'TAIEX', group: 'BENCH', cat: '大盤基準', price: 39532, chg: -1432, pct: -3.5, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: 39.7, beta: 1.0, downCap: 100, date: '2026-12-07', desc: '台灣股市大盤加權基準（台積電權重高）。' },
      { id: '0050', name: '元大台灣50', en: 'Yuanta Taiwan Top 50', group: 'BENCH', cat: '大盤基準', price: 93.25, chg: -3.15, pct: -3.27, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: null, beta: 1.02, downCap: 101, date: '2026-12-07', desc: '台灣市值前 50 大藍籌 ETF。' },
      { id: '^GSPC', name: 'S&P 500', en: 'S&P 500 Index', group: 'BENCH', cat: '大盤基準', price: 7297, chg: -109, pct: -1.47, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: 6.4, beta: 1.0, downCap: 100, date: '2026-12-04', desc: '美國標普 500 基準指數。' },
      { id: 'QQQ', name: 'Nasdaq 100', en: 'Invesco QQQ Trust', group: 'BENCH', cat: '大盤基準', price: 654.4, chg: -17.8, pct: -2.64, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: null, beta: 1.18, downCap: 112, date: '2026-12-04', desc: '那斯達克 100 科技成長股基準 ETF。' },
      { id: 'GLD', name: '黃金 ETF', en: 'SPDR Gold Shares', group: 'SAFE', cat: '傳統避險資產', price: 346.9, chg: 4.1, pct: 1.19, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: null, beta: 0.33, downCap: 28, date: '2026-12-04', desc: '實體黃金避險基準（3 年 Beta 僅 0.33）。' },
      { id: 'TLT', name: '美國長債 ETF', en: 'iShares 20+ Year Treasury', group: 'SAFE', cat: '傳統避險資產', price: 80.51, chg: 0.64, pct: 0.8, mcapUsdB: null, pe: null, ps: null, gm: null, revG: null, fcfM: null, r40: null, yield: null, ret1y: null, beta: 0.07, downCap: 18, date: '2026-12-04', desc: '美國 20 年期以上長天期公債避險基準（3 年 Beta 僅 0.07）。' },
    ],
    events: [
      { id: 'solarwinds', date: '2020-12-14', title: 'SolarWinds 供應鏈攻擊曝光', type: '駭客攻擊', us: 7.5, tw: 0.5, cibr: 8.3, e00875: 9.2, note: '國家級駭客植入 Orion 更新檔，引爆美國聯邦零信任採購潮，美股資安與 00875 十日大漲逾 7%~9%。' },
      { id: 'colonial', date: '2021-05-10', title: 'Colonial Pipeline 勒索攻擊', type: '駭客攻擊', us: 5.8, tw: -2.0, cibr: 3.6, e00875: 7.4, note: '美國東岸輸油管遭勒索癱瘓，白宮隨即簽署資安行政命令，美股資安強漲 +5.8%，台股因疫情封控干擾偏弱。' },
      { id: 'log4shell', date: '2021-12-10', title: 'Log4Shell 核彈級漏洞公開', type: '駭客攻擊', us: 3.1, tw: -0.6, cibr: 2.9, e00875: 0.7, note: 'Apache Log4j 零日漏洞波及全球伺服器，推升端點與弱點掃描需求。' },
      { id: 'ukraine', date: '2022-02-24', title: '俄烏戰爭爆發（混合戰）', type: '地緣政治', us: 4.7, tw: 5.2, cibr: 8.6, e00875: 9.2, note: '伴隨軍事衝突的大規模網攻引爆台美資安同步大漲，00875 十日上漲 +9.2%、台股資安 +5.2%。' },
      { id: 'pelosi', date: '2022-08-02', title: '裴洛西訪台・政府網站遭 DDoS', type: '地緣政治', us: 7.7, tw: 4.8, cibr: 5.5, e00875: 5.0, note: '總統府與超商看板遭駭引發台灣社會高度關注，台股資安十日勁揚 +4.8%，成為台資安最典型事件催化。' },
      { id: 'moveit', date: '2023-06-01', title: 'MOVEit 大規模資料外洩', type: '駭客攻擊', us: -5.1, tw: -4.8, cibr: -1.7, e00875: -0.1, note: '證明「並非每次駭客事件資安股都會漲」：遇大盤高檔輪動與獲利了結時仍會回檔。' },
      { id: 'crowdstrike', date: '2024-07-19', title: 'CrowdStrike 更新釀全球當機', type: '公司自身事故', us: -3.0, tw: -7.7, cibr: -2.4, e00875: -4.1, note: '關鍵反例！CRWD 自身更新出包釀全球 850 萬台 Windows 藍屏，CRWD t+10 暴跌 -36.5%（超額 -32.9%），競爭對手 SentinelOne 逆勢受惠。' },
      { id: 'tariff', date: '2025-04-03', title: '美國對等關稅衝擊（總經對照組）', type: '總經對照組', us: 1.8, tw: 0.8, cibr: 2.7, e00875: 4.0, note: '純軟體與在地資安服務相對不受實體關稅衝擊，在關稅風暴中展現相對防禦力。' },
    ],
    policyTimeline: [
      { year: '2016', title: '「資安即國安」國家戰略', desc: '蔡英文政府正式將資通安全提升至國家安全層級，奠定長期政府預算主軸。' },
      { year: '2018', title: '《資通安全管理法》公布', desc: '立法院三讀通過台灣首部資安專法，明確規範公務機關與關鍵基礎設施提供者義務。' },
      { year: '2019', title: '資安法正式施行 (2019/1/1)', desc: '強制分級防護、稽核與通報機制上路，引爆台灣 SOC 監控與滲透測試剛性需求。' },
      { year: '2022', title: '數位發展部・資通安全署成立', desc: '資安治理升格專責機關，推動零信任架構導入政府機關與跨部會聯防。' },
      { year: '2023+', title: '金管會強化金融業資安', desc: '強制上市櫃金融業設立資安長（CISO）、擴大紅隊演練與供應鏈資安稽核。' },
      { year: '近年', title: '資安法修法・關鍵基礎設施擴編', desc: '擴大納管醫療、半導體、能源等關鍵基礎設施，並因應 AI 攻擊升級防護標準。' },
    ],
    phishingEmails: [
      {
        from: 'service@paypa1-security.com',
        subject: '【緊急】您的帳戶將在 24 小時內停用，請立即驗證身分',
        body: '親愛的用戶，我們偵測到異常登入，請點擊 http://paypa1-verify-now.xyz/login 輸入卡號與密碼以解除鎖定。',
        isPhish: true,
        reason: '典型釣魚郵件！寄件網域把小寫 l 偽裝成數字 1（paypa1），且使用急迫恐嚇語氣與可疑外部網址要求輸入密碼。',
      },
      {
        from: 'it-notice@company-corp.com.tw',
        subject: '系統維護通知：本週六 02:00-04:00 進行資安修補',
        body: '同仁您好，資訊部將於本週六凌晨進行例行性防毒與防火牆韌體更新，期間 VPN 將短暫中斷 15 分鐘，無須操作任何連結。',
        isPhish: false,
        reason: '安全郵件！來自公司正式內部網域、無要求點擊外部登入頁或提供帳號密碼，屬正常 IT 維護公告。',
      },
      {
        from: 'hr-payroll@gmail.com',
        subject: '2026 年度年終獎金核定表（加密附件）',
        body: '您好，請下載附件 Bonus_2026.xlsm 並點選「啟用巨集」即可查看個人核定獎金明細。',
        isPhish: true,
        reason: '高度危險釣魚！公司人資不會用個人 Gmail 發送薪資表，且誘導啟用 Excel 巨集（.xlsm）是勒索軟體最常見入侵手法。',
      },
      {
        from: 'noreply@github.com',
        subject: '[GitHub] A new SSH key was added to your account',
        body: 'Hi developer, a new SSH key was added to your account. If you did not authorize this, visit https://github.com/settings/keys directly in your browser.',
        isPhish: false,
        reason: '安全通知信！官方網域正確且引導使用者直接前往官方設定頁面確認，未要求回覆密碼。',
      },
      {
        from: 'ceo.urgent@exec-office-mail.net',
        subject: '緊急：開會中不便接電話，請先協助購買 5 張 Apple 禮品卡',
        body: '我正在與客戶開會，請先代墊購買 5 萬元禮品卡並將序號拍照回傳給我，下午請款核銷。',
        isPhish: true,
        reason: '經典 BEC（變臉詐騙／高階主管冒充）！利用權威與急迫性要求購買禮品卡或匯款，且寄件網域並非公司信箱。',
      },
      {
        from: 'security@twcert.org.tw',
        subject: 'TWCERT/CC 資安情資週報：近期高風險漏洞修補建議',
        body: '本期整理 Apache 與 Fortinet 官方釋出之高危漏洞 CVE 清單，建議企業管理員透過官方更新管道進行修補。',
        isPhish: false,
        reason: '安全情資通知！來自台灣電腦網路危機處理暨協調中心（twcert.org.tw）官方網域，提供公開漏洞修補提醒且無誘導帳密。',
      },
    ],
    concepts: [
      { term: 'NGFW 次世代防火牆', desc: '深層封包檢測與應用程式控管，企業網路邊界第一道防線。', stocks: ['PANW', 'FTNT', 'CHKP'] },
      { term: 'EDR / XDR 端點防護', desc: '即時監控電腦／伺服器異常行為並自動隔離勒索軟體。', stocks: ['CRWD', 'S'] },
      { term: '零信任 / SASE', desc: '「永不信任、始終驗證」，取代傳統 VPN 的雲端安全存取架構。', stocks: ['ZS', 'NET', 'PANW'] },
      { term: 'IAM 身分管理', desc: '單一登入（SSO）、多因子驗證（MFA）與特權帳號控管。', stocks: ['OKTA', '6865'] },
      { term: 'DDoS 防護 / CDN', desc: '阻擋海量分散式阻斷服務攻擊、確保政府與電商網站不癱瘓。', stocks: ['NET'] },
      { term: 'SOC / MDR 資安監控', desc: '7×24 全天候資安監控中心與託管式威脅偵測應變服務。', stocks: ['7765', '6690'] },
      { term: '滲透測試 / 紅隊演練', desc: '授權白帽駭客模擬實戰攻防，找出金融與政府系統弱點。', stocks: ['7765', '6690'] },
      { term: '系統整合 SI', desc: '幫政府與大型企業整合軟硬體、網路與資安防護專案建置。', stocks: ['6214', '2480', '6163'] },
      { term: '代理經銷', desc: '代理國際一線資安原廠軟硬體，提供台灣經銷通路與技術支援。', stocks: ['3029', '6112', '6214'] },
      { term: '勒索軟體防禦', desc: '防範檔案加密勒索與雙重勒索外洩，為企業最急迫採購痛點。', stocks: ['CRWD', 'S', '7765'] },
    ],
    newsThemes: [
      { tag: '後量子與 AI 加密威脅', title: '科技巨頭與國安機構警示 AI 加速破解風險，帶動台美後量子資安板塊走強', detail: '2026 年 12 月初 Apple、Google 等科技巨頭與 NSA 對 AI 威脅加密演算法發出警告，引爆美、澳、中、台資安概念股輪動，安碁資訊、偉康等盤中攻上漲停。' },
      { tag: '重大外洩情資事件', title: '跨國企業與金融醫療單位資安事件頻傳，強化企業法遵剛性支出', detail: '近期情資追蹤涵蓋鴻海、台灣人壽、Interac、香港浸會醫院、Manulife、Roche 與 Accenture 等跨國或區域資安威脅事件，印證「事件驅動＋法規升級」雙引擎。' },
      { tag: '巨頭併購重塑估值', title: 'Google 宣布重金收購雲端資安獨角獸 Wiz，推升雲端原生資安評價', detail: '大型雲端巨頭（CSP）併購案為高成長雲端原生 SaaS 資安股定錨估值倍數，並凸顯雲端安全與 AI 工作負載防護的戰略地位。' },
    ],
    refs: [
      { cat: '經典理論', cite: 'Fama, E. F., Fisher, L., Jensen, M. C., & Roll, R. (1969). The adjustment of stock prices to new information. International Economic Review, 10(1), 1–21.', support: '事件研究法（Event Study）與效率市場假說奠基文獻', url: 'https://scholar.google.com/scholar?q=Fama+Fisher+Jensen+Roll+1969+adjustment+of+stock+prices' },
      { cat: '經典理論', cite: 'MacKinlay, A. C. (1997). Event studies in economics and finance. Journal of Economic Literature, 35(1), 13–39.', support: '支撐本站「04 駭客事件研究」之事件窗與超額報酬計算架構', url: 'https://scholar.google.com/scholar?q=MacKinlay+1997+Event+studies+in+economics+and+finance' },
      { cat: '經典理論', cite: 'Gordon, L. A., & Loeb, M. P. (2002). The economics of information security investment. ACM Transactions on Information and System Security, 5(4), 438–457.', support: '解釋企業最適資安預算投入決策模型', url: 'https://scholar.google.com/scholar?q=Gordon+Loeb+2002+economics+of+information+security+investment' },
      { cat: '經典理論', cite: 'Anderson, R., & Moore, T. (2006). The economics of information security. Science, 314(5799), 610–613.', support: '分析資安市場誘因失靈為何需要政府法規強制介入', url: 'https://scholar.google.com/scholar?q=Anderson+Moore+2006+economics+of+information+security' },
      { cat: '事件研究實證', cite: 'Campbell, K., Gordon, L. A., Loeb, M. P., & Zhou, L. (2003). The economic cost of publicly announced information security breaches: empirical evidence from the stock market. Journal of Computer Security, 11(3), 431–448.', support: '實證資料外洩對受害公司股價之顯著負向衝擊', url: 'https://scholar.google.com/scholar?q=Campbell+Gordon+Loeb+Zhou+2003+information+security+breaches' },
      { cat: '事件研究實證', cite: 'Cavusoglu, H., Mishra, B., & Raghunathan, S. (2004). The effect of internet security breach announcements on market value: Capital market reactions for breached firms and internet security developers. International Journal of Electronic Commerce, 9(1), 70–104.', support: '經典驗證「受害企業下跌、資安廠商受惠上漲」之溢出效應', url: 'https://scholar.google.com/scholar?q=Cavusoglu+Mishra+Raghunathan+2004+internet+security+breach' },
      { cat: '事件研究實證', cite: 'Acquisti, A., Friedman, A., & Telang, R. (2006). Is there a cost to privacy breaches? An event study. ICIS 2006 Proceedings.', support: '量化隱私外洩事件於不同時間窗之異常報酬變化', url: 'https://scholar.google.com/scholar?q=Acquisti+Friedman+Telang+2006+cost+to+privacy+breaches' },
      { cat: '財務頂刊', cite: 'Kamiya, S., Kang, J. K., Kim, J., Milidonis, A., & Stulz, R. M. (2021). Risk management, firm reputation, and the impact of successful cyberattacks on target firms. Journal of Financial Economics, 139(3), 719–749.', support: 'JFE 頂刊實證網攻對企業聲譽、營運與風險管理之長期代價', url: 'https://scholar.google.com/scholar?q=Kamiya+Kang+Kim+Milidonis+Stulz+2021+cyberattacks' },
      { cat: '財務頂刊', cite: 'Florackis, C., Louca, C., Michaely, R., & Weber, M. (2023). Cybersecurity risk. The Review of Financial Studies, 36(1), 351–407.', support: 'RFS 頂刊建構企業資安風險因子並檢驗股票橫斷面預期報酬', url: 'https://scholar.google.com/scholar?q=Florackis+Louca+Michaely+Weber+2023+Cybersecurity+risk' },
      { cat: '業界報告', cite: 'Feld, B. (2015). The Rule of 40% for a Healthy SaaS Company. Feld Thoughts.', support: '支撐本站「06 Rule of 40」營收成長率＋自由現金流利潤率 ≥ 40% 準則', url: 'https://scholar.google.com/scholar?q=Brad+Feld+2015+Rule+of+40+SaaS' },
      { cat: '業界報告', cite: 'Verizon. (Annual). Data Breach Investigations Report (DBIR).', support: '全球資料外洩途徑（釣魚郵件、憑證外洩、勒索軟體）實務統計基準', url: 'https://www.google.com/search?q=Verizon+Data+Breach+Investigations+Report+DBIR' },
      { cat: '業界報告', cite: 'IBM Security & Ponemon Institute. (Annual). Cost of a Data Breach Report.', support: '量化全球平均單次資料外洩財務損失與 AI 安全自動化節省幅度', url: 'https://www.google.com/search?q=IBM+Cost+of+a+Data+Breach+Report' },
      { cat: '法規政策', cite: '立法院／數位發展部資通安全署 (2018公布，2019施行)。《資通安全管理法》。全國法規資料庫。', support: '支撐本站「07 政策・季節性」台灣公務機關與關鍵基礎設施資安剛需依據', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030297' },
    ],
  };

  const state = {
    subtab: 'overview',
    quoteFilter: 'ALL',
    expandedDriver: 'd1',
    selectedEvent: 'solarwinds',
    r40ShowUs: true,
    r40ShowTw: true,
    calcGrowth: 25,
    calcFcf: 20,
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: null,
    refFilter: '全部',
  };

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fmtPct(v, d = 2) {
    if (v === null || v === undefined) return '—';
    return `${v > 0 ? '+' : ''}${v.toFixed(d)}%`;
  }
  function fmtNum(v, d = 1) {
    if (v === null || v === undefined) return '—';
    return v.toFixed(d);
  }
  function clsSign(v) {
    if (v === null || v === undefined || v === 0) return '';
    return v > 0 ? 'csoc-pos' : 'csoc-neg';
  }

  function openStockModal(id) {
    const s = DATA.quotes.find((x) => x.id.toUpperCase() === String(id).toUpperCase());
    if (!s) return;
    let bd = document.getElementById('csocModalBackdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'csocModalBackdrop';
      bd.className = 'csoc-modal-backdrop';
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.remove('open');
      });
      document.body.appendChild(bd);
    }
    bd.innerHTML = `
      <div class="csoc-modal" role="dialog" aria-modal="true">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="font-size:1.2rem;font-weight:800;color:var(--text-heading);">${esc(s.name)} <span style="font-family:var(--font-mono);color:var(--cyber-cyan);">${esc(s.id)}</span></h3>
              <span class="csoc-badge cyan">${esc(s.cat)}</span>
              <span class="csoc-badge">${esc(s.group)}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">${esc(s.en)} · 資料基準日 ${esc(s.date)}</div>
          </div>
          <button type="button" class="csoc-pill-btn" id="csocCloseModal">✕ 關閉</button>
        </div>
        <div class="csoc-grid-4" style="margin-bottom:12px;">
          <div class="csoc-stat"><div class="csoc-stat-lbl">最新價 / 漲跌</div><div class="csoc-stat-val ${clsSign(s.pct)}">${s.price}</div><div class="csoc-stat-sub ${clsSign(s.pct)}">${fmtPct(s.pct)}</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">毛利率 / 營收成長</div><div class="csoc-stat-val">${s.gm !== null ? s.gm.toFixed(1) + '%' : '—'}</div><div class="csoc-stat-sub">YoY ${s.revG !== null ? fmtPct(s.revG, 1) : '—'}</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">Rule of 40</div><div class="csoc-stat-val" style="color:${s.r40 >= 40 ? 'var(--safe-green)' : 'var(--warn-gold)'};">${s.r40 !== null ? s.r40.toFixed(1) : '—'}</div><div class="csoc-stat-sub">FCF 率 ${s.fcfM !== null ? s.fcfM.toFixed(1) + '%' : '—'}</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">估值 P/E · P/S</div><div class="csoc-stat-val" style="font-size:1rem;">${s.pe !== null ? s.pe.toFixed(1) + 'x' : '—'}</div><div class="csoc-stat-sub">P/S ${s.ps !== null ? s.ps.toFixed(1) + 'x' : '—'} · 殖利 ${s.yield !== null ? s.yield.toFixed(2) + '%' : '—'}</div></div>
        </div>
        <div style="background:var(--bg-card-sub);border:1px solid var(--border-subtle);border-radius:10px;padding:12px 14px;font-size:0.83rem;color:var(--text-main);line-height:1.6;">
          <strong>個股定位與營運亮點：</strong>${esc(s.desc)}
          ${s.ret1y !== null ? `<div style="margin-top:6px;font-family:var(--font-mono);font-size:0.78rem;color:var(--text-secondary);">近一年報酬：<strong class="${clsSign(s.ret1y)}">${fmtPct(s.ret1y, 1)}</strong> ｜ 3 年 Beta：<strong>${s.beta ?? '—'}</strong> ｜ 下跌捕獲率：<strong>${s.downCap ? s.downCap + '%' : '—'}</strong></div>` : ''}
        </div>
      </div>
    `;
    bd.classList.add('open');
    document.getElementById('csocCloseModal').addEventListener('click', () => bd.classList.remove('open'));
  }

  function renderOverview() {
    const stocks16 = DATA.quotes.filter((q) => q.group === 'TW' || q.group === 'US');
    const ranked = [...stocks16].sort((a, b) => b.pct - a.pct);
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>🎯 資安股，到底在吃什麼？</span>
          <span class="csoc-badge green">台股吃「政策與地緣」・美股吃「訂閱與利率」</span>
        </div>
        <div class="csoc-tldr">
          <strong>TL;DR 核心結論：</strong><br>
          • 航運股吃運價、生技股吃訂單與金主，<strong>資安股吃的是「恐懼（駭客事件）」與「法規（政府預算）」</strong>；但台股與美股資安其實是兩種完全不同的生意。<br>
          • 基準日（${DATA.updatedAt}）快照：<strong>台股資安 8 檔等權平均 -0.32%</strong>（加權 -3.50%，顯著抗跌）；<strong>美股資安 8 檔等權平均 +3.76%</strong>（S&amp;P 500 -1.47%）。<br>
          • 當日最強：<strong>SentinelOne (S) +19.98%</strong>、<strong>安碁資訊 (6690) +9.98%</strong>、<strong>偉康 (6865) +9.97%</strong>；最弱：邁達特 (6112) -8.14%。
        </div>
        <div class="csoc-grid-4">
          <div class="csoc-stat"><div class="csoc-stat-lbl">TW_CYBER_AVG (8 檔等權)</div><div class="csoc-stat-val csoc-neg">-0.32%</div><div class="csoc-stat-sub">00875 國泰資安 70.50 (+2.40%)</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">US_CYBER_AVG (8 檔等權)</div><div class="csoc-stat-val csoc-pos">+3.76%</div><div class="csoc-stat-sub">CIBR 資安 ETF 111.5 (+0.66%)</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">TAIEX 加權指數</div><div class="csoc-stat-val csoc-neg">-3.50%</div><div class="csoc-stat-sub">39,532（台資安相對抗跌）</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">S&amp;P 500 指數</div><div class="csoc-stat-val csoc-neg">-1.47%</div><div class="csoc-stat-sub">7,297（美資安逆勢走強）</div></div>
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>⚡ 8 大核心驅動因子（點選卡片展開台美影響力對比）</span>
          <span class="csoc-badge cyan">點擊可直達對應分析模組</span>
        </div>
        <div class="csoc-grid-4">
          ${DATA.drivers
            .map((d) => {
              const exp = state.expandedDriver === d.id;
              return `
                <div class="csoc-driver ${exp ? 'expanded' : ''}" data-csoc-driver="${d.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                    <strong style="font-size:0.86rem;color:var(--text-heading);">${d.title}</strong>
                    <span class="csoc-badge" style="font-size:0.68rem;">${d.horizon}</span>
                  </div>
                  <div style="font-size:0.72rem;color:var(--text-muted);">台股敏感度 ${d.tw}%</div>
                  <div class="csoc-bar-track"><div class="csoc-bar-fill" style="width:${d.tw}%;background:var(--cyber-cyan);"></div></div>
                  <div style="font-size:0.72rem;color:var(--text-muted);margin-top:5px;">美股敏感度 ${d.us}%</div>
                  <div class="csoc-bar-track"><div class="csoc-bar-fill" style="width:${d.us}%;background:var(--asic-purple);"></div></div>
                  ${
                    exp
                      ? `<div style="margin-top:9px;padding-top:8px;border-top:1px dashed var(--border-card);font-size:0.76rem;color:var(--text-secondary);line-height:1.55;">
                           ${d.desc}
                           <div style="margin-top:6px;"><button type="button" class="csoc-pill-btn active" data-csoc-goto="${d.target}">→ 前往相關分析</button></div>
                         </div>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📊 16 檔台美資安股當日強弱排行（點擊個股查看詳細體質）</span>
          <span class="csoc-badge">基準時間 ${DATA.updatedAt}</span>
        </div>
        <div class="csoc-grid-4">
          ${ranked
            .map(
              (s, i) => `
              <div class="csoc-stat" data-csoc-scan="${s.id}" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <div style="font-size:0.82rem;font-weight:800;color:var(--text-heading);">${i + 1}. ${esc(s.name)}</div>
                  <div style="font-size:0.7rem;font-family:var(--font-mono);color:var(--text-muted);">${esc(s.id)} · ${s.group}</div>
                </div>
                <div style="text-align:right;font-family:var(--font-mono);">
                  <div class="${clsSign(s.pct)}" style="font-size:0.86rem;">${fmtPct(s.pct)}</div>
                  <div style="font-size:0.7rem;color:var(--text-muted);">${s.price}</div>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderQuotes() {
    const list = DATA.quotes.filter((q) => {
      if (state.quoteFilter === 'TW') return q.group === 'TW';
      if (state.quoteFilter === 'US') return q.group === 'US';
      if (state.quoteFilter === 'ETF') return q.group === 'ETF';
      if (state.quoteFilter === 'BENCH') return q.group === 'BENCH' || q.group === 'SAFE';
      return true;
    });
    const pills = [
      { id: 'ALL', label: `全部 (${DATA.quotes.length})` },
      { id: 'TW', label: '🇹🇼 台股資安 (8)' },
      { id: 'US', label: '🇺🇸 美股資安 (8)' },
      { id: 'ETF', label: '📦 資安 ETF (4)' },
      { id: 'BENCH', label: '📊 大盤與避險基準 (6)' },
    ];
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>💹 26 檔追蹤報價與估值表（點擊任一列展開個股詳細卡片）</span>
          <span class="csoc-badge cyan">16 檔資安股（9 漲 / 7 跌）＋4 ETF＋6 基準</span>
        </div>
        <div class="csoc-pills">
          ${pills.map((p) => `<button type="button" class="csoc-pill-btn ${state.quoteFilter === p.id ? 'active' : ''}" data-csoc-qf="${p.id}">${p.label}</button>`).join('')}
        </div>
        <div class="csoc-table-wrap">
          <table class="csoc-table">
            <thead>
              <tr>
                <th>標的</th><th>分類</th><th>收盤／最新價</th><th>漲跌幅</th><th>P/E</th><th>P/S</th><th>毛利率</th><th>Rule of 40</th><th>殖利率</th><th>1年報酬</th><th>日期</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (s) => `
                  <tr data-csoc-scan="${s.id}" style="cursor:pointer;">
                    <td><strong>${esc(s.name)}</strong> <span style="font-family:var(--font-mono);color:var(--text-muted);font-size:0.74rem;">${esc(s.id)}</span></td>
                    <td><span class="csoc-badge">${esc(s.cat)}</span></td>
                    <td style="font-family:var(--font-mono);font-weight:700;">${s.price}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(s.pct)}">${fmtPct(s.pct)}</td>
                    <td style="font-family:var(--font-mono);">${s.pe !== null ? (s.pe > 999 ? '>999' : s.pe.toFixed(1)) : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.ps !== null ? s.ps.toFixed(1) : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.gm !== null ? s.gm.toFixed(1) + '%' : '—'}</td>
                    <td style="font-family:var(--font-mono);font-weight:700;color:${s.r40 >= 40 ? 'var(--safe-green)' : 'var(--text-secondary)'};">${s.r40 !== null ? s.r40.toFixed(1) : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.yield !== null ? s.yield.toFixed(2) + '%' : '—'}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(s.ret1y)}">${s.ret1y !== null ? fmtPct(s.ret1y, 1) : '—'}</td>
                    <td style="font-family:var(--font-mono);color:var(--text-muted);">${s.date}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderCompare() {
    const groups = [
      { label: 'TW 資安服務型（高毛利 40%~46%）', ids: ['7765', '6690'], color: '#0284c7' },
      { label: 'TW 系統整合型（政府／金融專案）', ids: ['6214', '2480', '6163', '6865'], color: '#059669' },
      { label: 'TW 代理經銷型（高股息 4%~5%）', ids: ['3029', '6112'], color: '#d97706' },
      { label: 'US 網路防護平台（毛利 69%~87%）', ids: ['PANW', 'FTNT', 'CHKP'], color: '#6d28d9' },
      { label: 'US 雲端原生 SaaS（高 P/S 高 FCF）', ids: ['CRWD', 'ZS', 'NET', 'OKTA', 'S'], color: '#e11d48' },
    ];
    const stocks16 = DATA.quotes.filter((q) => q.group === 'TW' || q.group === 'US');
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>⚖️ 台美資安商業模式本質對照（完全不同的兩門生意）</span>
          <span class="csoc-badge purple">毛利率中位數：美股 76% vs 台股 19%</span>
        </div>
        <div class="csoc-grid-2" style="margin-bottom:14px;">
          <div class="csoc-stat" style="border-left:4px solid var(--cyber-cyan);">
            <div style="font-weight:800;font-size:0.95rem;color:var(--cyber-cyan);margin-bottom:6px;">🇹🇼 台股資安股（服務、系統整合與代理）</div>
            <ul style="padding-left:18px;font-size:0.81rem;color:var(--text-secondary);line-height:1.7;">
              <li><strong>商業模式：</strong>SOC 託管監控、專案系統整合（SI）、國際資安品牌代理經銷。</li>
              <li><strong>毛利率與估值：</strong>毛利率中位數 <strong>19%</strong>（純資安服務如中華資安／安碁可達 41%~46%）；中位數 <strong>P/E 17.0x、P/S 0.8x</strong>、殖利率多在 <strong>3.3%~5.1%</strong>。</li>
              <li><strong>1 年報酬實績：</strong>台股資安 8 檔平均 <strong>+38.1%</strong>（同期 TAIEX +39.7%）。</li>
              <li><strong>驅動關鍵：</strong>政府法規、地緣政治事件、下半年標案結案旺季。</li>
            </ul>
          </div>
          <div class="csoc-stat" style="border-left:4px solid var(--asic-purple);">
            <div style="font-weight:800;font-size:0.95rem;color:var(--asic-purple);margin-bottom:6px;">🇺🇸 美股資安股（全球訂閱制雲端 SaaS 平台）</div>
            <ul style="padding-left:18px;font-size:0.81rem;color:var(--text-secondary);line-height:1.7;">
              <li><strong>商業模式：</strong>自主研發端點／零信任／防火牆軟體平台，收全球跨國企業年度訂閱費（ARR）。</li>
              <li><strong>毛利率與估值：</strong>毛利率中位數高達 <strong>76%</strong>，自由現金流率常達 <strong>26%~37%</strong>；中位數 <strong>P/S 11.9x</strong>（龍頭 CRWD/NET 達 38x~40x）。</li>
              <li><strong>1 年報酬實績：</strong>美股資安 8 檔平均 <strong>+93.1%</strong>（遠超同期 S&amp;P 500 +6.4%）。</li>
              <li><strong>驅動關鍵：</strong>訂閱成長率、Rule of 40、AI 雲端轉型與聯準會利率。</li>
            </ul>
          </div>
        </div>

        <div style="font-size:0.86rem;font-weight:800;margin-bottom:8px;color:var(--text-heading);">🗺️ 台美 5 大資安產業鏈地圖（點擊公司即可開啟詳細檢視）</div>
        <div class="csoc-grid-3">
          ${groups
            .map(
              (g) => `
              <div class="csoc-stat" style="border-top:3px solid ${g.color};">
                <div style="font-size:0.78rem;font-weight:800;color:${g.color};margin-bottom:8px;">${g.label}</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${g.ids
                    .map((id) => {
                      const s = DATA.quotes.find((x) => x.id === id);
                      return `<button type="button" class="csoc-pill-btn" data-csoc-scan="${id}">${esc(s.name)} <span style="font-family:var(--font-mono);opacity:0.75;">${id}</span></button>`;
                    })
                    .join('')}
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📋 台美 16 檔估值與財務體質完整對比（按市值排序）</span>
          <span class="csoc-badge">點擊任一列看個股卡</span>
        </div>
        <div class="csoc-table-wrap">
          <table class="csoc-table">
            <thead>
              <tr><th>公司</th><th>市場</th><th>市值(億美元)</th><th>P/E</th><th>P/S</th><th>毛利率</th><th>營收成長</th><th>FCF利潤率</th><th>Rule of 40</th><th>1年報酬</th></tr>
            </thead>
            <tbody>
              ${[...stocks16]
                .sort((a, b) => (b.mcapUsdB || 0) - (a.mcapUsdB || 0))
                .map(
                  (s) => `
                  <tr data-csoc-scan="${s.id}" style="cursor:pointer;">
                    <td><strong>${esc(s.name)}</strong> <span style="font-family:var(--font-mono);color:var(--text-muted);font-size:0.73rem;">${s.id}</span></td>
                    <td><span class="csoc-badge ${s.group === 'US' ? 'purple' : 'cyan'}">${s.group}</span></td>
                    <td style="font-family:var(--font-mono);">${s.mcapUsdB !== null ? s.mcapUsdB.toLocaleString() : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.pe !== null ? (s.pe > 999 ? '>999' : s.pe.toFixed(1)) : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.ps !== null ? s.ps.toFixed(1) : '—'}</td>
                    <td style="font-family:var(--font-mono);font-weight:700;">${s.gm !== null ? s.gm.toFixed(1) + '%' : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.revG !== null ? fmtPct(s.revG, 1) : '—'}</td>
                    <td style="font-family:var(--font-mono);">${s.fcfM !== null ? s.fcfM.toFixed(1) + '%' : '—'}</td>
                    <td style="font-family:var(--font-mono);font-weight:800;color:${s.r40 >= 40 ? 'var(--safe-green)' : 'var(--text-secondary)'};">${s.r40 !== null ? s.r40.toFixed(1) : '—'}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(s.ret1y)}">${s.ret1y !== null ? fmtPct(s.ret1y, 1) : '—'}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderEvents() {
    const ev = DATA.events.find((e) => e.id === state.selectedEvent) || DATA.events[0];
    const bars = [
      { label: 'US 資安平均', val: ev.us, color: '#6d28d9' },
      { label: 'TW 資安平均', val: ev.tw, color: '#0284c7' },
      { label: 'CIBR 美資安ETF', val: ev.cibr, color: '#059669' },
      { label: '00875 台掛資安ETF', val: ev.e00875, color: '#d97706' },
    ];
    const maxAbs = Math.max(10, ...bars.map((b) => Math.abs(b.val) + 2));
    const W = 680, H = 220, padL = 130, padR = 48, padT = 20, padB = 26;
    const plotW = W - padL - padR;
    const zeroX = padL + plotW / 2;
    const scale = (plotW / 2) / maxAbs;

    const svgBars = bars
      .map((b, i) => {
        const y = padT + i * 42 + 6;
        const w = Math.abs(b.val) * scale;
        const x = b.val >= 0 ? zeroX : zeroX - w;
        return `
          <g>
            <text x="${padL - 10}" y="${y + 18}" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">${b.label}</text>
            <rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="24" rx="4" fill="${b.val >= 0 ? b.color : '#64748b'}" />
            <text x="${(b.val >= 0 ? x + w + 6 : x - 6).toFixed(1)}" y="${y + 16}" text-anchor="${b.val >= 0 ? 'start' : 'end'}" font-size="11.5" font-weight="800" font-family="monospace" fill="${b.val >= 0 ? '#dc2626' : '#059669'}">${fmtPct(b.val, 1)}</text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>🚨 駭客與地緣政治事件研究（簡化版 MacKinlay 1997 Event Study｜t = -1 → +10 交易日）</span>
          <span class="csoc-badge rose">6 場攻擊／地緣事件平均：US +4.0% (5/6正) · 00875 +5.2%</span>
        </div>
        <div class="csoc-pills">
          ${DATA.events
            .map(
              (e) =>
                `<button type="button" class="csoc-pill-btn ${e.id === ev.id ? 'active' : ''}" data-csoc-ev="${e.id}">${e.date} ${e.title}</button>`
            )
            .join('')}
        </div>
        <div class="csoc-tldr">
          <strong>${ev.date}｜${ev.title}（${ev.type}）</strong><br>
          ${ev.note}
        </div>
        <div class="csoc-svg-box" style="color:var(--text-main);">
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="事件窗十日報酬比較圖">
            <line x1="${zeroX}" y1="${padT - 4}" x2="${zeroX}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />
            <text x="${zeroX}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#64748b">0% (t = -1 基準)</text>
            ${svgBars}
          </svg>
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title"><span>📋 8 大歷史事件 t = -1 → +10 交易日實證總表</span></div>
        <div class="csoc-table-wrap">
          <table class="csoc-table">
            <thead>
              <tr><th>日期</th><th>事件名稱</th><th>類型</th><th>US 資安平均</th><th>TW 資安平均</th><th>CIBR</th><th>00875</th></tr>
            </thead>
            <tbody>
              ${DATA.events
                .map(
                  (e) => `
                  <tr data-csoc-ev="${e.id}" style="cursor:pointer;${e.id === ev.id ? 'background:rgba(2,132,199,0.1);' : ''}">
                    <td style="font-family:var(--font-mono);">${e.date}</td>
                    <td><strong>${e.title}</strong></td>
                    <td><span class="csoc-badge">${e.type}</span></td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(e.us)}">${fmtPct(e.us, 1)}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(e.tw)}">${fmtPct(e.tw, 1)}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(e.cibr)}">${fmtPct(e.cibr, 1)}</td>
                    <td style="font-family:var(--font-mono);" class="${clsSign(e.e00875)}">${fmtPct(e.e00875, 1)}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderHedge() {
    const pts = DATA.quotes.filter((q) => q.beta !== null && q.downCap !== null);
    const W = 740, H = 290, padL = 54, padR = 28, padT = 26, padB = 40;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (b) => padL + (Math.min(1.7, Math.max(0, b)) / 1.7) * plotW;
    const yOf = (d) => padT + ((150 - Math.min(150, Math.max(0, d))) / 150) * plotH;
    const x1 = xOf(1.0), y1 = yOf(100);

    const dots = pts
      .map((p) => {
        const cx = xOf(p.beta), cy = yOf(p.downCap);
        const fill = p.group === 'SAFE' ? '#059669' : p.group === 'TW' ? '#0284c7' : p.group === 'US' ? '#e11d48' : p.group === 'ETF' ? '#d97706' : '#64748b';
        return `
          <g data-csoc-scan="${p.id}" style="cursor:pointer;">
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${p.group === 'SAFE' ? 6.5 : 5}" fill="${fill}" stroke="#ffffff" stroke-width="1.4">
              <title>${p.name} (${p.id})｜Beta ${p.beta}｜下跌捕獲率 ${p.downCap}%</title>
            </circle>
            <text x="${(cx + (cx > W - 95 ? -7 : 7)).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="${cx > W - 95 ? 'end' : 'start'}" font-size="9.5" font-weight="700" fill="currentColor">${p.name}</text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>🛡️ 避險屬性實測：資安股真的是避險資產嗎？（3 年實證檢驗）</span>
          <span class="csoc-badge amber">越靠左下（低 Beta＋低捕獲）越具防禦避險力</span>
        </div>
        <div class="csoc-tldr">
          <strong>實證結論：資安股不是黃金／公債級的避險資產！</strong><br>
          • <strong>美股資安平均 Beta 1.26、下跌捕獲率 116%、股災超額 -0.9%</strong> ➔ 其實「比大盤更抖」，屬高波動科技成長股。<br>
          • <strong>台股資安平均 Beta 0.56、下跌捕獲率 50%、股災超額 +6.7%</strong> ➔ 「偏防禦」，主因與台積電權重主導的加權指數低相關，並非真正危機避險資產。<br>
          • <strong>傳統避險對照：</strong>黃金 ETF (GLD) Beta 僅 <strong>0.33</strong>、美國長債 (TLT) Beta 僅 <strong>0.07</strong>。
        </div>
        <div class="csoc-grid-4" style="margin-bottom:14px;">
          <div class="csoc-stat"><div class="csoc-stat-lbl">美股資安平均 Beta</div><div class="csoc-stat-val csoc-pos">1.26</div><div class="csoc-stat-sub">下跌捕獲 116%（高彈性成長股）</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">台股資安平均 Beta</div><div class="csoc-stat-val" style="color:var(--cyber-cyan);">0.56</div><div class="csoc-stat-sub">下跌捕獲 50%（低相關偏防禦）</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">黃金 ETF (GLD) Beta</div><div class="csoc-stat-val csoc-neg">0.33</div><div class="csoc-stat-sub">傳統避險基準</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">美國長債 (TLT) Beta</div><div class="csoc-stat-val csoc-neg">0.07</div><div class="csoc-stat-sub">利率／危機避險基準</div></div>
        </div>
        <div class="csoc-svg-box" style="color:var(--text-main);">
          <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Beta vs 下跌捕獲率避險屬性散點圖">
            <rect x="${padL}" y="${y1}" width="${x1 - padL}" height="${H - padB - y1}" fill="rgba(5,150,105,0.08)" />
            <rect x="${x1}" y="${padT}" width="${W - padR - x1}" height="${y1 - padT}" fill="rgba(225,29,72,0.07)" />
            <line x1="${x1}" y1="${padT}" x2="${x1}" y2="${H - padB}" stroke="#94a3b8" stroke-dasharray="4 4" />
            <line x1="${padL}" y1="${y1}" x2="${W - padR}" y2="${y1}" stroke="#94a3b8" stroke-dasharray="4 4" />
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#cbd5e1" />
            <text x="${padL + 8}" y="${H - padB - 8}" font-size="10" font-weight="800" fill="#059669">🛡️ 防禦／避險區（Beta &lt; 1 且下跌捕獲 &lt; 100%）</text>
            <text x="${W - padR - 8}" y="${padT + 15}" text-anchor="end" font-size="10" font-weight="800" fill="#e11d48">⚡ 高波動進攻區（Beta &gt; 1 且下跌捕獲 &gt; 100%）</text>
            <text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">3 年 Beta（相對於大盤，越左波動越低） ➔</text>
            <text x="16" y="${padT + plotH / 2}" transform="rotate(-90 16 ${padT + plotH / 2})" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">下跌捕獲率 %（越低越抗跌） ➔</text>
            ${dots}
          </svg>
        </div>
      </div>
    `;
  }

  function renderRule40() {
    const valid = DATA.quotes
      .filter((q) => q.r40 !== null && ((q.group === 'US' && state.r40ShowUs) || (q.group === 'TW' && state.r40ShowTw)))
      .sort((a, b) => b.r40 - a.r40);

    const calcTotal = state.calcGrowth + state.calcFcf;
    const allR40 = DATA.quotes.filter((q) => q.r40 !== null);
    const closest = allR40.reduce((best, cur) => (Math.abs(cur.r40 - calcTotal) < Math.abs(best.r40 - calcTotal) ? cur : best), allR40[0]);
    const verdict =
      calcTotal >= 60
        ? '🏆 頂級 SaaS 霸主等級：高速成長與強勁現金流兼得！'
        : calcTotal >= 40
        ? '✅ 健康達標（≥ 40）：成長與獲利的平衡很好。'
        : calcTotal >= 25
        ? '⚠️ 觀察區（25~39）：偏向成熟穩健或專案服務型，宜改看 P/E 與殖利率。'
        : '🚨 偏低（< 25）：成長或現金流至少有一端承壓。';

    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📐 Rule of 40 檢驗（營收成長率 % ＋ 自由現金流利潤率 % ≥ 40｜Feld 2015）</span>
          <span class="csoc-badge green">美股過關 7 / 8 ｜ 台股過關 2 / 7</span>
        </div>
        <div class="csoc-tldr">
          <strong>為什麼看 Rule of 40？</strong> 雲端資安股常把毛利砸回研發與行銷導致帳面 P/E 失真，因此華爾街以 <code>營收成長率 + FCF 利潤率 ≥ 40%</code> 作為健康門檻。美股僅老牌 Check Point (24.9) 未達標；台股以<strong>精誠 (57.3)</strong> 與<strong>零壹 (46.2)</strong> 表現最突出。
        </div>

        <div style="background:var(--bg-card-sub);border:1px solid var(--border-cyan);border-radius:10px;padding:14px 16px;margin-bottom:14px;">
          <div style="font-size:0.86rem;font-weight:800;margin-bottom:8px;color:var(--text-heading);">🧮 互動試算器：自己算算看 Rule of 40</div>
          <div class="csoc-grid-2">
            <div>
              <label style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>營收成長率 (YoY %)</span><strong id="csocGVal" style="font-family:var(--font-mono);color:var(--cyber-cyan);">${state.calcGrowth}%</strong></label>
              <input id="csocSlG" type="range" min="-10" max="60" step="1" value="${state.calcGrowth}" style="width:100%;accent-color:var(--cyber-cyan);" />
            </div>
            <div>
              <label style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;"><span>自由現金流利潤率 (FCF %)</span><strong id="csocFVal" style="font-family:var(--font-mono);color:var(--asic-purple);">${state.calcFcf}%</strong></label>
              <input id="csocSlF" type="range" min="-20" max="50" step="1" value="${state.calcFcf}" style="width:100%;accent-color:var(--asic-purple);" />
            </div>
          </div>
          <div id="csocR40Out" style="margin-top:10px;padding:10px 12px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border-subtle);font-size:0.82rem;line-height:1.6;">
            <strong style="font-family:var(--font-mono);font-size:1rem;color:${calcTotal >= 40 ? 'var(--safe-green)' : 'var(--warn-gold)'};">${state.calcGrowth} + ${state.calcFcf} = ${calcTotal}</strong> ｜ ${verdict}<br>
            最接近實務公司：<strong>${closest.name} (${closest.id}，Rule of 40 = ${closest.r40.toFixed(1)})</strong>
          </div>
        </div>

        <div class="csoc-pills">
          <button type="button" class="csoc-pill-btn ${state.r40ShowUs ? 'active' : ''}" id="csocToggleUs">🇺🇸 顯示美股 (${DATA.quotes.filter((x) => x.group === 'US' && x.r40 !== null).length})</button>
          <button type="button" class="csoc-pill-btn ${state.r40ShowTw ? 'active' : ''}" id="csocToggleTw">🇹🇼 顯示台股 (${DATA.quotes.filter((x) => x.group === 'TW' && x.r40 !== null).length})</button>
        </div>

        <div class="csoc-table-wrap">
          <table class="csoc-table">
            <thead>
              <tr><th>排名</th><th>公司</th><th>市場</th><th>營收成長 %</th><th>FCF 利潤率 %</th><th>Rule of 40</th><th>40 分門檻檢驗</th></tr>
            </thead>
            <tbody>
              ${valid
                .map(
                  (s, i) => `
                  <tr data-csoc-scan="${s.id}" style="cursor:pointer;">
                    <td style="font-family:var(--font-mono);font-weight:800;">#${i + 1}</td>
                    <td><strong>${esc(s.name)}</strong> <span style="font-family:var(--font-mono);color:var(--text-muted);font-size:0.74rem;">${s.id}</span></td>
                    <td><span class="csoc-badge ${s.group === 'US' ? 'purple' : 'cyan'}">${s.group}</span></td>
                    <td style="font-family:var(--font-mono);">${fmtPct(s.revG, 1)}</td>
                    <td style="font-family:var(--font-mono);">${s.fcfM.toFixed(1)}%</td>
                    <td style="font-family:var(--font-mono);font-weight:800;color:${s.r40 >= 40 ? 'var(--safe-green)' : 'var(--warn-gold)'};">${s.r40.toFixed(1)}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px;min-width:140px;">
                        <div class="csoc-bar-track" style="flex:1;margin:0;"><div class="csoc-bar-fill" style="width:${Math.min(100, Math.max(4, (s.r40 / 80) * 100))}%;background:${s.r40 >= 40 ? 'var(--safe-green)' : 'var(--warn-gold)'};"></div></div>
                        <span class="csoc-badge ${s.r40 >= 40 ? 'green' : 'amber'}" style="font-size:0.68rem;">${s.r40 >= 40 ? 'PASS' : '未達40'}</span>
                      </div>
                    </td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderPolicy() {
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>🏛️ 台灣資安政策雷達（法規驅動的長期剛性預算）</span>
          <span class="csoc-badge cyan">2016 ➔ 2026 十年法制化進程</span>
        </div>
        <div class="csoc-tl">
          ${DATA.policyTimeline
            .map(
              (p) => `
              <div class="csoc-tl-card">
                <div style="font-family:var(--font-mono);font-size:0.78rem;font-weight:800;color:var(--cyber-cyan);">${p.year}</div>
                <div style="font-size:0.9rem;font-weight:800;color:var(--text-heading);margin:3px 0 5px;">${p.title}</div>
                <div style="font-size:0.78rem;color:var(--text-secondary);line-height:1.55;">${p.desc}</div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📅 台股資安「下半年結案季節性」實證摘要</span>
          <span class="csoc-badge amber">8 檔台股資安中有 5 檔 H2 報酬優於 H1</span>
        </div>
        <div class="csoc-tldr">
          <strong>為什麼下半年特別旺？</strong> 台灣公務機關、國營事業與金融機構資安採購案多在上半年開標建置、<strong>下半年至 Q4 密集驗收結案並認列營收</strong>。<br>
          • 指標案例 <strong>安碁資訊 (6690)</strong>（2019–2026 統計）：上半年月均報酬 <strong>+0.80%</strong> vs 下半年月均報酬 <strong>+2.40%</strong>（達上半年 3 倍）；歷史最強月份為 <strong>7 月（月均 +12.8%、上漲勝率 88%）</strong>。
        </div>
        <div class="csoc-grid-3">
          <div class="csoc-stat"><div class="csoc-stat-lbl">台股資安 H2 &gt; H1 比例</div><div class="csoc-stat-val" style="color:var(--cyber-cyan);">5 / 8 檔</div><div class="csoc-stat-sub">對應政府標案年底驗收節奏</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">安碁資訊 (6690) H1 vs H2</div><div class="csoc-stat-val csoc-pos">+0.80% → +2.40%</div><div class="csoc-stat-sub">下半年平均月報酬為上半年 3 倍</div></div>
          <div class="csoc-stat"><div class="csoc-stat-lbl">安碁資訊歷史最佳月份</div><div class="csoc-stat-val csoc-pos">7 月 +12.8%</div><div class="csoc-stat-sub">2019–2026 統計勝率 88%</div></div>
        </div>
      </div>
    `;
  }

  function renderLab() {
    const q = DATA.phishingEmails[state.quizIdx];
    const done = state.quizIdx >= DATA.phishingEmails.length;
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>🎣 資安實驗室：釣魚郵件判斷互動測驗（6 題實戰）</span>
          <span class="csoc-badge purple">${done ? `完成！最終得分 ${state.quizScore} / ${DATA.phishingEmails.length}` : `第 ${state.quizIdx + 1} / ${DATA.phishingEmails.length} 封 · 目前得分 ${state.quizScore}`}</span>
        </div>
        ${
          done
            ? `<div class="csoc-tldr">🎉 <strong>測驗完成！您的得分：${state.quizScore} / ${DATA.phishingEmails.length}</strong><br>實務上根據 Verizon DBIR 報告，人為疏失與釣魚郵件長年佔企業資安入侵起點的關鍵比重，這也是 CrowdStrike、Okta 與中華資安持續受惠的底層邏輯。<div style="margin-top:10px;"><button type="button" class="csoc-pill-btn active" id="csocQuizReset">↻ 重新測驗</button></div></div>`
            : `
              <div class="csoc-email-box">
                <div class="csoc-email-meta">
                  <div><strong>寄件人 From：</strong>${esc(q.from)}</div>
                  <div><strong>主旨 Subject：</strong>${esc(q.subject)}</div>
                </div>
                <div style="font-size:0.86rem;color:var(--text-main);line-height:1.65;">${esc(q.body)}</div>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="csoc-pill-btn ${state.quizAnswered === true ? 'active' : ''}" data-csoc-ans="phish" ${state.quizAnswered !== null ? 'disabled' : ''}>🎣 是釣魚郵件</button>
                <button type="button" class="csoc-pill-btn ${state.quizAnswered === false ? 'active' : ''}" data-csoc-ans="safe" ${state.quizAnswered !== null ? 'disabled' : ''}>✅ 是安全郵件</button>
                ${state.quizAnswered !== null ? `<button type="button" class="csoc-pill-btn active" id="csocQuizNext">下一封 →</button>` : ''}
              </div>
              ${
                state.quizAnswered !== null
                  ? `<div class="csoc-tldr" style="margin-top:12px;">
                       <strong>${state.quizAnswered === q.isPhish ? '✅ 答對了！' : '❌ 答錯囉！'}</strong> ${esc(q.reason)}
                     </div>`
                  : ''
              }
            `
        }
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>💡 10 大資安名詞 ➔ 誰在賺這個錢？（點擊公司標籤查看詳情）</span>
          <span class="csoc-badge cyan">技術名詞秒懂投資標的</span>
        </div>
        <div class="csoc-grid-2">
          ${DATA.concepts
            .map(
              (c) => `
              <div class="csoc-stat">
                <div style="font-size:0.88rem;font-weight:800;color:var(--text-heading);margin-bottom:4px;">${c.term}</div>
                <div style="font-size:0.78rem;color:var(--text-secondary);margin-bottom:8px;line-height:1.5;">${c.desc}</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${c.stocks
                    .map((id) => {
                      const s = DATA.quotes.find((x) => x.id === id);
                      return `<button type="button" class="csoc-pill-btn" data-csoc-scan="${id}">${s ? esc(s.name) : id} (${id})</button>`;
                    })
                    .join('')}
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderNewsAndRefs() {
    const cats = ['全部', '經典理論', '事件研究實證', '財務頂刊', '業界報告', '法規政策'];
    const filteredRefs = DATA.refs.filter((r) => state.refFilter === '全部' || r.cat === state.refFilter);
    return `
      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📡 最新情資焦點摘要（整理自 Google News RSS 75 則情資）</span>
          <span class="csoc-badge rose">2026 年 12 月焦點</span>
        </div>
        <div class="csoc-grid-3">
          ${DATA.newsThemes
            .map(
              (n) => `
              <div class="csoc-stat" style="border-top:3px solid var(--alert-rose);">
                <span class="csoc-badge rose" style="margin-bottom:6px;">${n.tag}</span>
                <div style="font-size:0.86rem;font-weight:800;color:var(--text-heading);margin-bottom:6px;line-height:1.45;">${n.title}</div>
                <div style="font-size:0.77rem;color:var(--text-secondary);line-height:1.55;">${n.detail}</div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="csoc-card">
        <div class="csoc-card-title">
          <span>📚 學術與業界文獻回顧（共 ${DATA.refs.length} 篇・支援一鍵複製 APA 引文）</span>
          <span class="csoc-badge purple">頂刊 JFE / RFS × 經典理論 × 法規</span>
        </div>
        <div class="csoc-pills">
          ${cats.map((c) => `<button type="button" class="csoc-pill-btn ${state.refFilter === c ? 'active' : ''}" data-csoc-rf="${c}">${c}</button>`).join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${filteredRefs
            .map(
              (r, idx) => `
              <div class="csoc-stat">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:4px;">
                  <span class="csoc-badge cyan">${r.cat}</span>
                  <div style="display:flex;gap:6px;">
                    <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="csoc-pill-btn" style="text-decoration:none;">🔗 查詢原文</a>
                    <button type="button" class="csoc-pill-btn" data-csoc-copy="${idx}">📋 複製 APA</button>
                  </div>
                </div>
                <div style="font-size:0.8rem;font-family:var(--font-mono);color:var(--text-main);line-height:1.55;margin-bottom:5px;">${esc(r.cite)}</div>
                <div style="font-size:0.77rem;color:var(--safe-green);font-weight:700;">💡 支撐本站：${esc(r.support)}</div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    const out = document.getElementById('csocCmdOut');
    if (!cmd || !out) return;
    const parts = cmd.split(/\s+/);
    const verb = parts[0].toLowerCase();
    const arg = parts[1] || '';

    if (verb === 'help') {
      out.innerHTML = '可用指令：<code>help</code> ｜ <code>scan CRWD</code> / <code>scan 6690</code>（開啟個股卡）｜ <code>cd overview / quotes / compare / events / hedge / rule40 / policy / lab / news</code>';
      out.classList.add('show');
    } else if (verb === 'scan' && arg) {
      const hit = DATA.quotes.find((q) => q.id.toLowerCase() === arg.toLowerCase() || q.name.includes(arg));
      if (hit) {
        out.innerHTML = `✅ 已掃描 <strong>${esc(hit.name)} (${hit.id})</strong>：最新價 ${hit.price}（${fmtPct(hit.pct)}），已開啟詳細檢視卡。`;
        out.classList.add('show');
        openStockModal(hit.id);
      } else {
        out.innerHTML = `⚠️ 查無標的 "${esc(arg)}"，請嘗試 CRWD、PANW、6690、7765、6214、00875。`;
        out.classList.add('show');
      }
    } else if (verb === 'cd' && arg) {
      const map = { overview: 'overview', quotes: 'quotes', compare: 'compare', events: 'events', hedge: 'hedge', rule40: 'rule40', policy: 'policy', lab: 'lab', news: 'news', refs: 'news' };
      if (map[arg.toLowerCase()]) {
        state.subtab = map[arg.toLowerCase()];
        render();
      } else {
        out.innerHTML = `⚠️ 未知模組 "${esc(arg)}"。輸入 <code>help</code> 查看全部指令。`;
        out.classList.add('show');
      }
    } else {
      out.innerHTML = `未知指令 "${esc(cmd)}"。試試 <code>help</code>、<code>scan CRWD</code> 或 <code>cd events</code>。`;
      out.classList.add('show');
    }
  }

  function render() {
    const root = document.getElementById('cyberSocContainer');
    if (!root) return;

    const subtabs = [
      { id: 'overview', label: '01 總覽・驅動因子' },
      { id: 'quotes', label: '02 26檔報價表' },
      { id: 'compare', label: '03 台美對照' },
      { id: 'events', label: '04 駭客事件研究' },
      { id: 'hedge', label: '05 避險屬性' },
      { id: 'rule40', label: '06 Rule of 40' },
      { id: 'policy', label: '07 政策・季節性' },
      { id: 'lab', label: '08 資安實驗室' },
      { id: 'news', label: '09 情資・10 文獻回顧' },
    ];

    let bodyHtml = '';
    if (state.subtab === 'overview') bodyHtml = renderOverview();
    else if (state.subtab === 'quotes') bodyHtml = renderQuotes();
    else if (state.subtab === 'compare') bodyHtml = renderCompare();
    else if (state.subtab === 'events') bodyHtml = renderEvents();
    else if (state.subtab === 'hedge') bodyHtml = renderHedge();
    else if (state.subtab === 'rule40') bodyHtml = renderRule40();
    else if (state.subtab === 'policy') bodyHtml = renderPolicy();
    else if (state.subtab === 'lab') bodyHtml = renderLab();
    else bodyHtml = renderNewsAndRefs();

    root.innerHTML = `
      <div class="csoc-wrap">
        <div class="csoc-hero">
          <div class="csoc-top-bar">
            <div class="csoc-brand">
              <span class="csoc-logo">🛡️ CYBER//SOC 資安股監控中心</span>
              <span class="csoc-badge green">已整合至 ASIC × 資安觀測站</span>
            </div>
            <div class="csoc-meta">
              <span>資料基準：${DATA.updatedAt}（台美 16 檔資安股＋4 ETF＋6 基準）</span>
              <a href="${GAS_SOURCE_URL}" target="_blank" rel="noopener noreferrer" class="csoc-pill-btn" style="text-decoration:none;">🔗 開啟原 GAS 即時版 ↗</a>
            </div>
          </div>

          <div class="csoc-marquee-bar" aria-label="資安股報價快覽">
            ${DATA.quotes
              .slice(0, 20)
              .map(
                (q) => `
                <button type="button" class="csoc-tick-chip" data-csoc-scan="${q.id}">
                  <strong>${esc(q.name)}</strong>
                  <span style="color:var(--text-muted);">${q.id}</span>
                  <span>${q.price}</span>
                  <span class="${clsSign(q.pct)}">${fmtPct(q.pct)}</span>
                </button>
              `
              )
              .join('')}
          </div>

          <div class="csoc-cmd-bar">
            <span class="csoc-cmd-prompt">analyst@soc:~$</span>
            <input id="csocCmdInput" class="csoc-cmd-input" type="text" placeholder="輸入指令按 Enter，例如 help、scan CRWD、scan 6690、cd events、cd rule40" />
            <button type="button" class="csoc-pill-btn active" id="csocCmdRun">執行</button>
          </div>
          <div id="csocCmdOut" class="csoc-cmd-out"></div>

          <div class="csoc-subnav" role="tablist">
            ${subtabs
              .map(
                (t) =>
                  `<button type="button" class="csoc-subbtn ${state.subtab === t.id ? 'active' : ''}" data-csoc-sub="${t.id}">${t.label}</button>`
              )
              .join('')}
          </div>
        </div>

        ${bodyHtml}

        <div style="font-size:0.75rem;color:var(--text-muted);text-align:center;padding:6px;">
          ⚠️ 資料整理自 CYBER//SOC 資安股監控中心（Yahoo Finance、Google News RSS、各公司公開資訊與 13 篇學術／法規文獻），僅供課堂研究教學用途，不構成任何投資建議。
        </div>
      </div>
    `;

    // Bind events
    root.querySelectorAll('[data-csoc-sub]').forEach((b) =>
      b.addEventListener('click', () => {
        state.subtab = b.dataset.csocSub;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-scan]').forEach((el) =>
      el.addEventListener('click', () => openStockModal(el.dataset.csocScan))
    );
    root.querySelectorAll('[data-csoc-driver]').forEach((el) =>
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-csoc-goto]')) return;
        state.expandedDriver = state.expandedDriver === el.dataset.csocDriver ? null : el.dataset.csocDriver;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-goto]').forEach((el) =>
      el.addEventListener('click', () => {
        state.subtab = el.dataset.csocGoto;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-qf]').forEach((el) =>
      el.addEventListener('click', () => {
        state.quoteFilter = el.dataset.csocQf;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-ev]').forEach((el) =>
      el.addEventListener('click', () => {
        state.selectedEvent = el.dataset.csocEv;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-rf]').forEach((el) =>
      el.addEventListener('click', () => {
        state.refFilter = el.dataset.csocRf;
        render();
      })
    );
    root.querySelectorAll('[data-csoc-copy]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const filteredRefs = DATA.refs.filter((r) => state.refFilter === '全部' || r.cat === state.refFilter);
        const ref = filteredRefs[Number(btn.dataset.csocCopy)];
        if (ref && navigator.clipboard) {
          navigator.clipboard.writeText(ref.cite).catch(() => {});
          btn.textContent = '✅ 已複製';
          setTimeout(() => (btn.textContent = '📋 複製 APA'), 1500);
        }
      })
    );

    const slG = document.getElementById('csocSlG');
    const slF = document.getElementById('csocSlF');
    if (slG && slF) {
      const updateCalc = () => {
        state.calcGrowth = Number(slG.value);
        state.calcFcf = Number(slF.value);
        render();
      };
      slG.addEventListener('change', updateCalc);
      slF.addEventListener('change', updateCalc);
      slG.addEventListener('input', () => {
        document.getElementById('csocGVal').textContent = `${slG.value}%`;
      });
      slF.addEventListener('input', () => {
        document.getElementById('csocFVal').textContent = `${slF.value}%`;
      });
    }
    const togUs = document.getElementById('csocToggleUs');
    const togTw = document.getElementById('csocToggleTw');
    if (togUs) togUs.addEventListener('click', () => { state.r40ShowUs = !state.r40ShowUs; render(); });
    if (togTw) togTw.addEventListener('click', () => { state.r40ShowTw = !state.r40ShowTw; render(); });

    root.querySelectorAll('[data-csoc-ans]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const ans = btn.dataset.csocAns === 'phish';
        state.quizAnswered = ans;
        if (ans === DATA.phishingEmails[state.quizIdx].isPhish) state.quizScore += 1;
        render();
      })
    );
    const nextQ = document.getElementById('csocQuizNext');
    if (nextQ) nextQ.addEventListener('click', () => { state.quizIdx += 1; state.quizAnswered = null; render(); });
    const resetQ = document.getElementById('csocQuizReset');
    if (resetQ) resetQ.addEventListener('click', () => { state.quizIdx = 0; state.quizScore = 0; state.quizAnswered = null; render(); });

    const cmdIn = document.getElementById('csocCmdInput');
    const cmdRun = document.getElementById('csocCmdRun');
    if (cmdIn && cmdRun) {
      cmdRun.addEventListener('click', () => runCommand(cmdIn.value));
      cmdIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runCommand(cmdIn.value);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    render();
    const qTab = new URLSearchParams(window.location.search).get('tab');
    if (qTab === 'cyber-soc' || window.location.hash === '#cyber-soc') {
      setTimeout(() => {
        const btn = document.querySelector('.tab-btn[data-tab="tab-cyber-soc"]');
        if (btn) btn.click();
      }, 80);
    }
  });
})();
