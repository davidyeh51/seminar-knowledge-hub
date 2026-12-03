// 場次 3：專題講座三 郭天合／台灣電力公司總經理（15 分鐘 14 頁・SVG 完整重繪現場 20 張台電投影片）
window.initMcKinsey15MinDeck({
  slug: '20261202-s3-guo',
  kicker: '1.4.1 台灣研討會｜2026/12/02 專題講座三・台灣電力公司總經理 郭天合',
  title: 'AI 時代的台灣電力未來布局（15 分鐘深度簡報＋現場 20 張投影片 SVG 重繪）',
  speaker: '郭天合／台灣電力公司總經理',
  slides: [
    {
      chapter: '執行封面', duration: '1:00', archetype: 'SCQA 執行摘要', isCover: true,
      title: '台電郭天合總經理：2035 半導體用電翻倍衝 30%，以「26GW 電源 × 積體電網 × 四方合力」穩供電',
      bodyHtml: `
        <div class="bg-gradient-to-br from-[#0B1F3A] via-[#132E57] to-[#1E3A8A] text-white p-8 md:p-12">
          <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-5">
            <span>2026/12/02 專題講座三｜15 分鐘深度版</span>
            <span>•</span>
            <span>完整重繪台電現場 20 張投影片（Slides 2–27）為麥肯錫 SVG</span>
          </div>
          <h2 class="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            AI 時代的台灣電力未來布局<br/>
            <span class="text-amber-400">郭天合／台灣電力公司總經理</span>
          </h2>
          <p class="text-slate-200 text-sm md:text-base leading-relaxed max-w-3xl mb-8">
            依現場四大架構（用電有掌握 → 供電有準備-電源端 → 供電有準備-電網端 → 電力是國力也是城市競爭力）完整重現半導體 10 年翻倍曲線、全球在建燃氣排名第 7、變壓器 132 週交期、南科 3 座超高壓變電所、CPO 以光代電與美國 4 州拒絕 DC 案例。
          </p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">2035 半導體用電</div><div class="text-2xl font-black text-amber-300 mt-1">1,100 億度</div><div class="text-[11px] text-slate-300">佔全台 30%（2026 為 18%）</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">2026 在建燃氣排名</div><div class="text-2xl font-black text-white mt-1">全球第 7</div><div class="text-[11px] text-slate-300">9.3 GW（GDP 僅佔全球 0.8%）</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">2026 7–11 月供電</div><div class="text-2xl font-black text-emerald-300 mt-1">153 天綠燈</div><div class="text-[11px] text-slate-300">緊備機組啟動 0 次</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">全球變壓器交期</div><div class="text-2xl font-black text-rose-300 mt-1">132 週</div><div class="text-[11px] text-slate-300">45→132 週（3 倍）・價格 +80%</div></div>
          </div>
        </div>
      `,
      notes: {
        conclusion: '郭總經理以「水庫有水、水管太小也沒用」破題，點出台灣電力布局重心已由單純「蓋電廠」轉向「電源＋電網同步超前部署」。',
        detail: '本場次 15 分鐘深度版完整重繪 20 張台電現場照片中之全部核心數據、圖表與案例。',
        transition: '先看第一大主軸「用電有掌握」：三力共振與半導體十年用電翻倍曲線。'
      }
    },
    {
      chapter: '三力共振與半導體翻倍（重繪 S3–S4）', duration: '1:10', archetype: '版型 1：一對一論法',
      title: '「淨零 × 半導體 AI × 地緣通膨」三力共振，預估半導體用電 10 年翻倍至 1,100 億度（佔 30%）',
      svgCaption: '重繪台電現場 Slide 4｜2026–2035 半導體產業用電趨勢（台電預估 vs 產業預估）',
      svg: `<svg viewBox="0 0 960 315" class="w-full h-auto"><rect width="960" height="315" rx="12" fill="#F8FAFC"/>
        <!-- Left Chart: Semiconductor 2026-2035 -->
        <rect x="20" y="18" width="600" height="280" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="38" y="44" fill="#0B1F3A" font-size="13" font-weight="900">半導體產業用電量與負載預估（2026–2035）</text>
        <line x1="65" y1="242" x2="585" y2="242" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="65" y1="184" x2="585" y2="184" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <line x1="65" y1="126" x2="585" y2="126" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <line x1="65" y1="68" x2="585" y2="68" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <text x="58" y="245" text-anchor="end" fill="#64748B" font-size="9.5">0</text>
        <text x="58" y="187" text-anchor="end" fill="#64748B" font-size="9.5">400億</text>
        <text x="58" y="129" text-anchor="end" fill="#64748B" font-size="9.5">800億</text>
        <text x="58" y="71" text-anchor="end" fill="#64748B" font-size="9.5">1,200億</text>

        <!-- Taipower forecast line: 2026=520 (y=166), 2030=800 (y=126), 2035=1100 (y=82) -->
        <polyline points="90,166 320,126 550,82" fill="none" stroke="#0B1F3A" stroke-width="3.2"/>
        <circle cx="90" cy="166" r="5" fill="#fff" stroke="#0B1F3A" stroke-width="3"/>
        <circle cx="320" cy="126" r="5" fill="#fff" stroke="#0B1F3A" stroke-width="3"/>
        <circle cx="550" cy="82" r="6" fill="#D97706" stroke="#0B1F3A" stroke-width="2.5"/>
        <text x="90" y="152" text-anchor="middle" fill="#0B1F3A" font-size="10.5" font-weight="900">520億度 (700萬瓩)</text>
        <text x="320" y="112" text-anchor="middle" fill="#0B1F3A" font-size="10.5" font-weight="900">800億度 (1,070萬瓩)</text>
        <text x="515" y="68" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="900">1,100億度 (1,460萬瓩)</text>

        <!-- Industry forecast line: 2026=460 (y=175), 2030=750 (y=133), 2035=930 (y=107) -->
        <polyline points="90,175 320,133" fill="none" stroke="#16A34A" stroke-width="2.5"/>
        <polyline points="320,133 550,107" fill="none" stroke="#16A34A" stroke-width="2.5" stroke-dasharray="5 4"/>
        <text x="90" y="192" text-anchor="middle" fill="#15803D" font-size="10" font-weight="700">產業估 460億</text>
        <text x="320" y="150" text-anchor="middle" fill="#15803D" font-size="10" font-weight="700">750億</text>
        <text x="545" y="122" text-anchor="middle" fill="#15803D" font-size="10" font-weight="700">930億</text>

        <!-- Sub-breakdown (Wafer/Memory/Packaging) -->
        <polyline points="90,194 550,132" fill="none" stroke="#3B82F6" stroke-width="1.5" opacity="0.7"/>
        <text x="460" y="152" fill="#2563EB" font-size="9.5">晶圓製造 (~340→760億)</text>
        <polyline points="90,229 550,216" fill="none" stroke="#64748B" stroke-width="1.5" opacity="0.7"/>
        <text x="460" y="211" fill="#475569" font-size="9.5">記憶體 (~90→180億) / 封測 (~35→100億)</text>

        <text x="90" y="260" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="800">2026 (佔18%)</text>
        <text x="320" y="260" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="800">2030</text>
        <text x="550" y="260" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="900">2035 (佔30%)</text>

        <!-- Right Card: 3 Forces + Hidden Question -->
        <rect x="638" y="18" width="302" height="280" rx="10" fill="#0B1F3A"/>
        <text x="656" y="48" fill="#FBBF24" font-size="13" font-weight="900">三力共振＋氣候變數（Slide 3）</text>
        <text x="656" y="76" fill="#34D399" font-size="11.5" font-weight="800">1. 淨零轉型：全球電氣化催生低碳需求</text>
        <text x="656" y="102" fill="#93C5FD" font-size="11.5" font-weight="800">2. 半導體及 AI：穩電即國家競爭力</text>
        <text x="656" y="128" fill="#FDE68A" font-size="11.5" font-weight="800">3. 地緣政治通膨：震盪並墊高電價</text>
        <rect x="656" y="150" width="266" height="128" rx="8" fill="#1E293B"/>
        <text x="670" y="174" fill="#FBBF24" font-size="11.5" font-weight="800">郭總拋出的「隱藏問題」</text>
        <text x="670" y="196" fill="#E2E8F0" font-size="10.5">• 半導體由 18% 跳至 30%，會否排擠民生？</text>
        <text x="670" y="216" fill="#E2E8F0" font-size="10.5">• 若 AIDC 滾動轉移海外，建廠與輸電</text>
        <text x="670" y="234" fill="#E2E8F0" font-size="10.5">  衍生費用負擔該由誰負責？</text>
        <text x="670" y="260" fill="#34D399" font-size="10.5" font-weight="700">▶ 台電估成長 +2.7%（高於能源署 2.5%）</text>
      </svg>`,
      notes: {
        conclusion: '台電採比產業界更積極的超前預估（2035 年估 1,100 億度 vs 產業估 930 億度），每 1–3 個月與業界滾動對焦。',
        detail: '1,100 億度相當於全台每 3 度電就有 1 度供半導體（晶圓製造＋記憶體＋先進封測）使用。',
        transition: '在 +2.7% 負載年增下，未來十年每一年的夜尖峰負載與備用容量率長什麼樣子？來看 Slide 5 重繪。'
      }
    },
    {
      chapter: '十年負載與備用容量率（重繪 S5）', duration: '1:05', archetype: '版型 1：一對一論法',
      title: '2028–2029 為備用容量率相對低點（7.1%），2031 年後全面躍升並維持 20% 以上',
      svgCaption: '重繪台電現場 Slide 5｜2026–2035 淨尖峰供電 vs 夜尖峰負載與備用容量率（萬瓩）',
      svg: `<svg viewBox="0 0 960 325" class="w-full h-auto"><rect width="960" height="325" rx="12" fill="#F8FAFC"/>
        <text x="32" y="30" fill="#0B1F3A" font-size="12.5" font-weight="900">未來 10 年負載年均成長 +2.7%｜淨尖峰供電 (紅) vs 夜尖峰負載 (藍)（單位：萬瓩）</text>
        <!-- Line Chart area y=50..195 (3000 to 6500萬瓩 -> 195 - (val-3000)*0.0414) -->
        <line x1="65" y1="195" x2="920" y2="195" stroke="#94A3B8"/>
        <line x1="65" y1="133" x2="920" y2="133" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <line x1="65" y1="71" x2="920" y2="71" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <text x="58" y="198" text-anchor="end" fill="#64748B" font-size="9.5">3,000</text>
        <text x="58" y="136" text-anchor="end" fill="#64748B" font-size="9.5">4,500</text>
        <text x="58" y="74" text-anchor="end" fill="#64748B" font-size="9.5">6,000</text>

        <!-- Net Peak Supply (Red): 4383,4541,4464,4545,4989,5345,5614,5678,5749,5904 -->
        <polyline points="100,138 188,131 276,134 364,131 452,113 540,98 628,87 716,84 804,81 892,75" fill="none" stroke="#B91C1C" stroke-width="3"/>
        <!-- Night Peak Load (Navy): 3884,4035,4131,4243,4330,4425,4514,4606,4705,4795 -->
        <polyline points="100,158 188,152 276,148 364,144 452,140 540,136 628,132 716,128 804,124 892,121" fill="none" stroke="#1E3A8A" stroke-width="3"/>
        <text x="100" y="128" text-anchor="middle" fill="#B91C1C" font-size="9.5" font-weight="800">4,383</text>
        <text x="364" y="121" text-anchor="middle" fill="#B91C1C" font-size="9.5" font-weight="800">4,545</text>
        <text x="540" y="88" text-anchor="middle" fill="#B91C1C" font-size="9.5" font-weight="800">5,345</text>
        <text x="892" y="65" text-anchor="middle" fill="#B91C1C" font-size="10.5" font-weight="900">5,904</text>
        <text x="100" y="173" text-anchor="middle" fill="#1E3A8A" font-size="9.5" font-weight="800">3,884</text>
        <text x="892" y="136" text-anchor="middle" fill="#1E3A8A" font-size="10.5" font-weight="900">4,795</text>

        <!-- Aligned Data Table -->
        <rect x="20" y="206" width="920" height="106" rx="8" fill="#fff" stroke="#CBD5E1"/>
        <rect x="20" y="206" width="920" height="28" rx="8" fill="#0B1F3A"/>
        <g font-size="10.5" text-anchor="middle" font-weight="800">
          <text x="55" y="224" fill="#FBBF24">年度</text>
          <text x="108" y="224" fill="#fff">2026</text><text x="195" y="224" fill="#fff">2027</text><text x="282" y="224" fill="#FDE68A">2028</text><text x="369" y="224" fill="#FDE68A">2029</text><text x="456" y="224" fill="#fff">2030</text><text x="543" y="224" fill="#34D399">2031</text><text x="630" y="224" fill="#34D399">2032</text><text x="717" y="224" fill="#34D399">2033</text><text x="804" y="224" fill="#34D399">2034</text><text x="891" y="224" fill="#34D399">2035</text>
        </g>
        <g font-size="10.5" text-anchor="middle">
          <text x="55" y="256" fill="#0F172A" font-weight="800">備用萬瓩</text>
          <text x="108" y="256" fill="#334155">498.5</text><text x="195" y="256" fill="#334155">505.6</text><text x="282" y="256" fill="#B45309" font-weight="800">332.4</text><text x="369" y="256" fill="#DC2626" font-weight="900">302.0</text><text x="456" y="256" fill="#1D4ED8" font-weight="800">659.2</text><text x="543" y="256" fill="#047857" font-weight="800">920.1</text><text x="630" y="256" fill="#047857" font-weight="800">1,099.8</text><text x="717" y="256" fill="#047857" font-weight="800">1,071.5</text><text x="804" y="256" fill="#047857" font-weight="800">1,043.3</text><text x="891" y="256" fill="#047857" font-weight="900">1,108.9</text>
          <line x1="25" y1="270" x2="935" y2="270" stroke="#E2E8F0"/>
          <text x="55" y="295" fill="#0F172A" font-weight="800">備用率</text>
          <text x="108" y="295" fill="#334155" font-weight="700">12.8%</text><text x="195" y="295" fill="#334155" font-weight="700">12.5%</text><text x="282" y="295" fill="#B45309" font-weight="800">8.0%</text><text x="369" y="295" fill="#DC2626" font-weight="900">7.1%</text><text x="456" y="295" fill="#1D4ED8" font-weight="800">15.2%</text><text x="543" y="295" fill="#047857" font-weight="900">20.8%</text><text x="630" y="295" fill="#047857" font-weight="900">24.4%</text><text x="717" y="295" fill="#047857" font-weight="900">23.3%</text><text x="804" y="295" fill="#047857" font-weight="900">22.2%</text><text x="891" y="295" fill="#047857" font-weight="900">23.1%</text>
        </g>
      </svg>`,
      notes: {
        conclusion: '即使在 2029 年最低點，系統仍有 302 萬瓩（約 2.5–3 部大型機組）餘裕，加上再生能源與緊備保險，供電無虞。',
        detail: '所有原轉錄稿誤植為「萬瓦」之單位，均已依台電現場圖表校正為「萬瓩（10 MW）」。',
        transition: '台電為何有底氣在 2031 後把備用率拉上 20%？來看全球在建燃氣排名與 26GW 機組進度表。'
      }
    },
    {
      chapter: '全球在建燃氣第 7 與機組表（重繪 S7–S8）', duration: '1:10', archetype: '版型 1：一對一論法',
      title: '台灣 GDP 僅佔全球 0.8%，但在建燃氣機組 9.3 GW 居全球第 7；台電 18.2 GW ＋ IPP 7.8 GW',
      svgCaption: '重繪台電現場 Slides 7–8｜Global Energy Monitor 全球在建燃氣前十名與 26GW 進度表',
      svg: `<svg viewBox="0 0 960 325" class="w-full h-auto"><rect width="960" height="325" rx="12" fill="#F8FAFC"/>
        <!-- Left Horizontal Bar Chart: GEM Top 10 -->
        <rect x="20" y="16" width="445" height="292" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="36" y="40" fill="#0B1F3A" font-size="12" font-weight="900">全球在建燃氣機組排名 (2026 上半年, GW)</text>
        <g font-size="10.5" font-family="Noto Sans TC, sans-serif">
          <text x="112" y="66" text-anchor="end" fill="#334155">1. 美國</text><rect x="120" y="54" width="290" height="15" rx="3" fill="#334155"/><text x="416" y="66" fill="#334155" font-weight="700">52.0</text>
          <text x="112" y="90" text-anchor="end" fill="#334155">2. 沙烏地</text><rect x="120" y="78" width="154" height="15" rx="3" fill="#475569"/><text x="280" y="90" fill="#334155">27.7</text>
          <text x="112" y="114" text-anchor="end" fill="#334155">3. 中國</text><rect x="120" y="102" width="131" height="15" rx="3" fill="#475569"/><text x="257" y="114" fill="#334155">23.6</text>
          <text x="112" y="138" text-anchor="end" fill="#334155">4. 伊拉克</text><rect x="120" y="126" width="82" height="15" rx="3" fill="#64748B"/><text x="208" y="138" fill="#334155">14.7</text>
          <text x="112" y="162" text-anchor="end" fill="#334155">5. 越南</text><rect x="120" y="150" width="62" height="15" rx="3" fill="#64748B"/><text x="188" y="162" fill="#334155">11.2</text>
          <text x="112" y="186" text-anchor="end" fill="#334155">6. 伊朗</text><rect x="120" y="174" width="59" height="15" rx="3" fill="#64748B"/><text x="185" y="186" fill="#334155">10.6</text>
          <text x="112" y="211" text-anchor="end" fill="#D97706" font-weight="900">★ 7. 台灣</text><rect x="120" y="198" width="56" height="17" rx="3" fill="#D97706"/><text x="182" y="211" fill="#B45309" font-size="11.5" font-weight="900">9.3 GW（全球第 7）</text>
          <text x="112" y="236" text-anchor="end" fill="#64748B">8. 以色列</text><rect x="120" y="224" width="48" height="15" rx="3" fill="#94A3B8"/><text x="174" y="236" fill="#64748B">8.6</text>
          <text x="112" y="260" text-anchor="end" fill="#64748B">9. 俄羅斯</text><rect x="120" y="248" width="42" height="15" rx="3" fill="#94A3B8"/><text x="168" y="260" fill="#64748B">7.6</text>
          <text x="112" y="284" text-anchor="end" fill="#64748B">10. 巴西</text><rect x="120" y="272" width="32" height="15" rx="3" fill="#94A3B8"/><text x="158" y="284" fill="#64748B">5.8</text>
        </g>

        <!-- Right Schedule Table: Slide 8 -->
        <rect x="480" y="16" width="460" height="292" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <rect x="480" y="16" width="460" height="34" rx="10" fill="#0B1F3A"/>
        <text x="498" y="38" fill="#FBBF24" font-size="12" font-weight="800">2026–2035 新增 26 GW 進度表（台電 18.2 ＋ IPP 7.8）</text>
        <g font-size="11" font-family="Noto Sans TC, sans-serif">
          <rect x="494" y="60" width="432" height="34" rx="6" fill="#ECFDF5"/><text x="506" y="81" fill="#065F46" font-weight="900">試運轉 (4部)｜5.2 GW</text><text x="646" y="81" fill="#334155">興達新#2-3 (2.6)、台中新#1-2 (2.6)*</text>
          <rect x="494" y="100" width="432" height="34" rx="6" fill="#EFF6FF"/><text x="506" y="121" fill="#1E3A8A" font-weight="900">興建中 (7部)｜3.9 GW</text><text x="646" y="121" fill="#334155">大林#1-2 (1.1)、通霄新#4-8 (2.8)</text>
          <rect x="494" y="140" width="432" height="34" rx="6" fill="#F8FAFC"/><text x="506" y="161" fill="#0F172A" font-weight="900">發包中 (5部)｜6.5 GW</text><text x="646" y="161" fill="#334155">台中新#3-6 (5.2)、協和新#1 (1.3)</text>
          <rect x="494" y="180" width="432" height="34" rx="6" fill="#F8FAFC"/><text x="506" y="201" fill="#0F172A" font-weight="900">環評中 (2部)｜2.6 GW</text><text x="646" y="201" fill="#334155">興達新#4-5 (2.6)＋持續尋覓新址</text>
          <line x1="494" y1="222" x2="926" y2="222" stroke="#CBD5E1"/>
          <rect x="494" y="230" width="432" height="32" rx="6" fill="#FFFBEB"/><text x="506" y="250" fill="#B45309" font-weight="900">IPP 得標 (3)｜3.6 GW</text><text x="646" y="250" fill="#334155">國光二期#1 (1.18)、麥寮二期#1-2 (2.4)</text>
          <rect x="494" y="266" width="432" height="32" rx="6" fill="#FFFBEB"/><text x="506" y="286" fill="#B45309" font-weight="900">IPP 潛在｜4.2 GW</text><text x="646" y="286" fill="#334155">3 部取得環評、4 部環評送審中</text>
        </g>
      </svg>`,
      notes: {
        conclusion: '烏俄戰爭與疫情後全球複循環機組一機難求，台電因提前簽約才能以全球第 7 的在建規模搶得先機。',
        detail: '原圖標註台中新#1 已於 2026/9 商轉；另有大甲溪光明抽蓄水力（75 萬瓩，環評已過）作為大型儲能電池。',
        transition: '除了新建機組，2026 年真實供電表現與緊備、核三、再生能源、混氫/CCUS 進度為何？'
      }
    },
    {
      chapter: '2026 供電全綠燈與核三/低碳進度（重繪 S9–S13）', duration: '1:10', archetype: '版型 2：並列論法',
      title: '2026 7–11 月 153 天全綠燈且緊備零啟動；核三 9/24 完成計畫審查、台中/興達推 CCUS 與混氫',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-4 text-xs">
          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <div class="font-black text-emerald-900 text-sm">1. 近 3 年 7–11 月備轉天數與緊備保險（Slides 9–10）</div>
            <p class="text-slate-700">• <b>2024：</b>綠燈 142 天 / 黃燈 11 天｜<b>2025：</b>綠燈 139 天 / 黃燈 14 天｜<b>2026：153 天全部綠燈！</b><br/>
            • <b>5 部緊備（大林#5、興達#1–4 共 260 萬瓩）：</b>2026 啟動 <b>0 次</b>（僅測試），年上限 720 小時且 CEMS 連線環保局。<br/>
            • <b>AIDC 核供量：</b>2026 新增 <b>922 MW</b>，有效核供總量 <b>1,618 MW</b>（另有民間自組 H100/200/300 螞蟻雄兵盲點）。</p>
          </div>
          <div class="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
            <div class="font-black text-blue-900 text-sm">2. 核三再運轉三階段時程（Slide 11）</div>
            <p class="text-slate-700">• <b>現況評估：</b>2025/11/28 經濟部核定評估報告。<br/>
            • <b>再運轉計畫：</b><b>2026/3/27</b> 提交核安會 → <b>2026/9/24</b> 完成審查核定。<br/>
            • <b>自主安檢：</b>2026/1/15 與美國<b>西屋</b>簽 MOU，須 <b>18–24 個月</b>並通過國際同儕檢查後送審。</p>
          </div>
          <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
            <div class="font-black text-mckNavy text-sm">3. 再生能源 2030/2035 目標（Slide 12）</div>
            <p class="text-slate-700">• 離岸風電：10.97 → <b>18.41 GW</b>（1GW 年發 37–43 億度）<br/>
            • 太陽光電：31.20 → <b>35.02 GW</b>（首例南鹽光 150MW 光＋20MW 儲）<br/>
            • 地熱：0.20 → <b>0.45 GW</b>｜水力：2.14 → <b>2.18 GW</b>（含光明抽蓄）</p>
          </div>
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
            <div class="font-black text-amber-900 text-sm">4. CCUS 法制化與混氫示範（Slide 13）</div>
            <p class="text-slate-700">• <b>台中電廠 CCUS：</b>2027 捕集 2,000 噸/年、2028 封存 2,000 噸/年（2026/8/25 施行《CCS 管理辦法》邁入法制化）。<br/>
            • <b>興達電廠混氫：</b>攜手西門子 2023 混氫 5% → 2025 達 <b>15%</b>；2028 聯手中研院推 5MW 去碳燃氫混氫 <b>20%</b>。</p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '電源端已完整涵蓋「燃氣主力、綠能倍增、核三合規安檢、緊備買保險、CCUS/混氫銜接淨零」五層防護網。',
        detail: '請注意 2026/8/25 台灣已正式施行《二氧化碳捕捉後封存管理辦法》，規定封井後 20 年監測責任。',
        transition: '接著進入郭總經理最強調的後半場——「電網端」為何成為全球 AI 時代最大挑戰？'
      }
    },
    {
      chapter: '球類密度比喻與變壓器交期（重繪 S15–S17）', duration: '1:10', archetype: '版型 6：對立論法',
      title: '20 座 GB200 機櫃等同一棟台電大樓，且全球變壓器交期飆升 3 倍至 132 週、漲價 80%',
      svgCaption: '重繪台電現場 Slides 16–17｜用電密度四球比喻 × 2021–2026 電力變壓器交期柱狀圖',
      svg: `<svg viewBox="0 0 960 325" class="w-full h-auto"><rect width="960" height="325" rx="12" fill="#F8FAFC"/>
        <!-- Left: 4 Balls Density Metaphor -->
        <rect x="20" y="16" width="460" height="292" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="36" y="42" fill="#0B1F3A" font-size="12.5" font-weight="900">電網承載密度比喻（Slide 16）</text>
        <g text-anchor="middle">
          <circle cx="80" cy="86" r="10" fill="#94A3B8"/><text x="80" y="114" fill="#475569" font-size="11" font-weight="800">乒乓球</text><text x="80" y="130" fill="#64748B" font-size="10">住宅</text>
          <circle cx="178" cy="86" r="15" fill="#64748B"/><text x="178" y="114" fill="#334155" font-size="11" font-weight="800">棒球</text><text x="178" y="130" fill="#64748B" font-size="10">工商業</text>
          <circle cx="290" cy="86" r="24" fill="#1D4ED8"/><text x="290" y="124" fill="#1D4ED8" font-size="11.5" font-weight="900">保齡球</text><text x="290" y="140" fill="#1E3A8A" font-size="10">科學園區</text>
          <circle cx="410" cy="86" r="28" fill="#0B1F3A" stroke="#F59E0B" stroke-width="3"/><text x="410" y="128" fill="#B45309" font-size="12" font-weight="900">鉛球</text><text x="410" y="144" fill="#B45309" font-size="10" font-weight="700">AI 資料中心</text>
        </g>
        <rect x="34" y="158" width="432" height="62" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
        <text x="48" y="180" fill="#1E3A8A" font-size="11.5" font-weight="900">保齡球實證｜南科用地僅 11 km²（全國面積 0.03%）</text>
        <text x="48" y="202" fill="#334155" font-size="11">預估 2031 用電負載達 4 GW（佔全國用電高達 9%！）</text>
        <rect x="34" y="230" width="432" height="64" rx="8" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="48" y="252" fill="#92400E" font-size="11.5" font-weight="900">鉛球實證｜20 座 AI 伺服器機櫃 ≈ 一棟台電大樓</text>
        <text x="48" y="274" fill="#334155" font-size="10.5">單櫃 GB200/NVL72 耗電 120–140 kW（台電大樓僅約 3 MW）</text>

        <!-- Right: Transformer Lead Time 2021-2026 -->
        <rect x="498" y="16" width="442" height="292" rx="10" fill="#fff" stroke="#DC2626" stroke-width="1.8"/>
        <text x="516" y="42" fill="#991B1B" font-size="12.5" font-weight="900">全球電力變壓器交期飆 3 倍、漲價 80%（Slide 17）</text>
        <line x1="530" y1="226" x2="915" y2="226" stroke="#94A3B8"/>
        <!-- Bars: 45, 73, 100, 120, 130, 132 (scale: 1.1px/wk) -->
        <rect x="548" y="176" width="40" height="50" rx="3" fill="#94A3B8"/><text x="568" y="169" text-anchor="middle" fill="#475569" font-size="11" font-weight="800">45</text><text x="568" y="244" text-anchor="middle" fill="#475569" font-size="10.5">2021</text>
        <rect x="610" y="146" width="40" height="80" rx="3" fill="#94A3B8"/><text x="630" y="139" text-anchor="middle" fill="#475569" font-size="11" font-weight="800">73</text><text x="630" y="244" text-anchor="middle" fill="#475569" font-size="10.5">2022</text>
        <rect x="672" y="116" width="40" height="110" rx="3" fill="#64748B"/><text x="692" y="109" text-anchor="middle" fill="#334155" font-size="11" font-weight="800">100</text><text x="692" y="244" text-anchor="middle" fill="#475569" font-size="10.5">2023</text>
        <rect x="734" y="94" width="40" height="132" rx="3" fill="#64748B"/><text x="754" y="87" text-anchor="middle" fill="#334155" font-size="11" font-weight="800">120</text><text x="754" y="244" text-anchor="middle" fill="#475569" font-size="10.5">2024</text>
        <rect x="796" y="83" width="40" height="143" rx="3" fill="#475569"/><text x="816" y="76" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">130</text><text x="816" y="244" text-anchor="middle" fill="#475569" font-size="10.5">2025</text>
        <rect x="858" y="80" width="44" height="146" rx="3" fill="#DC2626"/><text x="880" y="72" text-anchor="middle" fill="#DC2626" font-size="13" font-weight="900">132週</text><text x="880" y="244" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="900">2026</text>
        <text x="516" y="272" fill="#475569" font-size="10.5">• 另面對六都地下線路老舊（盤點 18 行政區）與變電所鄰避抗爭</text>
        <text x="516" y="292" fill="#94A3B8" font-size="10">資料來源：Wood Mackenzie、NRECA、IEA</text>
      </svg>`,
      notes: {
        conclusion: '過去只談「蓋多少電廠」，現在真正卡關的是「電送不送得到、變壓器交貨要等 132 週（逾 2.5 年）」。',
        detail: '原圖 Slide 16 精確揭露：南科用地僅佔全國 0.03%，但 2031 負載就高達 4 GW（佔全國 9%），對區域電網形成極端集中壓力。',
        transition: '台電如何用「未來 15 年積體電網」與「CPO 以光代電」化解這場電網考驗？'
      }
    },
    {
      chapter: '未來 15 年積體電網與以光代電（重繪 S19–S21）', duration: '1:10', archetype: '版型 4：連鎖論法',
      title: '未來 15 年新擴建 43 座變電所（南科 3 座 E/S），並推 CPO「以光代電」與國道/蘇花安共構',
      svgCaption: '重繪台電現場 Slides 19–21｜積體電網 KPI × 以光代電 × 環島電網最後一哩路',
      svg: `<svg viewBox="0 0 960 325" class="w-full h-auto"><rect width="960" height="325" rx="12" fill="#F8FAFC"/>
        <!-- Top 4 KPI Strip (Slide 19) -->
        <rect x="20" y="16" width="220" height="66" rx="8" fill="#0B1F3A"/><text x="130" y="42" text-anchor="middle" fill="#93C5FD" font-size="11">新擴建變電所</text><text x="130" y="68" text-anchor="middle" fill="#FBBF24" font-size="22" font-weight="900">+43 所</text>
        <rect x="254" y="16" width="220" height="66" rx="8" fill="#0B1F3A"/><text x="364" y="42" text-anchor="middle" fill="#93C5FD" font-size="11">新建輸電線路</text><text x="364" y="68" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">+1,922 km</text>
        <rect x="488" y="16" width="220" height="66" rx="8" fill="#0B1F3A"/><text x="598" y="42" text-anchor="middle" fill="#93C5FD" font-size="11">新增變電容量</text><text x="598" y="68" text-anchor="middle" fill="#34D399" font-size="22" font-weight="900">+52,450 MVA</text>
        <rect x="722" y="16" width="218" height="66" rx="8" fill="#0B1F3A"/><text x="831" y="42" text-anchor="middle" fill="#93C5FD" font-size="11">建置 STATCOM</text><text x="831" y="68" text-anchor="middle" fill="#FBBF24" font-size="22" font-weight="900">+12 套</text>

        <!-- Bottom Left: CPO & Burn-in-Test (Slide 20) -->
        <rect x="20" y="96" width="454" height="212" rx="10" fill="#fff" stroke="#0F766E" stroke-width="1.8"/>
        <text x="36" y="120" fill="#0F766E" font-size="12.5" font-weight="900">拉近電力傳輸距離｜借鏡 CPO「以光代電」（Slide 20）</text>
        <rect x="34" y="132" width="426" height="44" rx="6" fill="#FEE2E2"/>
        <text x="46" y="150" fill="#991B1B" font-size="11" font-weight="800">✗ 傳統：電廠 ──(電纜長)──▶ AIDC ─(光纖短)─▶ 用戶</text>
        <text x="46" y="167" fill="#7F1D1D" font-size="10.5">靠電力長距離傳輸 ➔ 線損高、成本高、並網慢</text>
        <rect x="34" y="184" width="426" height="44" rx="6" fill="#ECFDF5"/>
        <text x="46" y="202" fill="#065F46" font-size="11" font-weight="800">✓ 新思維：電廠 ─(電纜短)─▶ AIDC ──(光纖長)──▶ 用戶</text>
        <text x="46" y="219" fill="#047857" font-size="10.5">最佳案例：彰濱（資料中心＋綠能）與移轉封測「燒機測試」至電源端</text>
        <text x="36" y="256" fill="#334155" font-size="10.5">• 南科三座 E/S：南科(南)現有、南科二(樹谷臨增設)、南科三(南特新建)</text>
        <text x="36" y="276" fill="#334155" font-size="10.5">• 園區 E/S 興建中：觀園、橫山、高煉、嘉科、沙科（規劃：龍科/銅科/南特）</text>
        <text x="36" y="296" fill="#64748B" font-size="10">43 所組成：11 超高壓 E/S ＋ 20 一次 D/S ＋ 9 345kV ＋ 3 161kV 開閉所</text>

        <!-- Bottom Right: Road-Grid Co-construction (Slide 21) -->
        <rect x="488" y="96" width="452" height="212" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <text x="504" y="120" fill="#1D4ED8" font-size="12.5" font-weight="900">道路－電網共構 × 共同管道整合（Slide 21）</text>
        <rect x="504" y="134" width="420" height="42" rx="6" fill="#EFF6FF"/>
        <text x="516" y="152" fill="#1E3A8A" font-size="11" font-weight="800">研議中｜龍科三期電網與高速公路共構</text>
        <text x="516" y="168" fill="#475569" font-size="10.5">都市計畫前瞻預留線路及變電所空間，加速路證核發</text>
        <rect x="504" y="184" width="420" height="42" rx="6" fill="#EFF6FF"/>
        <text x="516" y="202" fill="#1E3A8A" font-size="11" font-weight="800">2030 年｜大南方新矽谷 S 廊道（國道 8 號橋樑附掛管線）</text>
        <text x="516" y="218" fill="#475569" font-size="10.5">同步推動水(W)、電(E)、瓦斯(G)、電信(T) 共同管道</text>
        <rect x="504" y="234" width="420" height="58" rx="6" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="516" y="254" fill="#B45309" font-size="11.5" font-weight="900">2032 年｜完成環島電網「最後一哩路」</text>
        <text x="516" y="274" fill="#334155" font-size="10.5">蘇花安共構 161 kV「和仁 — 立霧 S/Y — 勝安/花港」，串通花東</text>
      </svg>`,
      notes: {
        conclusion: '台電提出極具創意的「以光代電」與「拆解高耗能製程（如半導體 Burn-in-Test 燒機測試移至彰濱電源端）」概念。',
        detail: '2032 年藉蘇花安完成和仁至花港 161kV 線路後，台灣環島電網最後一哩路將正式閉合。',
        transition: '最後看第四部「電力是國力也是城市競爭力」：新加坡/韓國/荷蘭經驗與美國 4 州否決資料中心的警示。'
      }
    },
    {
      chapter: '國際城市整合與美國 4 州警示（重繪 S23–S27）', duration: '1:10', archetype: '版型 6：對立論法',
      title: '美國 AIDC 不再想蓋就能蓋（俄州砍 8 成、維州 8:0 否決），台灣每度電須靠「四方合力」',
      svgCaption: '重繪台電現場 Slides 23, 24, 27｜美國四州否決警示 vs 一度電背後的四方合力',
      svg: `<svg viewBox="0 0 960 320" class="w-full h-auto"><rect width="960" height="320" rx="12" fill="#F8FAFC"/>
        <!-- Left: US 4-State Reality Check (Slide 24) -->
        <rect x="20" y="16" width="520" height="288" rx="10" fill="#fff" stroke="#DC2626" stroke-width="1.8"/>
        <rect x="20" y="16" width="520" height="34" rx="10" fill="#991B1B"/>
        <text x="36" y="38" fill="#fff" font-size="12" font-weight="800">美國 AI 資料中心不再想蓋就能蓋（Slide 24 原圖案例）</text>
        <g font-size="11">
          <rect x="34" y="60" width="492" height="44" rx="6" fill="#FEF2F2"/><text x="46" y="78" fill="#991B1B" font-weight="900">1. 使用者付費（俄州 AEP Ohio, 2026/3）</text><text x="46" y="96" fill="#334155">要求先承諾付費，申請量從 30 GW 驟降至 5.6 GW（實質簽約）</text>
          <rect x="34" y="112" width="492" height="44" rx="6" fill="#FEF2F2"/><text x="46" y="130" fill="#991B1B" font-weight="900">2. 土地管制（維州 Prince William, 2026/7）</text><text x="46" y="148" fill="#334155">全球最密集資料中心區，郡議會 8:0 一致否決 2,000 英畝開發案</text>
          <rect x="34" y="164" width="492" height="44" rx="6" fill="#FEF2F2"/><text x="46" y="182" fill="#991B1B" font-weight="900">3. 跨黨共識（德州, 2026/11）</text><text x="46" y="200" fill="#334155">共和黨現任州長下令稽核暫停，民主黨新任州長亦主張延續暫停立法</text>
          <rect x="34" y="216" width="492" height="44" rx="6" fill="#FEF2F2"/><text x="46" y="234" fill="#991B1B" font-weight="900">4. 地方公投（期中選舉, 2026/11）</text><text x="46" y="252" fill="#334155">近 40 個城鎮公投幾乎全數限制資料中心，反映民眾強烈電費疑慮</text>
        </g>
        <rect x="34" y="268" width="492" height="26" rx="5" fill="#0B1F3A"/>
        <text x="280" y="285" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="800">結論：電送不送得到、成本誰負擔，決定資料中心能否落地！</text>

        <!-- Right: 4-Party Hub (Slide 27) -->
        <rect x="556" y="16" width="384" height="288" rx="10" fill="#0B1F3A"/>
        <text x="748" y="44" text-anchor="middle" fill="#FBBF24" font-size="13" font-weight="900">一度電的背後，是四方合力（Slide 27）</text>
        <circle cx="748" cy="176" r="52" fill="#1D4ED8" stroke="#FBBF24" stroke-width="3"/>
        <text x="748" y="172" text-anchor="middle" fill="#fff" font-size="12" font-weight="900">國力與城市</text>
        <text x="748" y="190" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">競爭力</text>

        <rect x="572" y="64" width="150" height="58" rx="8" fill="#0F766E"/><text x="647" y="86" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">政府政策</text><text x="647" y="106" text-anchor="middle" fill="#A7F3D0" font-size="10">電力納入國土規劃</text>
        <rect x="774" y="64" width="150" height="58" rx="8" fill="#B45309"/><text x="849" y="86" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">社會支持</text><text x="849" y="106" text-anchor="middle" fill="#FDE68A" font-size="10">全民支持電力建設</text>
        <rect x="572" y="230" width="150" height="58" rx="8" fill="#1E40AF"/><text x="647" y="252" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="900">電力產業</text><text x="647" y="272" text-anchor="middle" fill="#BFDBFE" font-size="10">穩供電與技術創新</text>
        <rect x="774" y="230" width="150" height="58" rx="8" fill="#D97706"/><text x="849" y="252" text-anchor="middle" fill="#0B1F3A" font-size="11.5" font-weight="900">用戶合作</text><text x="849" y="272" text-anchor="middle" fill="#FEF3C7" font-size="10">配合選址與節能用電</text>
      </svg>`,
      notes: {
        conclusion: '協和環評走了 7 年才過，說明電力建設絕非台電一家之事，必須借鏡新加坡共同管道、韓國京畿道道路共構與荷蘭電網熱點圖。',
        detail: '這對台灣 AIDC 與園區開發商也是極大提醒：選址靠近電源端、自建儲能不衝擊民生電價，才是順利拿到核供函的唯一王道。',
        transition: '最後一頁彙整台電場次的事實查核與進金生團隊應抓緊的商業切入點。'
      }
    },
    {
      chapter: '事實查核與進金生團隊行動', duration: '1:00', archetype: '品質保證＋行動收斂',
      title: '變壓器 132 週交期與 AIDC 選址紅線，為進金生開啟「園區微電網＋SST＋表後儲能」黃金窗口',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-5 text-xs">
          <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
            <div class="font-black text-mckNavy text-sm">本場次事實查核與 ASR 校正紀錄</div>
            <p class="text-slate-600 font-mono text-[11px] leading-relaxed">
              • <b>單位校正：</b>轉錄「3884萬瓦 / 260萬瓦 / 26億港」➔ <b>3,884 萬瓩 / 260 萬瓩 / 26 GW</b><br/>
              • <b>南科 vs 新加坡脈絡：</b>原圖 S16/19 標示南科 2031 負載將逾 <b>4 GW</b>（口語提 1.8GW），對比新加坡全國峰值 ~8.6GW，單一園區佔比驚人<br/>
              • <b>重電廠商：</b>轉錄「華晨電機 / 40電機」➔ <b>華城電機 / 士林電機</b><br/>
              • <b>核三核定：</b>確認 2026/3/27 送審、9/24 核安會完成計畫書審查，後續仍須完成西屋 18–24 個月自主安檢
            </p>
          </div>
          <div class="p-5 rounded-xl bg-amber-50 border-2 border-amber-500 space-y-2.5">
            <div class="font-black text-amber-900 text-sm">進金生能源團隊三大商機切入點</div>
            <p class="text-slate-700">1. <b>化解 132 週變壓器瓶頸：</b>提前佈局國產重電夥伴與固態變壓器 (SST)／表後儲能方案，縮短客戶等電時間。</p>
            <p class="text-slate-700">2. <b>鎖定彰濱與中南部專區：</b>順應台電「彰濱資料中心＋綠能」與南科 3 座 E/S 擴張，卡位高密度園區 EPC 與光儲合一。</p>
            <p class="text-slate-700">3. <b>對接「用戶合作」定位：</b>幫大型用戶做選址評估、需量管理與節能，讓客戶更快拿到台電核供函。</p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '台電已把未來 15 年的變電所座標與瓶頸全部攤牌，進金生應直接沿著「觀園/橫山/高煉/嘉科/沙科/南科/彰濱」佈局業務。',
        detail: '建議接著切換至「專題四：工研院劉志文所長」，看技術端如何用 SOFC、800VDC 與愛迪生獎散熱突圍。',
        transition: '專題講座三 15 分鐘深度簡報完畢，感謝聆聽！'
      }
    }
  ]
});
