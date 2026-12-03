// 場次 4：專題講座四 劉志文／工研院綠能與環境研究所所長（15 分鐘 12 頁・SVG 完整重繪現場 9 張工研院投影片）
window.initMcKinsey15MinDeck({
  slug: '20261202-s4-liu',
  kicker: '1.4.1 台灣研討會｜2026/12/02 專題講座四・工研院綠能與環境研究所所長 劉志文',
  title: '綠色算力・永續能源（15 分鐘深度簡報＋現場 9 張工研院投影片 SVG 完整重繪）',
  speaker: '劉志文／工研院綠能與環境研究所所長',
  slides: [
    {
      chapter: '執行封面', duration: '1:00', archetype: 'SCQA 執行摘要', isCover: true,
      title: '工研院劉志文所長：化解 AI 電力四大極限與 290 億度低碳缺口，啟動「發儲網用捕」五維突破',
      bodyHtml: `
        <div class="bg-gradient-to-br from-[#0B1F3A] via-[#0F3D3E] to-[#115E59] text-white p-8 md:p-12">
          <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-5">
            <span>2026/12/02 專題講座四｜15 分鐘深度版</span>
            <span>•</span>
            <span>完整重繪現場 9 張工研院投影片（Slides 3–13）＋技術影片精華</span>
          </div>
          <h2 class="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            綠色算力・永續能源<br/>
            <span class="text-amber-400">劉志文／工研院綠能與環境研究所所長</span>
          </h2>
          <p class="text-slate-200 text-sm md:text-base leading-relaxed max-w-3xl mb-8">
            從 Stanford HAI 5,817 億美元 AI 投資、Rubin 晶片 2.3kW vs 人腦 20W 物理極限、北部電網僅 6% 送電、2035 低碳電力缺口 150–290 億度，一路推導至 SOFC 40m² 就地供電、綠氨三港、三齒輪系統與「發儲網用捕」五維黑科技。
          </p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-teal-200">2025 全球 AI 投資</div><div class="text-2xl font-black text-amber-300 mt-1">$5,817 億</div><div class="text-[11px] text-slate-300">Stanford HAI 2026 AI Index</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-teal-200">北部電網已送電比</div><div class="text-2xl font-black text-rose-300 mt-1">僅約 6%</div><div class="text-[11px] text-slate-300">申請 4,758 / 送電 303.5 MW</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-teal-200">2035 低碳電力缺口</div><div class="text-2xl font-black text-amber-300 mt-1">150–290億度</div><div class="text-[11px] text-slate-300">佔總電力配比約 7%</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-teal-200">SOFC 空間密度優勢</div><div class="text-2xl font-black text-emerald-300 mt-1">40 m²/MW</div><div class="text-[11px] text-slate-300">僅為太陽能 10,000m² 之 1/250</div></div>
          </div>
        </div>
      `,
      notes: {
        conclusion: '綠色算力與永續能源是「水幫魚、魚幫水」的正向循環；面對挑戰選擇解決，挑戰就會成為電力系統現代化的催化劑。',
        detail: '本場次忠實重繪工研院現場全部 9 張投影片，並補上 ChatGPT 推出年份（2022）與愛迪生銀獎之事實查核。',
        transition: '先看第一張重繪圖：2013–2025 全球 AI 投資爆發與各產業導入熱力圖（Slide 3）。'
      }
    },
    {
      chapter: 'AI 產業化與產業 AI 化（重繪 S3）', duration: '1:10', archetype: '版型 1：一對一論法',
      title: '2025 全球企業 AI 投資飆升至 5,817 億美元（2013 的 40 倍），全產業導入已成不可逆基建',
      svgCaption: '重繪工研院現場 Slide 3｜Global Corporate AI Investment (2013–2025) & 行業導入重點',
      svg: `<svg viewBox="0 0 960 315" class="w-full h-auto"><rect width="960" height="315" rx="12" fill="#F8FAFC"/>
        <!-- Left Bar Chart: 2013-2025 Investment -->
        <rect x="20" y="16" width="540" height="282" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="36" y="40" fill="#0B1F3A" font-size="12.5" font-weight="900">AI 產業化｜全球企業 AI 投資總額 (億美元, Stanford HAI 2026)</text>
        <line x1="55" y1="246" x2="540" y2="246" stroke="#94A3B8"/>
        <!-- 13 bars (scale: 0.30px per $1B, base y=246) -->
        <g text-anchor="middle" font-size="8.5">
          <rect x="64" y="241" width="24" height="5" fill="#0F766E"/><text x="76" y="260" fill="#64748B">13</text>
          <rect x="100" y="240" width="24" height="6" fill="#0F766E"/><text x="112" y="260" fill="#64748B">14</text>
          <rect x="136" y="238" width="24" height="8" fill="#0F766E"/><text x="148" y="260" fill="#64748B">15</text>
          <rect x="172" y="235" width="24" height="11" fill="#0F766E"/><text x="184" y="260" fill="#64748B">16</text>
          <rect x="208" y="230" width="24" height="16" fill="#0F766E"/><text x="220" y="224" fill="#475569">54</text><text x="220" y="260" fill="#64748B">17</text>
          <rect x="244" y="222" width="24" height="24" fill="#0F766E"/><text x="256" y="216" fill="#475569">80</text><text x="256" y="260" fill="#64748B">18</text>
          <rect x="280" y="215" width="24" height="31" fill="#0F766E"/><text x="292" y="209" fill="#475569">103</text><text x="292" y="260" fill="#64748B">19</text>
          <rect x="316" y="179" width="24" height="67" fill="#1D4ED8"/><text x="328" y="173" fill="#1E3A8A" font-weight="700">222</text><text x="328" y="260" fill="#64748B">20</text>
          <rect x="352" y="138" width="24" height="108" fill="#1D4ED8"/><text x="364" y="132" fill="#1E3A8A" font-weight="700">361</text><text x="364" y="260" fill="#64748B">21</text>
          <rect x="388" y="170" width="24" height="76" fill="#64748B"/><text x="400" y="164" fill="#475569">253</text><text x="400" y="260" fill="#64748B">22</text>
          <rect x="424" y="186" width="24" height="60" fill="#64748B"/><text x="436" y="180" fill="#475569">201</text><text x="436" y="260" fill="#64748B">23</text>
          <rect x="460" y="170" width="24" height="76" fill="#1D4ED8"/><text x="472" y="164" fill="#1E3A8A" font-weight="700">253</text><text x="472" y="260" fill="#64748B">24</text>
          <rect x="496" y="72" width="32" height="174" rx="3" fill="#D97706"/><text x="512" y="64" fill="#B45309" font-size="11.5" font-weight="900">5,817億</text><text x="512" y="260" fill="#B45309" font-weight="900">2025</text>
        </g>
        <text x="36" y="284" fill="#64748B" font-size="10">單位：億美元（2025 精確值 581.69B，較 2024 年倍增逾 2.3 倍）</text>

        <!-- Right: Industry AI Adoption Highlights (McKinsey Survey 2025) -->
        <rect x="576" y="16" width="364" height="282" rx="10" fill="#0B1F3A"/>
        <text x="594" y="42" fill="#FBBF24" font-size="12.5" font-weight="900">產業 AI 化｜McKinsey 2025 導入熱點</text>
        <g font-size="11">
          <text x="594" y="72" fill="#E2E8F0" font-weight="700">科技業 — IT 部門導入率</text><rect x="594" y="78" width="218" height="14" rx="3" fill="#38BDF8"/><text x="820" y="90" fill="#38BDF8" font-weight="900">66%</text>
          <text x="594" y="112" fill="#E2E8F0" font-weight="700">專業服務 — 知識管理導入率</text><rect x="594" y="118" width="191" height="14" rx="3" fill="#34D399"/><text x="793" y="130" fill="#34D399" font-weight="900">58%</text>
          <text x="594" y="152" fill="#E2E8F0" font-weight="700">消費零售 — 行銷業務導入率</text><rect x="594" y="158" width="188" height="14" rx="3" fill="#FBBF24"/><text x="790" y="170" fill="#FBBF24" font-weight="900">57%</text>
          <text x="594" y="192" fill="#E2E8F0" font-weight="700">能源與材料 — IT / 知識管理</text><rect x="594" y="198" width="122" height="14" rx="3" fill="#A78BFA"/><text x="724" y="210" fill="#C4B5FD" font-weight="900">37% / 33%</text>
        </g>
        <rect x="594" y="226" width="328" height="56" rx="8" fill="#1E293B"/>
        <text x="608" y="248" fill="#FBBF24" font-size="11" font-weight="800">劉所長觀點：AI 不會泡沫化</text>
        <text x="608" y="268" fill="#CBD5E1" font-size="10.5">百工百業與個人對 AI 依賴加深，長期成長不可逆</text>
      </svg>`,
      notes: {
        conclusion: 'AI 投資在 2025 年暴衝至 5,817 億美元，速度遠超汽車、PC 與智慧手機時代，能源基建必須立刻跟上。',
        detail: '註：劉所長口語提及「2017 Transformer、2018 ChatGPT」，經查證 ChatGPT 係於 2022/11 推出（2018 為 GPT-1），已於事實查核註明。',
        transition: '如此龐大的算力投資，對全球資料中心與台灣電力系統造成哪四大物理衝擊？'
      }
    },
    {
      chapter: '全球用電倍增與四大挑戰（重繪 S4–S6）', duration: '1:10', archetype: '版型 2：並列論法',
      title: '全球資料中心 2030 用電翻倍至 950 TWh；台灣海島電網面臨「大、快、慢、缺」四大挑戰',
      svgCaption: '重繪工研院現場 Slides 4, 6｜IEA 全球資料中心用電預測與台灣四大挑戰',
      svg: `<svg viewBox="0 0 960 315" class="w-full h-auto"><rect width="960" height="315" rx="12" fill="#F8FAFC"/>
        <!-- Top Row: 4 Challenge Cards (Slide 6) -->
        <rect x="20" y="16" width="222" height="142" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <text x="34" y="40" fill="#1D4ED8" font-size="11.5" font-weight="900">問題一｜單案用電大</text>
        <text x="34" y="76" fill="#0B1F3A" font-size="24" font-weight="900">30–50 MW</text>
        <text x="34" y="100" fill="#475569" font-size="10.5">單一 AIDC 申請起跳容量</text>
        <text x="34" y="118" fill="#1D4ED8" font-size="10.5" font-weight="700">大型可達 100–200 MW</text>
        <text x="34" y="142" fill="#64748B" font-size="10">跳脫將重創系統穩定度</text>

        <rect x="253" y="16" width="222" height="142" rx="10" fill="#fff" stroke="#D97706" stroke-width="1.8"/>
        <text x="267" y="40" fill="#B45309" font-size="11.5" font-weight="900">問題二｜負載變動快</text>
        <text x="267" y="76" fill="#0B1F3A" font-size="24" font-weight="900">MW 級瞬變</text>
        <text x="267" y="100" fill="#475569" font-size="10.5">GPU 同步啟停劇烈起伏</text>
        <text x="267" y="118" fill="#B45309" font-size="10.5" font-weight="700">海島慣量低・頻偏風險高</text>
        <text x="267" y="142" fill="#64748B" font-size="10">須 HVDC 精準穩壓至 1V</text>

        <rect x="486" y="16" width="222" height="142" rx="10" fill="#fff" stroke="#DC2626" stroke-width="1.8"/>
        <text x="500" y="40" fill="#DC2626" font-size="11.5" font-weight="900">問題三｜併網慢</text>
        <text x="500" y="76" fill="#DC2626" font-size="24" font-weight="900">303.5 MW</text>
        <text x="500" y="100" fill="#475569" font-size="10.5">已送電契約（僅佔 6%！）</text>
        <text x="500" y="118" fill="#0F172A" font-size="10.5" font-weight="700">申請 4,758 / 同意 3,033</text>
        <text x="500" y="142" fill="#64748B" font-size="10">北部飽和・桃園以北停核</text>

        <rect x="719" y="16" width="221" height="142" rx="10" fill="#fff" stroke="#0F766E" stroke-width="1.8"/>
        <text x="733" y="40" fill="#0F766E" font-size="11.5" font-weight="900">問題四｜低碳電力不足</text>
        <text x="733" y="76" fill="#0F766E" font-size="22" font-weight="900">150–300 億度</text>
        <text x="733" y="100" fill="#475569" font-size="10.5">2035 年低碳電力缺口</text>
        <text x="733" y="118" fill="#0F766E" font-size="10.5" font-weight="700">再生能源外須另找低碳源</text>
        <text x="733" y="142" fill="#64748B" font-size="10">受 NDC 3.0 與 CBAM 夾擊</text>

        <!-- Bottom: Rubin vs Human Brain + IEA Banner -->
        <rect x="20" y="174" width="920" height="124" rx="10" fill="#0B1F3A"/>
        <text x="42" y="204" fill="#FBBF24" font-size="13" font-weight="900">物理極限對照｜NVIDIA Rubin (10×10cm・3,300 億電晶體・2,300W) vs 生物人腦 (860 億神經元・僅 20W)</text>
        <text x="42" y="232" fill="#E2E8F0" font-size="12">• AI 晶片功耗為生物人腦 115 倍，且仍無法創造「人權」等新抽象觀念；晶片電晶體數較早期 Intel 486 (120 萬顆) 暴增 30 萬倍。</text>
        <text x="42" y="260" fill="#34D399" font-size="12" font-weight="800">• IEA 預估全球資料中心用電：2024 年 415 TWh ➔ 2025 年 485 TWh（已超台灣年用電）➔ 2030 年 950 TWh（佔全球 3%）。</text>
      </svg>`,
      notes: {
        conclusion: '海島電網沒有歐洲大陸的跨國聯網緩衝，面對 MW 級 GPU 瞬變與 30–200 MW 巨量負載格外考驗電力電子技術。',
        detail: 'Rubin 晶片 3,360 億電晶體與 2.3kW 級功耗已通過上網查核驗證。',
        transition: '接著重繪現場最震撼的兩張數據圖：北部電網 6% 送電落差（Slide 7）與 2035 低碳電力缺口公式（Slide 8）。'
      }
    },
    {
      chapter: '輸配電超載與 2035 缺口公式（重繪 S7–S8）', duration: '1:15', archetype: '版型 6：對立論法',
      title: '單案負載超配電線 10 倍、7 成核可案逾期；2035 低碳電力模型精算缺口達 150–290 億度',
      svgCaption: '重繪工研院現場 Slides 7–8｜輸配電 10 倍超載落差 × 2035 低碳電力缺口公式與配比',
      svg: `<svg viewBox="0 0 960 335" class="w-full h-auto"><rect width="960" height="335" rx="12" fill="#F8FAFC"/>
        <!-- Left: Slide 7 Grid Gap -->
        <rect x="20" y="16" width="445" height="302" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="36" y="42" fill="#0B1F3A" font-size="12.5" font-weight="900">輸配電雙重矛盾（Slide 7）</text>
        <text x="36" y="68" fill="#475569" font-size="11" font-weight="700">1. 單點負載超過 22.8kV 配電線 10 倍以上：</text>
        <rect x="36" y="76" width="42" height="18" rx="3" fill="#16A34A"/><text x="86" y="89" fill="#15803D" font-size="11" font-weight="800">22.8kV 配電線：約 20 MW</text>
        <rect x="36" y="100" width="340" height="18" rx="3" fill="#1D4ED8"/><text x="384" y="113" fill="#1D4ED8" font-size="11" font-weight="800">100–200 MW</text>

        <text x="36" y="146" fill="#475569" font-size="11" font-weight="700">2. 北部電網申請 vs 實際送電落差（僅 6%）：</text>
        <rect x="36" y="156" width="380" height="20" rx="4" fill="#1D4ED8"/><text x="46" y="170" fill="#fff" font-size="10.5" font-weight="800">累計申請：4,758 MW</text>
        <rect x="36" y="182" width="242" height="20" rx="4" fill="#0F766E"/><text x="46" y="196" fill="#fff" font-size="10.5" font-weight="800">台電同意：3,033 MW</text>
        <rect x="36" y="208" width="26" height="20" rx="4" fill="#DC2626"/><text x="70" y="222" fill="#DC2626" font-size="11" font-weight="900">已送電契約：303.5 MW（僅約 6%！）</text>

        <rect x="36" y="242" width="412" height="62" rx="8" fill="#0F3D3E"/>
        <text x="50" y="264" fill="#FBBF24" font-size="11" font-weight="800">三大結構警訊：161kV 單案上限 ~225 MW</text>
        <text x="50" y="286" fill="#E2E8F0" font-size="10.5">• 桃園以北 5MW+ 暫停核准｜約 7 成已核可案逾期未申請</text>

        <!-- Right: Slide 8 Low-Carbon Formula -->
        <rect x="480" y="16" width="460" height="302" rx="10" fill="#fff" stroke="#0F766E" stroke-width="1.8"/>
        <text x="498" y="42" fill="#0F766E" font-size="12.5" font-weight="900">2035 低碳電力缺口精算模型（Slide 8）</text>
        <div/>
        <rect x="496" y="56" width="205" height="58" rx="8" fill="#EFF6FF"/><text x="598" y="76" text-anchor="middle" fill="#475569" font-size="10.5">2035 全國總用電量</text><text x="598" y="100" text-anchor="middle" fill="#1E3A8A" font-size="15" font-weight="900">3,621~3,992 億度</text>
        <rect x="716" y="56" width="208" height="58" rx="8" fill="#ECFDF5"/><text x="820" y="76" text-anchor="middle" fill="#475569" font-size="10.5">低碳電力需求</text><text x="820" y="100" text-anchor="middle" fill="#065F46" font-size="15" font-weight="900">1,150~1,440 億度</text>

        <!-- 2035 Power Mix Bar -->
        <text x="496" y="138" fill="#0F172A" font-size="11" font-weight="800">2035 電力配比結構（情境二：年增 3.5%）：</text>
        <rect x="496" y="148" width="154" height="28" rx="4" fill="#15803D"/><text x="573" y="166" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">低碳電力 36%</text>
        <rect x="650" y="148" width="244" height="28" fill="#475569"/><text x="772" y="166" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">傳統火力 57%</text>
        <rect x="894" y="148" width="30" height="28" rx="4" fill="#F59E0B"/><text x="909" y="166" text-anchor="middle" fill="#0B1F3A" font-size="10" font-weight="900">7%</text>

        <!-- Equation Box -->
        <rect x="496" y="192" width="428" height="112" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.8"/>
        <text x="510" y="216" fill="#92400E" font-size="11.5" font-weight="900">工研院綠能所精算公式：</text>
        <text x="510" y="238" fill="#0F172A" font-size="11" font-weight="700">需補足低碳電力 ＝ 發電端 1,570 億度 － 再生能源發電量</text>
        <text x="510" y="258" fill="#475569" font-size="10.5">（NDC 3.0 目標 1,280 億度；綠能所 MACC 模型 1,420 億度）</text>
        <text x="510" y="286" fill="#B45309" font-size="15" font-weight="900">＝ 150 ~ 290 億度低碳電力缺口！</text>
      </svg>`,
      notes: {
        conclusion: '工研院精算揭開一個關鍵現實：即使再生能源按進度走，2035 年仍有 150–290 億度低碳電力缺口，必須靠多元低碳燃料與 CCUS 補齊。',
        detail: '約 7 成已核可 AIDC 逾期未申請，也反映業者過度樂觀卡位、融資變動造成台電預測難度大增。',
        transition: '針對「併網慢」與「低碳缺口」兩大痛點，工研院提出哪兩套系統解方？（Slides 10–11）'
      }
    },
    {
      chapter: '解方：併網慢與多元低碳燃料（重繪 S10–S11）', duration: '1:10', archetype: '版型 2：並列論法',
      title: '克服海纜與電力路徑錯位：擴電網＋SOFC 40m² 自建電＋活用台中/麥寮/高雄三港 60 萬噸氨儲槽',
      svgCaption: '重繪工研院現場 Slides 10–11｜地理路徑不匹配解方 × 台灣三大氨進口港區布局',
      svg: `<svg viewBox="0 0 960 315" class="w-full h-auto"><rect width="960" height="315" rx="12" fill="#F8FAFC"/>
        <!-- Left: Slide 10 Grid Slow Solution -->
        <rect x="20" y="16" width="450" height="282" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <text x="36" y="42" fill="#1D4ED8" font-size="12.5" font-weight="900">併網慢三大解方（Slide 10）</text>
        <rect x="36" y="56" width="418" height="44" rx="6" fill="#EFF6FF"/><text x="48" y="75" fill="#1E3A8A" font-size="11.5" font-weight="900">1. 擴充電網：設資料中心專區、北士科臨時變電所應急</text><text x="48" y="92" fill="#475569" font-size="10.5">彌合「海纜/光纜登陸點（北）」與「電網充裕區（中南）」錯位</text>
        <rect x="36" y="108" width="418" height="62" rx="6" fill="#ECFDF5"/><text x="48" y="128" fill="#065F46" font-size="11.5" font-weight="900">2. 資料中心自建低碳電力（SOFC / 氨 / 甲醇 / SMR）</text><text x="48" y="146" fill="#334155" font-size="10.5">• 1MW SOFC 僅需 40 m²（光電需 10,000 m²，佔地差 250 倍）</text><text x="48" y="162" fill="#334155" font-size="10.5">• 效率 50–60%、噪音 &lt;65dB（燃氣渦輪效率 30%、80dB 易遭抗議）</text>
        <rect x="36" y="178" width="418" height="46" rx="6" fill="#FFFBEB"/><text x="48" y="198" fill="#92400E" font-size="11.5" font-weight="900">3. 修訂《再生能源條例》與《電業法》</text><text x="48" y="216" fill="#475569" font-size="10.5">定義低碳燃料、發給低碳電憑證（增價值），開放低碳電轉供與直供</text>
        <text x="36" y="252" fill="#0F172A" font-size="11" font-weight="800">市場活絡關鍵：降成本（連結國際供應鏈）＋增價值（低碳憑證）</text>
        <text x="36" y="274" fill="#64748B" font-size="10.5">天然氣每度排碳 ~300g，須加碳捕捉降至 &lt;50g 方符合國際低碳標準</text>

        <!-- Right: Slide 11 Low Carbon Fuel & 3 Ports -->
        <rect x="490" y="16" width="450" height="282" rx="10" fill="#0B1F3A"/>
        <text x="508" y="42" fill="#FBBF24" font-size="12.5" font-weight="900">低碳燃料多元化 × 台灣三大氨進口港區（Slide 11）</text>
        <text x="508" y="68" fill="#CBD5E1" font-size="11">台灣既有三港年進口 60 萬噸灰氨，改造儲槽可速轉綠氨/甲醇供應鏈：</text>

        <rect x="508" y="84" width="414" height="46" rx="8" fill="#1E293B" stroke="#38BDF8"/>
        <text x="524" y="104" fill="#38BDF8" font-size="12" font-weight="900">⚓ 1. 台中港（台肥等）</text>
        <text x="524" y="122" fill="#E2E8F0" font-size="10.5">中部供應與儲轉節點，改造既有 LPG/化學品儲槽</text>

        <rect x="508" y="138" width="414" height="46" rx="8" fill="#1E293B" stroke="#34D399"/>
        <text x="524" y="158" fill="#34D399" font-size="12" font-weight="900">⚓ 2. 麥寮工業港（台塑）</text>
        <text x="524" y="176" fill="#E2E8F0" font-size="10.5">工業專港，大宗低碳燃料產業導入支點</text>

        <rect x="508" y="192" width="414" height="46" rx="8" fill="#1E293B" stroke="#FBBF24"/>
        <text x="524" y="212" fill="#FBBF24" font-size="12" font-weight="900">⚓ 3. 高雄港（中石化等）</text>
        <text x="524" y="230" fill="#E2E8F0" font-size="10.5">南部樞紐，直銜工業聚落與南部電力需求</text>

        <text x="508" y="264" fill="#34D399" font-size="11" font-weight="800">▶ 同步建立國際接軌低碳氨／合成燃料驗證標準，分散地緣風險</text>
      </svg>`,
      notes: {
        conclusion: 'SOFC 燃料電池（40m²/MW、低噪音）與三港 60 萬噸既有機制轉綠氨，是台灣最務實的去瓶頸雙招。',
        detail: '劉所長強調「沒有減碳憑證就沒有買家」，唯有透過修法賦予低碳電環境價值，市場才會活絡。',
        transition: '接下來看工研院現場最後兩張系統大圖：三齒輪韌性系統（Slide 12）與五維技術布局（Slide 13 + 技術影片）。'
      }
    },
    {
      chapter: '三齒輪系統與五維技術（重繪 S12–S13）', duration: '1:15', archetype: '版型 3：結合論法',
      title: '以「多元發電 × 智慧負載 × 電力交易六能平台」連動，並以工研院五維黑科技全面落地',
      svgCaption: '重繪工研院現場 Slides 12–13｜三齒輪多元韌性低碳電力系統 × 五維技術成果',
      svg: `<svg viewBox="0 0 960 330" class="w-full h-auto"><rect width="960" height="330" rx="12" fill="#F8FAFC"/>
        <!-- Top 3 Interlocking Gears (Slide 12) -->
        <rect x="20" y="14" width="920" height="148" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <text x="36" y="36" fill="#0B1F3A" font-size="12" font-weight="900">多元韌性低碳電力系統三齒輪架構（Slide 12）</text>
        <circle cx="170" cy="96" r="46" fill="#1E3A8A"/><text x="170" y="84" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-weight="800">可調度低碳</text><text x="170" y="100" text-anchor="middle" fill="#fff" font-size="9.5">燃氣/氫/氨/沼氣</text><text x="170" y="114" text-anchor="middle" fill="#BFDBFE" font-size="9.5">合成氣/核能</text>
        <text x="242" y="101" text-anchor="middle" fill="#0B1F3A" font-size="16" font-weight="900">⇄</text>
        <circle cx="315" cy="96" r="46" fill="#0F766E"/><text x="315" y="86" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-weight="800">再生能源</text><text x="315" y="102" text-anchor="middle" fill="#fff" font-size="9.5">太陽能・風電</text><text x="315" y="116" text-anchor="middle" fill="#A7F3D0" font-size="9.5">地熱・水力</text>
        <text x="387" y="101" text-anchor="middle" fill="#0B1F3A" font-size="16" font-weight="900">⇄</text>
        <circle cx="460" cy="96" r="46" fill="#15803D"/><text x="460" y="84" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-weight="800">智慧負載端</text><text x="460" y="100" text-anchor="middle" fill="#fff" font-size="9.5">深度節能・DR</text><text x="460" y="114" text-anchor="middle" fill="#DCFCE7" font-size="9.5">儲能・VPP/微電網</text>

        <!-- Right 6-Stage Platform -->
        <rect x="530" y="34" width="394" height="114" rx="8" fill="#0B1F3A"/>
        <text x="546" y="56" fill="#FBBF24" font-size="11.5" font-weight="800">底層中樞｜智慧電網管理系統 ✕ 電力交易市場</text>
        <text x="546" y="82" fill="#E2E8F0" font-size="11">① 即時監控 ➔ ② 智慧調度 ➔ ③ 預測分析</text>
        <text x="546" y="106" fill="#34D399" font-size="11">④ 市場交易 ➔ ⑤ 資源整合 ➔ ⑥ 資安防護</text>
        <text x="546" y="132" fill="#93C5FD" font-size="10.5">以 AI 算力排程削峰填谷，將巨量負載轉為電網彈性</text>

        <!-- Bottom 5 Tech Pillars (Slide 13 + Video) -->
        <rect x="20" y="174" width="176" height="140" rx="8" fill="#15803D"/><text x="108" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">發｜多元綠能</text>
        <text x="30" y="218" fill="#fff" font-size="10">• 銀包銅減銀・背接觸</text><text x="30" y="236" fill="#fff" font-size="10">• 鈣鈦礦/矽疊層 37%</text><text x="30" y="254" fill="#fff" font-size="10">• 藍鯨號地熱・波浪能</text><text x="30" y="272" fill="#DCFCE7" font-size="10">• SOFC 就地供機櫃</text>

        <rect x="206" y="174" width="176" height="140" rx="8" fill="#1D4ED8"/><text x="294" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">儲｜科技儲能</text>
        <text x="216" y="218" fill="#fff" font-size="10">• 釩液流長時儲能</text><text x="216" y="236" fill="#fff" font-size="10">  (功率與容量解耦)</text><text x="216" y="254" fill="#fff" font-size="10">• 陰離子交換膜產氫</text><text x="216" y="272" fill="#DBEAFE" font-size="10">• 鈷/氧化鈰氨裂解氫</text>

        <rect x="392" y="174" width="176" height="140" rx="8" fill="#334155"/><text x="480" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">網｜強韌電網</text>
        <text x="402" y="218" fill="#fff" font-size="10">• 800V 直流進機櫃</text><text x="402" y="236" fill="#fff" font-size="10">• 研發固態變壓器 SST</text><text x="402" y="254" fill="#fff" font-size="10">• 虛擬電廠集中調度</text><text x="402" y="272" fill="#E2E8F0" font-size="10">• 冷鏈離峰預冷移峰</text>

        <rect x="578" y="174" width="176" height="140" rx="8" fill="#0B1F3A"/><text x="666" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">用｜深度節能</text>
        <text x="588" y="218" fill="#34D399" font-size="10" font-weight="800">★ 2026 愛迪生銀獎：</text><text x="588" y="236" fill="#fff" font-size="10">  熱虹吸/兩相流冷板</text><text x="588" y="254" fill="#fff" font-size="10">• 磁浮無油冰水機</text><text x="588" y="272" fill="#CBD5E1" font-size="10">• AI 預警壓縮機喘振</text>

        <rect x="764" y="174" width="176" height="140" rx="8" fill="#4D7C0F"/><text x="852" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="900">捕｜碳捕捉封存</text>
        <text x="774" y="218" fill="#fff" font-size="10">• 固態胺尾氣捕碳</text><text x="774" y="236" fill="#FEF08A" font-size="10" font-weight="800">• 正與台達合作加裝</text><text x="774" y="254" fill="#fff" font-size="10">  於 SOFC 尾端捕碳</text><text x="774" y="272" fill="#ECFCCB" font-size="10">• 大地電磁法測碳團</text>
      </svg>`,
      notes: {
        conclusion: '工研院技術影片展示了台灣自主研發的完整拼圖——從 37% 疊層光電、釩液流、800V SST、愛迪生銀獎散熱到與台達合作的固態胺捕碳。',
        detail: '原語音轉錄將「固態胺 (Solid Amine)」誤記為「固態氨」，本頁已依現場 Slide 13 原圖完全校正。',
        transition: '最後一頁總結本場事實查核與對進金生能源的技術合作商機。'
      }
    },
    {
      chapter: '事實查核與進金生技術對接', duration: '1:00', archetype: '品質保證＋行動收斂',
      title: '對接工研院 800VDC / 離峰預冷 / 固態胺與 SOFC 技術，打造進金生差異化 AIDC 解方',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-5 text-xs">
          <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
            <div class="font-black text-mckNavy text-sm">本場次事實查核與 ASR 校正紀錄</div>
            <p class="text-slate-600 font-mono text-[11px] leading-relaxed">
              • <b>年代校正：</b>Transformer 為 2017 年，但 OpenAI 推出 ChatGPT 係 <b>2022/11</b>（非口誤之 2018）<br/>
              • <b>獲獎驗證：</b>工研院綠能所「3D 鋁製微流道熱虹吸散熱器」確獲 <b>2026 美國愛迪生獎銀牌獎</b>（解熱 1,500–1,600W）<br/>
              • <b>專有名詞校正：</b>「58717億元」➔ <b>5,817 億美元</b>｜「西貝」➔ <b>CBAM</b>｜「固態氨（捕碳）」➔ <b>固態胺</b>｜「魯病晶片」➔ <b>NVIDIA Rubin</b>
            </p>
          </div>
          <div class="p-5 rounded-xl bg-teal-50 border-2 border-teal-600 space-y-2.5">
            <div class="font-black text-teal-900 text-sm">進金生能源可與工研院對接之三大商機</div>
            <p class="text-slate-700">1. <b>800V DC 與 SST 預研：</b>銜接 RE+ 26 趨勢，評估與工研院/台達合作次世代直流微電網與 AIDC 供電架構。</p>
            <p class="text-slate-700">2. <b>冷鏈離峰預冷＋磁浮冰水機：</b>將「離峰儲冷」與儲能結合，為食品冷鏈與廠辦創造低成本需量反應收益。</p>
            <p class="text-slate-700">3. <b>高密度都會機房 SOFC 備援：</b>針對桃園以北 5MW+ 併網卡關客戶，評估導入 SOFC＋捕碳就地發電方案。</p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '工研院已點出 2035 年前最具爆發力的技術賽道，進金生可透過產研合作搶先將實驗室技術轉為商業工程實績。',
        detail: '接著請切換最後一場「專題五：永豐餘葉惠青董事長」，看傳統大廠如何把自發電、生質能、表後儲能與電巴 VPP 全部做成真金白銀！',
        transition: '專題講座四 15 分鐘深度簡報完畢，感謝聆聽！'
      }
    }
  ]
});
