// 7 張高解析、零雜訊麥肯錫風格重繪與原創 SVG 圖表
window.SEMINAR_DECK_SVGS = {
  // SVG 01: SCQA 金字塔架構圖 (結合論法)
  pyramidSkeleton: () => `
    <svg viewBox="0 0 960 400" class="w-full h-auto" role="img" aria-label="麥肯錫金字塔架構圖">
      <defs>
        <marker id="arrUp" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,8 L4,0 L8,8 z" fill="#64748B"/>
        </marker>
      </defs>
      <rect width="960" height="400" rx="12" fill="#F8FAFC"/>
      <!-- Top Apex: Governing Thought -->
      <rect x="130" y="18" width="700" height="68" rx="10" fill="#0B1F3A"/>
      <text x="480" y="43" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="800" letter-spacing="1.5">GOVERNING THOUGHT｜核心結論</text>
      <text x="480" y="67" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="800">台灣須以「26GW 電源 × 電網直供 × 5MW AIDC 審查 × 企業自發儲能」承接 AI 算力國力紅利</text>

      <!-- Connectors -->
      <line x1="200" y1="115" x2="360" y2="88" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="480" y1="115" x2="480" y2="88" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="760" y1="115" x2="600" y2="88" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3"/>

      <!-- Middle Tier: 3 Pillars -->
      <rect x="30" y="116" width="285" height="118" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2"/>
      <rect x="30" y="116" width="285" height="28" rx="10" fill="#1D4ED8"/>
      <text x="172" y="135" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">支柱一｜政策與需求定調（Slides 3–5）</text>
      <text x="46" y="164" fill="#0F172A" font-size="12" font-weight="700">• 經濟部／能源署：GDP 13.28% 創 48 年新高</text>
      <text x="46" y="184" fill="#334155" font-size="11.5">• 10 年用電年增 1.7%→2.5%（3,621 億度）</text>
      <text x="46" y="204" fill="#334155" font-size="11.5">• 5MW AIDC PUE≤1.3/1.4＋表後儲能 50 億</text>
      <text x="46" y="223" fill="#B45309" font-size="11" font-weight="700">▶ 法規轉向：能管法第 10 條新建大戶必裝</text>

      <rect x="337" y="116" width="286" height="118" rx="10" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
      <rect x="337" y="116" width="286" height="28" rx="10" fill="#0F766E"/>
      <text x="480" y="135" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">支柱二｜基建瓶頸與技術（Slides 6–9）</text>
      <text x="353" y="164" fill="#0F172A" font-size="12" font-weight="700">• 台電／工研院：26GW 燃氣＋核三安檢</text>
      <text x="353" y="184" fill="#334155" font-size="11.5">• 瓶頸：變壓器 132 週、北部送電僅 6%</text>
      <text x="353" y="204" fill="#334155" font-size="11.5">• 2035 低碳缺口 150–290 億度（須氨/捕碳）</text>
      <text x="353" y="223" fill="#0F766E" font-size="11" font-weight="700">▶ 五維突破：SOFC 40m² / 800V / 愛迪生散熱</text>

      <rect x="645" y="116" width="285" height="118" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
      <rect x="645" y="116" width="285" height="28" rx="10" fill="#D97706"/>
      <text x="787" y="135" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">支柱三｜企業雙軸實戰（Slides 10–12）</text>
      <text x="661" y="164" fill="#0F172A" font-size="12" font-weight="700">• 台達／永豐餘：AI 賦能與微電網韌性</text>
      <text x="661" y="184" fill="#334155" font-size="11.5">• 台達：數位分身工時 -70%、PUE 1.29</text>
      <text x="661" y="204" fill="#334155" font-size="11.5">• 永豐餘：自發 177MW、木質素 43MW</text>
      <text x="661" y="223" fill="#B45309" font-size="11" font-weight="700">▶ VPP 實證：降契約 1,000kW＋電巴 V2G</text>

      <!-- Bottom Tier: Fact-Check + Action -->
      <rect x="30" y="264" width="438" height="112" rx="10" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
      <text x="50" y="290" fill="#1E3A8A" font-size="13" font-weight="800">層級四｜上網事實查核與 ASR 轉錄校正（Slide 13）</text>
      <text x="50" y="313" fill="#334155" font-size="11.5">• 查證主計總處 13.28%、核三 3/27→9/24 審查時程、日本 GX 9 區 10 據點</text>
      <text x="50" y="333" fill="#334155" font-size="11.5">• 校正講者/轉錄誤差：ChatGPT 2022（非 2018）、台達 SBTi 2017（非 27 年）</text>
      <text x="50" y="353" fill="#1D4ED8" font-size="11.5" font-weight="700">• 校正 15+ 處語音同音字：美水→中油、7天共生→汽電共生、固態氨→固態胺</text>

      <rect x="492" y="264" width="438" height="112" rx="10" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1.5"/>
      <text x="512" y="290" fill="#92400E" font-size="13" font-weight="800">層級五｜進金生能源團隊落地戰略（Slide 14）</text>
      <text x="512" y="313" fill="#334155" font-size="11.5">• ACT-01：表後儲能 50 億補助＋能管法 5MW 新擴建大戶專案開發</text>
      <text x="512" y="333" fill="#334155" font-size="11.5">• ACT-02：AIDC PUE 檢核顧問＋800VDC/備援發電整合工程方案</text>
      <text x="512" y="353" fill="#B45309" font-size="11.5" font-weight="700">• ACT-03/04：類 Energy-Q 基線 AI O&amp;M ＋園區防災微電網/VPP 聚合</text>
    </svg>
  `,

  // SVG 02: 重繪原圖 - 台灣用電成長上修與半導體/全球 AIDC 需求爆發 (一對一論法)
  gdpAndLoadGrowth: () => `
    <svg viewBox="0 0 960 350" class="w-full h-auto" role="img" aria-label="重繪：台灣用電成長與半導體 AI 需求預測">
      <rect width="960" height="350" rx="12" fill="#F8FAFC"/>
      <!-- Left Chart: Taiwan Total Electricity Demand (2025 -> 2035) -->
      <rect x="20" y="20" width="295" height="310" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="38" y="46" fill="#0B1F3A" font-size="13" font-weight="800">1. 台灣總用電十年預測（億度）</text>
      <text x="38" y="64" fill="#64748B" font-size="11">GDP 13.28% 帶動年增率由 1.7%→2.5%</text>
      <!-- Bars -->
      <line x1="45" y1="265" x2="290" y2="265" stroke="#CBD5E1" stroke-width="1.5"/>
      <!-- 2025 -->
      <rect x="65" y="158" width="52" height="107" rx="4" fill="#94A3B8"/>
      <text x="91" y="150" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">2,830</text>
      <text x="91" y="284" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">2025 實績</text>
      <!-- 2035 能源署 -->
      <rect x="142" y="128" width="52" height="137" rx="4" fill="#1D4ED8"/>
      <text x="168" y="120" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="800">3,621</text>
      <text x="168" y="284" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">2035 (+2.5%)</text>
      <!-- 2035 工研院高推估 -->
      <rect x="219" y="114" width="52" height="151" rx="4" fill="#D97706"/>
      <text x="245" y="106" text-anchor="middle" fill="#B45309" font-size="12" font-weight="800">3,992</text>
      <text x="245" y="284" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">高情境 (+3.5%)</text>
      <text x="38" y="312" fill="#475569" font-size="10.5">每年平均多吃掉約 75 億度電（高於日 1.1%、韓 2.0%）</text>

      <!-- Middle Chart: Semiconductor Electricity Share -->
      <rect x="332" y="20" width="296" height="310" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="350" y="46" fill="#0B1F3A" font-size="13" font-weight="800">2. 半導體產業用電十年翻倍（台電估）</text>
      <text x="350" y="64" fill="#64748B" font-size="11">佔全國用電由 18% 跳升至 30%（每 3 度佔 1 度）</text>
      <line x1="355" y1="265" x2="605" y2="265" stroke="#CBD5E1" stroke-width="1.5"/>
      <!-- 2026 -->
      <rect x="372" y="187" width="55" height="78" rx="4" fill="#94A3B8"/>
      <text x="399" y="179" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">520 億度</text>
      <text x="399" y="218" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">18%</text>
      <text x="399" y="284" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">2026 (7GW)</text>
      <!-- 2030 -->
      <rect x="452" y="145" width="55" height="120" rx="4" fill="#1D4ED8"/>
      <text x="479" y="137" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="800">800 億度</text>
      <text x="479" y="284" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">2030 (10.7GW)</text>
      <!-- 2035 -->
      <rect x="532" y="100" width="55" height="165" rx="4" fill="#D97706"/>
      <text x="559" y="92" text-anchor="middle" fill="#B45309" font-size="12" font-weight="800">1,100 億度</text>
      <text x="559" y="150" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">30%</text>
      <text x="559" y="284" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">2035 (14.6GW)</text>
      <text x="350" y="312" fill="#B45309" font-size="10.5" font-weight="700">2.1 倍成長：涵蓋晶圓製造、記憶體與先進封裝</text>

      <!-- Right Chart: Global AIDC Growth (IEA) -->
      <rect x="645" y="20" width="295" height="310" rx="10" fill="#0B1F3A"/>
      <text x="663" y="46" fill="#FBBF24" font-size="13" font-weight="800">3. 全球 AIDC 用電 5 年翻倍（TWh）</text>
      <text x="663" y="64" fill="#CBD5E1" font-size="11">IEA 預估年增率 15%–17%</text>
      <line x1="670" y1="245" x2="915" y2="245" stroke="#334155" stroke-width="1.5"/>
      <!-- 2025 -->
      <rect x="700" y="172" width="66" height="73" rx="4" fill="#64748B"/>
      <text x="733" y="164" text-anchor="middle" fill="#E2E8F0" font-size="13" font-weight="800">485 TWh</text>
      <text x="733" y="264" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="700">2025 全球</text>
      <!-- 2030 -->
      <rect x="815" y="102" width="66" height="143" rx="4" fill="#F59E0B"/>
      <text x="848" y="94" text-anchor="middle" fill="#FBBF24" font-size="13" font-weight="800">950 TWh</text>
      <text x="848" y="264" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="700">2030 全球 (3%)</text>
      <rect x="663" y="280" width="259" height="36" rx="6" fill="#1E293B"/>
      <text x="792" y="302" text-anchor="middle" fill="#93C5FD" font-size="11" font-weight="700">註：2025 全球資料中心已超越台灣全年 (~300 TWh)</text>
    </svg>
  `,

  // SVG 03: 重繪原圖 - 國際 AIDC 五維政策矩陣與台灣 5MW 審查 (麥肯錫論法)
  intlPolicyAndTaiwanAIDC: () => `
    <svg viewBox="0 0 960 360" class="w-full h-auto" role="img" aria-label="國際 AIDC 政策五維對照與台灣審查基準">
      <rect width="960" height="360" rx="12" fill="#F8FAFC"/>
      <!-- Header Row -->
      <rect x="20" y="18" width="920" height="36" rx="8" fill="#0B1F3A"/>
      <text x="85" y="40" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="800">治理維度</text>
      <text x="275" y="40" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">美・日・澳（電源與區位協調）</text>
      <text x="530" y="40" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">歐・德・韓・星（能效與綠電強制）</text>
      <text x="795" y="40" text-anchor="middle" fill="#34D399" font-size="12" font-weight="800">台灣現行 5MW+ 規範與對策</text>

      <!-- Row 1: Location -->
      <rect x="20" y="60" width="920" height="54" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="20" y="60" width="130" height="54" rx="6" fill="#EFF6FF"/>
      <text x="85" y="91" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="800">1. 區位引導</text>
      <text x="165" y="83" fill="#0F172A" font-size="11.5" font-weight="700">日本：GX 戰略區 9 區 10 據點（排除東京/大阪）</text>
      <text x="165" y="101" fill="#475569" font-size="11">Watt-Bit 整合電力與通訊；美 FERC 電源協同</text>
      <text x="425" y="83" fill="#0F172A" font-size="11.5" font-weight="700">英國：AI 成長區整合供電；韓 10MW+ 系統評估</text>
      <text x="425" y="101" fill="#475569" font-size="11">避免都會電網塞車與配電過載</text>
      <text x="685" y="83" fill="#047857" font-size="11.5" font-weight="800">引導至中南部綠電/電網充裕區</text>
      <text x="685" y="101" fill="#475569" font-size="11">桃園以北暫停核供 5MW+ 新案</text>

      <!-- Row 2: PUE Efficiency -->
      <rect x="20" y="120" width="920" height="54" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="20" y="120" width="130" height="54" rx="6" fill="#EFF6FF"/>
      <text x="85" y="151" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="800">2. 能源效率 PUE</text>
      <text x="165" y="143" fill="#0F172A" font-size="11.5" font-weight="700">單一機櫃耗電達 1 MW（vs 家庭 20 kW = 50:1）</text>
      <text x="165" y="161" fill="#475569" font-size="11">澳洲 2026/9 公布大型 DC 強制標準草案</text>
      <text x="425" y="143" fill="#0F172A" font-size="11.5" font-weight="700">德國：新設 DC PUE ≤ 1.2（歐洲最新達 1.15）</text>
      <text x="425" y="161" fill="#475569" font-size="11">歐盟要求 500 kW 以上強制申報能源績效</text>
      <text x="685" y="143" fill="#B45309" font-size="11.5" font-weight="800">超大型 PUE ≤ 1.3｜主機代管 ≤ 1.4</text>
      <text x="685" y="161" fill="#475569" font-size="11">5MW+ 先期審查七大節能項目（滾動加嚴）</text>

      <!-- Row 3: Low Carbon -->
      <rect x="20" y="180" width="920" height="54" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="20" y="180" width="130" height="54" rx="6" fill="#EFF6FF"/>
      <text x="85" y="211" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="800">3. 低碳與儲能</text>
      <text x="165" y="203" fill="#0F172A" font-size="11.5" font-weight="700">澳洲：強制搭配潔淨電力＋儲能＋需量調整</text>
      <text x="165" y="221" fill="#475569" font-size="11">美國多州要求配合燃氣/核能與儲能調度</text>
      <text x="425" y="203" fill="#0F172A" font-size="11.5" font-weight="700">德國：2027 年起資料中心 100% 使用綠能</text>
      <text x="425" y="221" fill="#475569" font-size="11">憑藉歐洲跨國大電網平衡日照與風力</text>
      <text x="685" y="203" fill="#047857" font-size="11.5" font-weight="800">表後儲能 50 億補助（500 萬/MWh）</text>
      <text x="685" y="221" fill="#475569" font-size="11">能管法第 10 條：5MW+ 新建強制自發或儲能</text>

      <!-- Row 4: Cost Allocation -->
      <rect x="20" y="240" width="920" height="54" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="20" y="240" width="130" height="54" rx="6" fill="#EFF6FF"/>
      <text x="85" y="271" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="800">4. 成本分攤</text>
      <text x="165" y="263" fill="#0F172A" font-size="11.5" font-weight="700">美國：電價保護承諾（不轉嫁一般民生電價）</text>
      <text x="165" y="281" fill="#475569" font-size="11">加拿大：大型 DC 須自負必要電網升級成本</text>
      <text x="425" y="263" fill="#0F172A" font-size="11.5" font-weight="700">各國檢討專線費與電網公平性原則</text>
      <text x="425" y="281" fill="#475569" font-size="11">防止企業投資轉移海外導致國營電網呆帳</text>
      <text x="685" y="263" fill="#0F172A" font-size="11.5" font-weight="700">台電滾動檢討電網分攤與專區專線</text>
      <text x="685" y="281" fill="#475569" font-size="11">核供總量 1,618 MW（新增 922 MW）</text>

      <!-- Row 5: Industrial Benefit -->
      <rect x="20" y="300" width="920" height="46" rx="6" fill="#FFFBEB" stroke="#FCD34D"/>
      <rect x="20" y="300" width="130" height="46" rx="6" fill="#FEF3C7"/>
      <text x="85" y="328" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">5. 產業效益</text>
      <text x="165" y="328" fill="#0F172A" font-size="11.5" font-weight="700">英國・日本：AI 園區強制綁定地方就業與投資</text>
      <text x="425" y="328" fill="#0F172A" font-size="11.5" font-weight="700">新加坡：依產業經濟貢獻度核配用電容量</text>
      <text x="685" y="328" fill="#B45309" font-size="11.5" font-weight="800">2026 新增審查：投資、就業、供應鏈與資安韌性</text>
    </svg>
  `,

  // SVG 04: 重繪原圖 - 26GW 電源佈局 vs 電網設備瓶頸 (並列+對立論法)
  powerSupplyAndGridBottleneck: () => `
    <svg viewBox="0 0 960 355" class="w-full h-auto" role="img" aria-label="電源 26GW 布局與電網瓶頸對照圖">
      <rect width="960" height="355" rx="12" fill="#F8FAFC"/>
      <!-- Left Card: 26GW Power Supply -->
      <rect x="20" y="18" width="450" height="320" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <rect x="20" y="18" width="450" height="38" rx="10" fill="#0B1F3A"/>
      <text x="40" y="42" fill="#FBBF24" font-size="13" font-weight="800">電源端｜2026–2035 新增 26 GW 燃氣＋綠能目標</text>

      <!-- Gas Stacked Bar -->
      <text x="40" y="80" fill="#0F172A" font-size="12" font-weight="800">大型燃氣複循環新增 26 GW（25 部機組，在建 9.3GW 全球第 7）</text>
      <rect x="40" y="92" width="287" height="28" rx="4" fill="#1D4ED8"/>
      <text x="183" y="110" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800">台電 18.2 GW（18 部：協和/通霄/台中/興達/大林）</text>
      <rect x="331" y="92" width="121" height="28" rx="4" fill="#0EA5E9"/>
      <text x="391" y="110" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">IPP 7.8 GW（國光/麥寮）</text>
      <text x="40" y="138" fill="#047857" font-size="11" font-weight="700">✓ 2026 年底前 4 部共 5.2 GW 先上線（供電增 10%+），2031 後備轉率 > 20%</text>

      <!-- Renewables Table -->
      <text x="40" y="168" fill="#0F172A" font-size="12" font-weight="800">再生能源國家目標（2030 → 2035）與核三選項</text>
      <rect x="40" y="178" width="410" height="106" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="55" y="198" fill="#475569" font-size="11" font-weight="700">離岸風電：現 517 座 &gt;5GW → 2030: 10.97 GW → 2035: 18.41 GW</text>
      <text x="55" y="218" fill="#475569" font-size="11" font-weight="700">太陽光電：現 16.3GW（屋頂&gt;10GW）→ 2030: 31.2 GW → 2035: 35.02 GW</text>
      <text x="55" y="238" fill="#475569" font-size="11" font-weight="700">地熱／水力：2035 地熱 0.45 GW、水力 2.18 GW（含光明抽蓄）</text>
      <text x="55" y="260" fill="#1D4ED8" font-size="11" font-weight="800">核三再運轉：2026/3/27 送審、9/24 完成核安會審查＋西屋 18–24 個月安檢</text>

      <rect x="40" y="294" width="410" height="32" rx="6" fill="#ECFDF5"/>
      <text x="245" y="314" text-anchor="middle" fill="#065F46" font-size="11.5" font-weight="800">2030 / 2035 備用容量留設 6.6 GW / 11.1 GW（電源供應充足）</text>

      <!-- Right Card: Grid Bottlenecks -->
      <rect x="490" y="18" width="450" height="320" rx="10" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
      <rect x="490" y="18" width="450" height="38" rx="10" fill="#B45309"/>
      <text x="510" y="42" fill="#FFFFFF" font-size="13" font-weight="800">電網端｜「水庫有水但水管太小」三大結構瓶頸</text>

      <!-- Bottleneck 1: Transformer Lead Time -->
      <text x="510" y="80" fill="#0F172A" font-size="12" font-weight="800">瓶頸 1｜全球電力變壓器交期暴增 8.8 倍（華城/士電滿載）</text>
      <text x="510" y="103" fill="#64748B" font-size="11" font-weight="700">過去交期</text>
      <rect x="575" y="91" width="42" height="16" rx="3" fill="#94A3B8"/>
      <text x="625" y="103" fill="#475569" font-size="11" font-weight="800">15 週</text>
      <text x="510" y="127" fill="#B45309" font-size="11" font-weight="800">現在交期</text>
      <rect x="575" y="115" width="315" height="18" rx="3" fill="#D97706"/>
      <text x="896" y="128" fill="#B45309" font-size="11.5" font-weight="900">132 週</text>

      <!-- Bottleneck 2: Northern Grid Saturation -->
      <text x="510" y="160" fill="#0F172A" font-size="12" font-weight="800">瓶頸 2｜北部電網飽和：申請 4,758 MW 僅 6% 實際送電</text>
      <rect x="510" y="170" width="410" height="22" rx="4" fill="#E2E8F0"/>
      <rect x="510" y="170" width="261" height="22" rx="4" fill="#64748B"/>
      <rect x="510" y="170" width="26" height="22" rx="4" fill="#DC2626"/>
      <text x="544" y="185" fill="#FFFFFF" font-size="10.5" font-weight="800">已送電 303.5 MW (6%) ｜ 台電同意 3,033 MW ｜ 申請 4,758 MW</text>
      <text x="510" y="209" fill="#DC2626" font-size="11" font-weight="700">• 22.8kV 饋線僅容 20MW，單一 AIDC 動輒 30–200MW（逾 10 倍）</text>

      <!-- Bottleneck 3: Tainan Science Park Density -->
      <text x="510" y="236" fill="#0F172A" font-size="12" font-weight="800">瓶頸 3｜南科單區 2035 飆 1.8 GW（住宅乒乓球 vs AIDC 鉛球）</text>
      <rect x="510" y="248" width="410" height="78" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
      <text x="526" y="269" fill="#92400E" font-size="11.5" font-weight="800">▶ 台電電網強化投入逾 5,000 億元＋南科蓋 3 座超高壓變電所</text>
      <text x="526" y="289" fill="#334155" font-size="11">• 解方 1：電廠直供工業園區（如興達/南部電廠→南科、台積楠梓廠）</text>
      <text x="526" y="309" fill="#334155" font-size="11">• 解方 2：設立 AIDC 專區靠近電源端，專線集中管理減緩 345kV 主線風險</text>
    </svg>
  `,

  // SVG 05: 重繪原圖 - 工研院 2035 低碳電力缺口與五維技術布局 (結合論法)
  itriFiveDimTech: () => `
    <svg viewBox="0 0 960 365" class="w-full h-auto" role="img" aria-label="工研院 2035 低碳電力缺口與五維技術圖譜">
      <rect width="960" height="365" rx="12" fill="#F8FAFC"/>
      <!-- Top Bar: 2035 Low-Carbon Gap -->
      <rect x="20" y="16" width="920" height="76" rx="10" fill="#0B1F3A"/>
      <text x="40" y="42" fill="#FBBF24" font-size="13" font-weight="800">2035 年低碳電力結構推估（工研院能源經濟模型）</text>
      <text x="40" y="62" fill="#E2E8F0" font-size="11.5">總用電 3,621–3,992 億度｜低碳需求 1,150–1,440 億度｜扣除再生能源與核能後，仍缺 <tspan fill="#FBBF24" font-weight="800">150–290 億度（佔比 7%）</tspan></text>
      <!-- Stacked ratio bar on right -->
      <rect x="570" y="36" width="350" height="28" rx="5" fill="#1E293B"/>
      <rect x="570" y="36" width="126" height="28" rx="5" fill="#10B981"/>
      <text x="633" y="54" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">低碳 36%</text>
      <rect x="696" y="36" width="199" height="28" fill="#64748B"/>
      <text x="795" y="54" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">傳統火力 57%</text>
      <rect x="895" y="36" width="25" height="28" rx="4" fill="#F59E0B"/>
      <text x="907" y="54" text-anchor="middle" fill="#0B1F3A" font-size="10" font-weight="900">7%</text>

      <!-- 5 Dimensions Grid -->
      <!-- 1. 發 -->
      <rect x="20" y="108" width="174" height="240" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>
      <rect x="20" y="108" width="174" height="34" rx="10" fill="#1D4ED8"/>
      <text x="107" y="130" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">① 發｜多元綠能</text>
      <text x="32" y="164" fill="#0F172A" font-size="11.5" font-weight="800">SOFC 就地供電優勢</text>
      <text x="32" y="182" fill="#1D4ED8" font-size="11" font-weight="700">1 MW 僅需 40 m²</text>
      <text x="32" y="198" fill="#64748B" font-size="10.5">（光電需 10,000 m²）</text>
      <text x="32" y="216" fill="#475569" font-size="10.5">噪音 &lt;65dB（燃氣 80dB）</text>
      <line x1="32" y1="228" x2="182" y2="228" stroke="#E2E8F0"/>
      <text x="32" y="246" fill="#334155" font-size="10.5">• 鈣鈦礦/矽疊層 37%</text>
      <text x="32" y="264" fill="#334155" font-size="10.5">• 藍鯨號地熱／波浪能</text>
      <text x="32" y="282" fill="#334155" font-size="10.5">• 綠氨三港（台中/麥寮/高雄）</text>
      <text x="32" y="300" fill="#334155" font-size="10.5">• 年進口 60 萬噸灰氨轉綠</text>
      <text x="32" y="324" fill="#1D4ED8" font-size="10.5" font-weight="700">▶ 修法發給低碳電憑證</text>

      <!-- 2. 儲 -->
      <rect x="206" y="108" width="174" height="240" rx="10" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="206" y="108" width="174" height="34" rx="10" fill="#0F766E"/>
      <text x="293" y="130" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">② 儲｜科技儲能</text>
      <text x="218" y="164" fill="#0F172A" font-size="11.5" font-weight="800">長時儲能與氫氨載體</text>
      <text x="218" y="186" fill="#0F766E" font-size="11" font-weight="700">• 釩液流電池</text>
      <text x="218" y="204" fill="#475569" font-size="10.5">雙槽電解液分離存放，功率與容量解耦，適合長時儲能</text>
      <line x1="218" y1="236" x2="368" y2="236" stroke="#E2E8F0"/>
      <text x="218" y="256" fill="#334155" font-size="10.5">• 陰離子交換膜水電解產氫</text>
      <text x="218" y="276" fill="#334155" font-size="10.5">• 鈷/氧化鈰觸媒氨裂解氫</text>
      <text x="218" y="296" fill="#334155" font-size="10.5">• 電力電子與儲能 EMS 整合</text>
      <text x="218" y="324" fill="#0F766E" font-size="10.5" font-weight="700">▶ 對應離尖峰與頻率穩定</text>

      <!-- 3. 網 -->
      <rect x="392" y="108" width="176" height="240" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
      <rect x="392" y="108" width="176" height="34" rx="10" fill="#D97706"/>
      <text x="480" y="130" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">③ 網｜強韌電網</text>
      <text x="404" y="164" fill="#0F172A" font-size="11.5" font-weight="800">800 VDC 直轉晶片架構</text>
      <text x="404" y="186" fill="#B45309" font-size="11" font-weight="700">• 研發固態變壓器 (SST)</text>
      <text x="404" y="204" fill="#475569" font-size="10.5">800V 直流進機櫃再精準降至 1V 供 AI 晶片，抵抗 MW 級瞬變</text>
      <line x1="404" y1="236" x2="556" y2="236" stroke="#E2E8F0"/>
      <text x="404" y="256" fill="#334155" font-size="10.5">• 虛擬電廠 (VPP) 集中調度</text>
      <text x="404" y="276" fill="#334155" font-size="10.5">• AI 算力排程削峰填谷</text>
      <text x="404" y="296" fill="#334155" font-size="10.5">• 專區/臨時變電所應急</text>
      <text x="404" y="324" fill="#B45309" font-size="10.5" font-weight="700">▶ 化解海島低慣量頻偏風險</text>

      <!-- 4. 用 -->
      <rect x="580" y="108" width="174" height="240" rx="10" fill="#FFFFFF" stroke="#475569" stroke-width="1.8"/>
      <rect x="580" y="108" width="174" height="34" rx="10" fill="#334155"/>
      <text x="667" y="130" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">④ 用｜深度節能</text>
      <text x="592" y="164" fill="#0F172A" font-size="11.5" font-weight="800">2026 美國愛迪生銀獎</text>
      <text x="592" y="186" fill="#1D4ED8" font-size="11" font-weight="700">• 熱虹吸 / 兩相流冷板</text>
      <text x="592" y="204" fill="#475569" font-size="10.5">無泵浦雙相循環，解熱能力突破 1.5–1.6 kW、防漏液</text>
      <line x1="592" y1="236" x2="742" y2="236" stroke="#E2E8F0"/>
      <text x="592" y="256" fill="#334155" font-size="10.5">• 無油磁浮軸承冰水機</text>
      <text x="592" y="276" fill="#334155" font-size="10.5">• AI 喘振預警動態調速</text>
      <text x="592" y="296" fill="#334155" font-size="10.5">• 離峰預冷儲冷轉移尖峰</text>
      <text x="592" y="324" fill="#334155" font-size="10.5" font-weight="700">▶ 降低 PUE 邁向 ≤ 1.15</text>

      <!-- 5. 捕 -->
      <rect x="766" y="108" width="174" height="240" rx="10" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="1.8"/>
      <rect x="766" y="108" width="174" height="34" rx="10" fill="#0B1F3A"/>
      <text x="853" y="130" text-anchor="middle" fill="#FBBF24" font-size="13" font-weight="800">⑤ 捕｜碳捕捉封存</text>
      <text x="778" y="164" fill="#0F172A" font-size="11.5" font-weight="800">固態胺捕碳 × 台達合作</text>
      <text x="778" y="186" fill="#047857" font-size="11" font-weight="700">• SOFC 尾氣捕碳實證</text>
      <text x="778" y="204" fill="#475569" font-size="10.5">於台達天然氣 SOFC 尾端加裝固態胺捕集器（&lt;50g/度）</text>
      <line x1="778" y1="236" x2="928" y2="236" stroke="#E2E8F0"/>
      <text x="778" y="256" fill="#334155" font-size="10.5">• 封存或再利用製合成氣</text>
      <text x="778" y="276" fill="#334155" font-size="10.5">• 大地電磁法監測地下碳團</text>
      <text x="778" y="296" fill="#334155" font-size="10.5">• 銜接台電百萬噸級 CCUS</text>
      <text x="778" y="324" fill="#0B1F3A" font-size="10.5" font-weight="700">▶ 讓燃氣成為無碳基載</text>
    </svg>
  `,

  // SVG 06: 重繪原圖 - 台達「數位轉型 × 能源轉型」四階段閉環 (連鎖論法)
  deltaAiClosedLoop: () => `
    <svg viewBox="0 0 960 330" class="w-full h-auto" role="img" aria-label="台達 AI 賦能減碳四階段閉環">
      <defs>
        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#1D4ED8"/>
        </marker>
      </defs>
      <rect width="960" height="330" rx="12" fill="#F8FAFC"/>
      <!-- 4 Chevron/Flow Cards -->
      <!-- Step 1 -->
      <rect x="20" y="22" width="212" height="196" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>
      <rect x="20" y="22" width="212" height="34" rx="10" fill="#0B1F3A"/>
      <text x="126" y="44" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="800">Step 1｜目標設定與展開</text>
      <text x="34" y="78" fill="#0F172A" font-size="11.5" font-weight="800">AI 數位分身自動拆解目標</text>
      <text x="34" y="98" fill="#475569" font-size="11">• SBTi 2017(2°C)→2022(1.5°C)</text>
      <text x="34" y="116" fill="#475569" font-size="11">• 2030 Scope 1+2 減 90%</text>
      <text x="34" y="134" fill="#475569" font-size="11">• 拆解至 165 據點 / 55 工廠</text>
      <text x="34" y="152" fill="#475569" font-size="11">• 工廠 EI / 建築 EUI / DC PUE</text>
      <rect x="34" y="172" width="184" height="32" rx="6" fill="#EFF6FF"/>
      <text x="126" y="192" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="800">全球再生能源已達 91%</text>

      <line x1="234" y1="120" x2="254" y2="120" stroke="#1D4ED8" stroke-width="2.5" marker-end="url(#arrBlue)"/>

      <!-- Step 2 -->
      <rect x="258" y="22" width="212" height="196" rx="10" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="1.8"/>
      <rect x="258" y="22" width="212" height="34" rx="10" fill="#1D4ED8"/>
      <text x="364" y="44" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">Step 2｜範疇三 AI 診斷</text>
      <text x="272" y="78" fill="#0F172A" font-size="11.5" font-weight="800">80/20 法則鎖定 C1 供應商</text>
      <text x="272" y="98" fill="#475569" font-size="11">• 90% 碳排來自供應鏈 (S3)</text>
      <text x="272" y="116" fill="#475569" font-size="11">• 鎖定佔 80% 碳排之 20% 廠商</text>
      <text x="272" y="134" fill="#475569" font-size="11">• AI 減碳熱點圖一對多評估</text>
      <text x="272" y="152" fill="#475569" font-size="11">• 優先推薦「半年回本」措施</text>
      <rect x="272" y="172" width="184" height="32" rx="6" fill="#EFF6FF"/>
      <text x="364" y="192" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="800">診斷從數天縮短為「幾分鐘」</text>

      <line x1="472" y1="120" x2="492" y2="120" stroke="#1D4ED8" stroke-width="2.5" marker-end="url(#arrBlue)"/>

      <!-- Step 3 -->
      <rect x="496" y="22" width="212" height="196" rx="10" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="496" y="22" width="212" height="34" rx="10" fill="#0F766E"/>
      <text x="602" y="44" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">Step 3｜Energy-Q 基線校準</text>
      <text x="510" y="78" fill="#0F172A" font-size="11.5" font-weight="800">告別吃大鍋飯：ROI 可驗證</text>
      <text x="510" y="98" fill="#475569" font-size="11">• 串接 IoT 電表即時監控能流</text>
      <text x="510" y="116" fill="#475569" font-size="11">• 效率超限亮紅燈＋一句話查詢</text>
      <text x="510" y="134" fill="#475569" font-size="11">• 反測規則自動產出根因報告</text>
      <text x="510" y="152" fill="#475569" font-size="11">• 實測空調改造驗證省 16.6%</text>
      <rect x="510" y="172" width="184" height="32" rx="6" fill="#ECFDF5"/>
      <text x="602" y="192" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">55 廠同平台追蹤取代 Excel</text>

      <line x1="710" y1="120" x2="730" y2="120" stroke="#1D4ED8" stroke-width="2.5" marker-end="url(#arrBlue)"/>

      <!-- Step 4 -->
      <rect x="734" y="22" width="206" height="196" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
      <rect x="734" y="22" width="206" height="34" rx="10" fill="#D97706"/>
      <text x="837" y="44" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">Step 4｜標竿場域水平複製</text>
      <text x="748" y="78" fill="#0F172A" font-size="11.5" font-weight="800">種子團隊＋區域閉環複製</text>
      <text x="748" y="98" fill="#475569" font-size="11">• 吳江廠：五星零碳＋微電網</text>
      <text x="748" y="116" fill="#475569" font-size="11">  綠電 100%、溫室氣體 -54%</text>
      <text x="748" y="134" fill="#475569" font-size="11">• 舊 DC 改造：PUE 1.29 (LEED)</text>
      <text x="748" y="152" fill="#475569" font-size="11">• 全球落地 36 座綠建築</text>
      <rect x="748" y="172" width="178" height="32" rx="6" fill="#FFFBEB"/>
      <text x="837" y="192" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">設施節能 &gt;40%｜整體 &gt;20%</text>

      <!-- Bottom KPI Banner -->
      <rect x="20" y="236" width="920" height="76" rx="10" fill="#0B1F3A"/>
      <text x="44" y="264" fill="#FBBF24" font-size="12" font-weight="800">AI 賦能實戰效益總結（Agentic AI 納入 HR 組織並賦予員工編號）</text>
      <text x="44" y="292" fill="#FFFFFF" font-size="14" font-weight="900">專家人工時 <tspan fill="#34D399">-70%</tspan></text>
      <text x="250" y="292" fill="#FFFFFF" font-size="14" font-weight="900">年度工作坊週期 <tspan fill="#34D399">-33%</tspan><tspan font-size="11" font-weight="500" fill="#CBD5E1"> (8–10 週大幅壓縮)</tspan></text>
      <text x="580" y="292" fill="#FFFFFF" font-size="14" font-weight="900">毛巾擰乾後再挖出 <tspan fill="#FBBF24">+10–20%</tspan><tspan font-size="11" font-weight="500" fill="#CBD5E1"> 可複製節能空間</tspan></text>
    </svg>
  `,

  // SVG 07: 原創/重繪 - 永豐餘 6 階智慧化 & 進金生團隊落地 BCG 2×2 矩陣
  yfyAndTeamMatrix: () => `
    <svg viewBox="0 0 960 360" class="w-full h-auto" role="img" aria-label="永豐餘六階智慧化與進金生團隊 BCG 2x2 落地矩陣">
      <rect width="960" height="360" rx="12" fill="#F8FAFC"/>
      <!-- Left: YFY 6-Step Evolution -->
      <rect x="20" y="18" width="420" height="324" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="20" y="18" width="420" height="36" rx="10" fill="#0F766E"/>
      <text x="230" y="41" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">永豐餘能源韌性實踐：六步從被動用能到 B2G 互動</text>

      <!-- 6 steps staircase -->
      <rect x="36" y="68" width="185" height="40" rx="6" fill="#F1F5F9" stroke="#CBD5E1"/>
      <text x="48" y="85" fill="#0B1F3A" font-size="11" font-weight="800">1. 智慧電表可視化</text>
      <text x="48" y="100" fill="#475569" font-size="10">全廠區即時用能掌握</text>

      <rect x="235" y="68" width="189" height="40" rx="6" fill="#F1F5F9" stroke="#CBD5E1"/>
      <text x="247" y="85" fill="#0B1F3A" font-size="11" font-weight="800">2. 數位設備 AI 調參</text>
      <text x="247" y="100" fill="#475569" font-size="10">溫度/壓力/電流預診</text>

      <rect x="36" y="118" width="185" height="40" rx="6" fill="#EFF6FF" stroke="#BFDBFE"/>
      <text x="48" y="135" fill="#1E3A8A" font-size="11" font-weight="800">3. SCADA 製程連結</text>
      <text x="48" y="150" fill="#475569" font-size="10">能源效率連動生產排程</text>

      <rect x="235" y="118" width="189" height="40" rx="6" fill="#EFF6FF" stroke="#BFDBFE"/>
      <text x="247" y="135" fill="#1E3A8A" font-size="11" font-weight="800">4. EMS 預測與最佳化</text>
      <text x="247" y="150" fill="#475569" font-size="10">跨廠冷熱電平衡最佳化</text>

      <rect x="36" y="168" width="185" height="44" rx="6" fill="#ECFDF5" stroke="#6EE7B7"/>
      <text x="48" y="186" fill="#065F46" font-size="11" font-weight="800">5. 智慧微電網（孤島）</text>
      <text x="48" y="202" fill="#047857" font-size="10">北部廠自發 86%＋台南嘉義 7 座</text>

      <rect x="235" y="168" width="189" height="44" rx="6" fill="#FFFBEB" stroke="#FCD34D"/>
      <text x="247" y="186" fill="#92400E" font-size="11" font-weight="800">6. B2G / VPP 電力服務</text>
      <text x="247" y="202" fill="#B45309" font-size="10">降契約 1,000kW＋電巴 V2G</text>

      <rect x="36" y="226" width="388" height="102" rx="8" fill="#0B1F3A"/>
      <text x="52" y="248" fill="#FBBF24" font-size="11.5" font-weight="800">永豐餘自主發電 177 MW（固・液・氣三態全包）</text>
      <text x="52" y="268" fill="#E2E8F0" font-size="11">• 液態：花蓮木質素 20→43 MW（該廠自用電 &gt;95%）</text>
      <text x="52" y="286" fill="#E2E8F0" font-size="11">• 氣態：沼氣 5.6 MW｜龜山污水廠年發 640 萬度／減碳 7,000 噸</text>
      <text x="52" y="304" fill="#34D399" font-size="11" font-weight="700">• 儲能：台灣首座結合汽電共生表後儲能，瞄準夜尖峰 10 元/度需量反應</text>

      <!-- Right: BCG 2x2 Matrix for Team Strategy -->
      <rect x="460" y="18" width="480" height="324" rx="10" fill="#FFFFFF" stroke="#0B1F3A" stroke-width="1.8"/>
      <rect x="460" y="18" width="480" height="36" rx="10" fill="#0B1F3A"/>
      <text x="700" y="41" text-anchor="middle" fill="#FBBF24" font-size="12.5" font-weight="800">進金生能源｜團隊商機落地 BCG 2×2 優先矩陣</text>

      <!-- Axis Labels -->
      <text x="480" y="188" fill="#475569" font-size="11" font-weight="800" transform="rotate(-90 480 188)" text-anchor="middle">政策強制性／補助槓桿（高 ↑）</text>
      <text x="712" y="330" fill="#475569" font-size="11" font-weight="800" text-anchor="middle">技術成熟度與短期獲利速度（快 →）</text>

      <!-- Quadrant Grid -->
      <!-- Top-Left: Strategic Build -->
      <rect x="500" y="66" width="205" height="120" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
      <text x="512" y="86" fill="#1E3A8A" font-size="11.5" font-weight="800">ACT-02｜AIDC 5MW+ 配套</text>
      <text x="512" y="105" fill="#334155" font-size="10.5">• 結合 PUE≤1.3/1.4 七大檢核</text>
      <text x="512" y="122" fill="#334155" font-size="10.5">• 整併屋頂光電+儲能+800VDC</text>
      <text x="512" y="139" fill="#334155" font-size="10.5">• 應對變壓器 132 週與南部專線</text>
      <text x="512" y="168" fill="#1D4ED8" font-size="10.5" font-weight="800">定位：EPC 3–6 個月卡位指標大案</text>

      <!-- Top-Right: STAR (Highest Priority) -->
      <rect x="715" y="66" width="210" height="120" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.2"/>
      <text x="727" y="86" fill="#B45309" font-size="11.5" font-weight="900">★ ACT-01｜50億表後儲能＋修法</text>
      <text x="727" y="105" fill="#0F172A" font-size="10.5" font-weight="700">• 2026–29 補助 500 萬/MWh</text>
      <text x="727" y="122" fill="#334155" font-size="10.5">• 綁國產電芯＋非紅通訊模組</text>
      <text x="727" y="139" fill="#334155" font-size="10.5">• 能管法第 10 條 5MW+ 強制建置</text>
      <text x="727" y="168" fill="#B45309" font-size="10.5" font-weight="900">定位：Q1 P0 首選！BD 立即掃客</text>

      <!-- Bottom-Left: Medium-Long Term -->
      <rect x="500" y="196" width="205" height="114" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="512" y="216" fill="#475569" font-size="11.5" font-weight="800">ACT-04｜生質微電網與 VPP</text>
      <text x="512" y="235" fill="#475569" font-size="10.5">• 參考台南/嘉義防災微電網標案</text>
      <text x="512" y="252" fill="#475569" font-size="10.5">• 電巴充電＋表後儲能聚合 VPP</text>
      <text x="512" y="269" fill="#475569" font-size="10.5">• 沼氣/生質能跨界綠電轉供</text>
      <text x="512" y="294" fill="#64748B" font-size="10.5" font-weight="700">定位：6–12 個月電力交易布局</text>

      <!-- Bottom-Right: Quick Win -->
      <rect x="715" y="196" width="210" height="114" rx="8" fill="#ECFDF5" stroke="#6EE7B7"/>
      <text x="727" y="216" fill="#065F46" font-size="11.5" font-weight="800">ACT-03｜AI 基線維運升級</text>
      <text x="727" y="235" fill="#334155" font-size="10.5">• 類台達 Energy-Q 動態能耗基線</text>
      <text x="727" y="252" fill="#334155" font-size="10.5">• 半年 Payback 節能診斷報告</text>
      <text x="727" y="269" fill="#334155" font-size="10.5">• 導入現有 O&amp;M 減輕專家工時</text>
      <text x="727" y="294" fill="#047857" font-size="10.5" font-weight="800">定位：Q1 試點，提升 O&amp;M 續約率</text>
    </svg>
  `
};
