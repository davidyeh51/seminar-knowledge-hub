// 場次 1：專題講座一 吳志偉／經濟部能源署署長（15 分鐘 15 頁麥肯錫簡報・完整 SVG 重繪現場 18 張投影片）
window.initMcKinsey15MinDeck({
  slug: '20261202-s1-wu',
  kicker: '1.4.1 台灣研討會｜2026/12/02 專題講座一・經濟部能源署署長 吳志偉',
  title: '因應 AI 產業興起之能源規劃（15 分鐘完整簡報＋現場 18 張投影片 SVG 重繪）',
  speaker: '吳志偉／經濟部能源署署長',
  slides: [
    {
      chapter: '執行封面', duration: '1:00', archetype: 'SCQA 執行摘要', isCover: true,
      title: '能源署吳志偉署長：以「區位引導 × 26GW 電源 × 5,645 億電網 × 5MW AIDC 審查」承接 AI 浪潮',
      bodyHtml: `
        <div class="bg-gradient-to-br from-[#0B1F3A] via-[#132E57] to-[#1E3A8A] text-white p-8 md:p-12">
          <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-5">
            <span>2026/12/02 專題講座一｜15 分鐘深度版</span>
            <span>•</span>
            <span>完整重繪現場 18 張簡報照片（Slides 2–19）為麥肯錫 SVG</span>
          </div>
          <h2 class="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            因應 AI 產業興起之能源規劃<br/>
            <span class="text-amber-400">吳志偉／經濟部能源署署長</span>
          </h2>
          <p class="text-slate-200 text-sm md:text-base leading-relaxed max-w-3xl mb-8">
            依現場五大章節（AI 應用因應 → 電力建設 → 電力低碳化 → 強韌電網儲能 → AIDC 效率）完整重構，精準還原 2025–2035 用電預測、26 GW 燃氣電廠地圖、5,645 億元電網韌性方程式、五大電廠直供七大園區、50 億表後儲能與 5MW AIDC 審查制度。
          </p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">2035 全國用電預測</div><div class="text-2xl font-black text-amber-300 mt-1">3,621 億度</div><div class="text-[11px] text-slate-300">年均 +2.5%（高於日 1.1% 韓 2.0%）</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">2026–35 新增燃氣</div><div class="text-2xl font-black text-white mt-1">26 GW</div><div class="text-[11px] text-slate-300">2030/35 備用 6.6 / 11.1 GW</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">強韌電網十年投資</div><div class="text-2xl font-black text-emerald-300 mt-1">5,645 億</div><div class="text-[11px] text-slate-300">分散 4,379＋強固 1,250＋防衛 16.9</div></div>
            <div class="bg-white/10 border border-white/15 rounded-xl p-4"><div class="text-xs text-blue-200">AIDC 強制審查門檻</div><div class="text-2xl font-black text-amber-300 mt-1">≥ 5 MW</div><div class="text-[11px] text-slate-300">超大型 PUE≤1.3｜代管 ≤1.4</div></div>
          </div>
        </div>
      `,
      notes: {
        conclusion: '吳志偉署長以五層蛋糕理論指出台灣正處晶片與系統風口，最底層「能源」必須扛起算力重擔。',
        detail: '本簡報忠實重繪能源署現場 18 張投影片（原資料夾另誤存 3 張台達開場投影片，已正確歸位至專題二李立仁場次）。',
        transition: '先看第一部分：全球主要國家（英韓德歐澳美加星）如何因應 AI 算力電力衝擊。'
      }
    },
    {
      chapter: '國際五大治理維度（重繪原圖 S2）', duration: '1:05', archetype: '版型 5：麥肯錫論法',
      title: '國際 AI 資料中心政策已由單一能效管理，擴展至「區位、效率、低碳、成本、產業」五維治理',
      svgCaption: '重繪現場投影片 Slide 2｜國際因應 AI 科技發展之作法（五維矩陣）',
      svg: `<svg viewBox="0 0 960 340" class="w-full h-auto"><rect width="960" height="340" rx="12" fill="#F8FAFC"/>
        <g font-family="Noto Sans TC, sans-serif">
          <polygon points="20,16 175,16 198,44 175,72 20,72" fill="#1E293B"/><text x="98" y="49" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">1. 區位布局</text>
          <rect x="206" y="16" width="734" height="56" rx="10" fill="#fff" stroke="#CBD5E1"/>
          <rect x="220" y="25" width="48" height="18" rx="4" fill="#1E3A8A"/><text x="244" y="38" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">英國</text><text x="278" y="38" fill="#0F172A" font-size="12" font-weight="700">AI 成長區整合供電與資料中心布局</text>
          <rect x="220" y="48" width="48" height="18" rx="4" fill="#334155"/><text x="244" y="61" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">韓國</text><text x="278" y="61" fill="#334155" font-size="12">10MW 以上用電計畫須辦理系統影響評估（台灣門檻更嚴為 5MW）</text>

          <polygon points="20,80 175,80 198,108 175,136 20,136" fill="#0F766E"/><text x="98" y="113" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">2. 能源效率</text>
          <rect x="206" y="80" width="734" height="56" rx="10" fill="#fff" stroke="#CBD5E1"/>
          <rect x="220" y="89" width="48" height="18" rx="4" fill="#0F766E"/><text x="244" y="102" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">德國</text><text x="278" y="102" fill="#0F172A" font-size="12" font-weight="700">新設資料中心 PUE ≤ 1.2，既設分階段改善（單櫃 1MW vs 家庭 20kW = 50:1）</text>
          <rect x="220" y="112" width="48" height="18" rx="4" fill="#334155"/><text x="244" y="125" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">歐盟</text><text x="278" y="125" fill="#334155" font-size="12">500kW 以上資料中心須申報能源績效</text>

          <polygon points="20,144 175,144 198,172 175,200 20,200" fill="#15803D"/><text x="98" y="177" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">3. 低碳能源</text>
          <rect x="206" y="144" width="734" height="56" rx="10" fill="#fff" stroke="#CBD5E1"/>
          <rect x="220" y="153" width="48" height="18" rx="4" fill="#15803D"/><text x="244" y="166" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">澳洲</text><text x="278" y="166" fill="#0F172A" font-size="12" font-weight="700">新設資料中心須搭配潔淨電力與儲能</text>
          <rect x="220" y="176" width="48" height="18" rx="4" fill="#334155"/><text x="244" y="189" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">德國</text><text x="278" y="189" fill="#334155" font-size="12">2027 年起資料中心 100% 使用綠能（憑藉歐洲大電網優勢）</text>

          <polygon points="20,208 175,208 198,236 175,264 20,264" fill="#B45309"/><text x="98" y="241" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">4. 成本分攤</text>
          <rect x="206" y="208" width="734" height="56" rx="10" fill="#fff" stroke="#CBD5E1"/>
          <rect x="220" y="217" width="48" height="18" rx="4" fill="#B45309"/><text x="244" y="230" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">美國</text><text x="278" y="230" fill="#0F172A" font-size="12" font-weight="700">電價保護承諾（保護民生電價），企業負擔新增供電成本</text>
          <rect x="220" y="240" width="48" height="18" rx="4" fill="#334155"/><text x="244" y="253" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">加拿大</text><text x="278" y="253" fill="#334155" font-size="12">大型資料中心負擔必要電網升級成本</text>

          <polygon points="20,272 175,272 198,300 175,328 20,328" fill="#1D4ED8"/><text x="98" y="305" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">5. 產業效益</text>
          <rect x="206" y="272" width="734" height="56" rx="10" fill="#FFFBEB" stroke="#F59E0B"/>
          <rect x="220" y="281" width="54" height="18" rx="4" fill="#1D4ED8"/><text x="247" y="294" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">新加坡</text><text x="284" y="294" fill="#0F172A" font-size="12" font-weight="700">依資料中心投資案之產業經濟貢獻核配容量</text>
          <rect x="220" y="304" width="54" height="18" rx="4" fill="#334155"/><text x="247" y="317" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">英國</text><text x="284" y="317" fill="#334155" font-size="12">AI 成長區結合投資、就業與地方發展</text>
        </g></svg>`,
      notes: {
        conclusion: '全球對 AIDC 獎勵雖有，但管制出台速度極快，已全面進入「五維度整合審查」。',
        detail: '署長舉例最新 AI 機櫃單櫃高達 1 MW，而一般家庭配電盤僅 20 kW，落差達 50 倍（1000:20），若不控管效率與成本將嚴重衝擊電網。',
        transition: '接下來用三張對照卡片，深入看美、日、澳三大指標國家的最新 2026 年政策進度。'
      }
    },
    {
      chapter: '美・日・澳三國深度對照（重繪 S3–S5）', duration: '1:10', archetype: '版型 2：並列論法',
      title: '美 FERC 推動六區改革、日本 GX 認定 9 區 10 據點、澳洲擬定大型 DC 強制國標',
      svgCaption: '重繪現場投影片 Slides 3–5｜美國 FERC、日本 GX/Watt-Bit、澳洲國家標準三強對照',
      svg: `<svg viewBox="0 0 960 330" class="w-full h-auto"><rect width="960" height="330" rx="12" fill="#F8FAFC"/>
        <!-- US -->
        <rect x="20" y="16" width="296" height="298" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <rect x="20" y="16" width="296" height="36" rx="10" fill="#0B1F3A"/><text x="168" y="39" text-anchor="middle" fill="#FBBF24" font-size="13" font-weight="800">🇺🇸 美國｜電力系統大型負載改革</text>
        <text x="34" y="72" fill="#1D4ED8" font-size="11" font-weight="800">挑戰：規模大、區域集中、建置快</text>
        <text x="34" y="94" fill="#0F172A" font-size="11" font-weight="700">政策：FERC 2026.6.18 令六區檢討規則</text>
        <rect x="34" y="106" width="268" height="92" rx="6" fill="#EFF6FF"/>
        <text x="44" y="125" fill="#1E3A8A" font-size="11" font-weight="700">• 大型用電申請：檢討資料與需求評估</text>
        <text x="44" y="147" fill="#1E3A8A" font-size="11" font-weight="700">• 電源負載整合：發電與 DC 協同配置</text>
        <text x="44" y="169" fill="#1E3A8A" font-size="11" font-weight="700">• 電網彈性：彈性輸電與替代技術</text>
        <rect x="34" y="208" width="268" height="44" rx="6" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="44" y="227" fill="#B45309" font-size="10.5" font-weight="800">進度 (2026.11.18)：PJM、MISO、</text>
        <text x="44" y="243" fill="#B45309" font-size="10.5" font-weight="800">CAISO 已正式提出改革方案</text>
        <text x="34" y="274" fill="#475569" font-size="10.5">意涵：整合 AI、電源與電網提升可靠度</text>
        <text x="34" y="298" fill="#94A3B8" font-size="10">資料來源：FERC</text>

        <!-- Japan -->
        <rect x="332" y="16" width="296" height="298" rx="10" fill="#fff" stroke="#0F766E" stroke-width="1.8"/>
        <rect x="332" y="16" width="296" height="36" rx="10" fill="#0F766E"/><text x="480" y="39" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">🇯🇵 日本｜GX 戰略區 × Watt-Bit</text>
        <text x="346" y="72" fill="#0F766E" font-size="11" font-weight="800">挑戰：集中都會、電力通訊配置不均</text>
        <text x="346" y="94" fill="#0F172A" font-size="11" font-weight="700">政策：GX 戰略地區＋Watt-Bit 連攜</text>
        <rect x="346" y="106" width="268" height="92" rx="6" fill="#ECFDF5"/>
        <text x="356" y="125" fill="#065F46" font-size="11" font-weight="700">• 區位引導：選定 DC 集聚候選區</text>
        <text x="356" y="147" fill="#065F46" font-size="11" font-weight="700">• 設施整合：電力與通訊整體規劃</text>
        <text x="356" y="169" fill="#065F46" font-size="11" font-weight="700">• 產業帶動：結合地方產業與 GX 投資</text>
        <rect x="346" y="208" width="268" height="44" rx="6" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="356" y="227" fill="#B45309" font-size="10.5" font-weight="800">進度 (2026.11.18)：正式認定首批</text>
        <text x="356" y="243" fill="#B45309" font-size="10.5" font-weight="800">9 地區 10 據點（刻意排除東京/大阪）</text>
        <text x="346" y="274" fill="#475569" font-size="10.5">含北海道、宮城、茨城、福岡、鹿兒島等</text>
        <text x="346" y="298" fill="#94A3B8" font-size="10">資料來源：日本經產省 (METI)</text>

        <!-- Australia -->
        <rect x="644" y="16" width="296" height="298" rx="10" fill="#fff" stroke="#D97706" stroke-width="1.8"/>
        <rect x="644" y="16" width="296" height="36" rx="10" fill="#B45309"/><text x="792" y="39" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">🇦🇺 澳洲｜強制國家標準諮詢草案</text>
        <text x="658" y="72" fill="#B45309" font-size="11" font-weight="800">挑戰：供電、轉型與水資源三重壓力</text>
        <text x="658" y="94" fill="#0F172A" font-size="11" font-weight="700">政策：2026.3 期望 → 9 月強制草案</text>
        <rect x="658" y="106" width="268" height="92" rx="6" fill="#FFFBEB"/>
        <text x="668" y="125" fill="#92400E" font-size="11" font-weight="700">• 潔淨電力：搭配再生能源與儲能</text>
        <text x="668" y="147" fill="#92400E" font-size="11" font-weight="700">• 需求彈性：大型 DC 須具用電調整力</text>
        <text x="668" y="169" fill="#92400E" font-size="11" font-weight="700">• 區位管理：納入電力、水資源與社區</text>
        <rect x="658" y="208" width="268" height="44" rx="6" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="668" y="227" fill="#1E3A8A" font-size="10.5" font-weight="800">進度：10/9 諮詢截止，研擬強制立法</text>
        <text x="668" y="243" fill="#1E3A8A" font-size="10.5">對照：澳洲輸電占比高 vs 台灣發電占比逾半</text>
        <text x="658" y="274" fill="#475569" font-size="10.5">意涵：國家標準整合投資、綠電與水電資源</text>
        <text x="658" y="298" fill="#94A3B8" font-size="10">資料來源：澳洲政府</text>
      </svg>`,
      notes: {
        conclusion: '美日澳雖電網結構不同，但全數走向「強制分散區位＋綁定綠電儲能＋強化電網協調」。',
        detail: '署長現場比較台澳電價結構：台灣一條電線用戶密，發電佔成本一半以上、輸電僅兩成多；澳洲幅員遼闊，輸電成本佔比極高。',
        transition: '回到台灣：能源署針對 AI 科技發展已建立哪五大國內規劃主軸？'
      }
    },
    {
      chapter: '國內五大規劃與我國對策（重繪 S6–S7）', duration: '1:00', archetype: '版型 2：並列論法',
      title: '台灣統籌「區位引導、5MW 能效審查、多元綠能、26GW 電源、產業效益」五大主軸',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-5 text-xs">
          <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5">
            <div class="font-black text-mckNavy text-sm">國內五大規劃支柱（原圖 Slide 6）</div>
            <ul class="space-y-2 text-slate-700">
              <li><b>1. 區位引導與供需：</b>引導至中南部綠電充裕區；2026–2035 年均用電增約 <b>2.5%</b>。</li>
              <li><b>2. 能效與先期審查：</b><b>5MW 以上</b>新設/擴建納入審查，導入最佳可行技術 (BAT)。</li>
              <li><b>3. 多元綠能與低碳：</b>持續推動光電、離岸風電、地熱、水力與低碳燃氣。</li>
              <li><b>4. 電源與電網強韌：</b>2026–2035 新增燃氣 <b>26 GW</b>＋5,645 億電網強韌計畫。</li>
              <li><b>5. 產業效益在地化：</b>2026 新增審查五大面向（投資、就業、供應鏈、AI 生態系、資安）。</li>
            </ul>
          </div>
          <div class="p-5 rounded-xl bg-blue-50 border-2 border-blue-500 space-y-3">
            <div class="font-black text-blue-900 text-sm">我國 AIDC 審查門檻與 PUE 紅線（原圖 Slide 7）</div>
            <div class="grid grid-cols-2 gap-3 text-center">
              <div class="bg-white p-3 rounded-lg border border-blue-200">
                <div class="text-slate-500">超大型（賣 Token）</div>
                <div class="text-2xl font-black text-blue-700">PUE ≤ 1.3</div>
              </div>
              <div class="bg-white p-3 rounded-lg border border-blue-200">
                <div class="text-slate-500">主機代管（租空間）</div>
                <div class="text-2xl font-black text-amber-600">PUE ≤ 1.4</div>
              </div>
            </div>
            <p class="text-slate-700 leading-relaxed">透過《能源使用說明書》審查確認台電供電可行性、自用發電與地方條件，降低長距離電力傳輸損耗，並防範算力輕易外移卻耗盡本土電力資源。</p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '台灣不是消極限電，而是透過 5MW 門檻引導高效、具在地產業貢獻的算力落地中南部。',
        detail: '署長補充歐洲最新資料中心 PUE 已達 1.15，因此台灣的 1.3/1.4 門檻未來也將隨技術進步逐步下修。',
        transition: '接著重繪現場最受關注的圖表之一：未來 10 年（2025–2035）逐年全國用電量預測柱狀圖。'
      }
    },
    {
      chapter: '十年逐年用電預測（重繪原圖 S8）', duration: '1:05', archetype: '版型 1：一對一論法',
      title: '未來 10 年全國用電量由 2,830 億度攀升至 3,621 億度，年增 2.5% 顯著高於日韓',
      svgCaption: '重繪現場投影片 Slide 8｜未來 10 年全國用電量預測結果（2025–2035，單位：億度）',
      svg: `<svg viewBox="0 0 960 310" class="w-full h-auto"><rect width="960" height="310" rx="12" fill="#F8FAFC"/>
        <text x="36" y="34" fill="#0B1F3A" font-size="13" font-weight="800">未來 10 年全國用電量預測結果（資料來源：114 年度全國電力資源供需報告）</text>
        <!-- Y-axis grid (2500 to 3700 -> y=240 to y=60, 15px per 100億度) -->
        <line x1="65" y1="240" x2="730" y2="240" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="65" y1="180" x2="730" y2="180" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <line x1="65" y1="120" x2="730" y2="120" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <line x1="65" y1="60" x2="730" y2="60" stroke="#E2E8F0" stroke-dasharray="3 3"/>
        <text x="58" y="244" text-anchor="end" fill="#64748B" font-size="10">2,500</text>
        <text x="58" y="184" text-anchor="end" fill="#64748B" font-size="10">2,900</text>
        <text x="58" y="124" text-anchor="end" fill="#64748B" font-size="10">3,300</text>
        <text x="58" y="64" text-anchor="end" fill="#64748B" font-size="10">3,700</text>
        <!-- 11 exact bars: (val-2500)*0.15 -->
        <rect x="80" y="190.5" width="38" height="49.5" rx="3" fill="#64748B"/><text x="99" y="184" text-anchor="middle" fill="#334155" font-size="10" font-weight="800">2,830</text><text x="99" y="256" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">2025*</text>
        <rect x="138" y="174.6" width="38" height="65.4" rx="3" fill="#334155"/><text x="157" y="168" text-anchor="middle" fill="#334155" font-size="10" font-weight="800">2,936</text><text x="157" y="256" text-anchor="middle" fill="#475569" font-size="10">2026</text>
        <rect x="196" y="157.0" width="38" height="83.0" rx="3" fill="#334155"/><text x="215" y="150" text-anchor="middle" fill="#334155" font-size="10" font-weight="800">3,053</text><text x="215" y="256" text-anchor="middle" fill="#475569" font-size="10">2027</text>
        <rect x="254" y="146.1" width="38" height="93.9" rx="3" fill="#334155"/><text x="273" y="139" text-anchor="middle" fill="#334155" font-size="10" font-weight="800">3,126</text><text x="273" y="256" text-anchor="middle" fill="#475569" font-size="10">2028</text>
        <rect x="312" y="133.4" width="38" height="106.6" rx="3" fill="#334155"/><text x="331" y="126" text-anchor="middle" fill="#334155" font-size="10" font-weight="800">3,211</text><text x="331" y="256" text-anchor="middle" fill="#475569" font-size="10">2029</text>
        <rect x="370" y="122.0" width="38" height="118.0" rx="3" fill="#1D4ED8"/><text x="389" y="115" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="800">3,287</text><text x="389" y="256" text-anchor="middle" fill="#1D4ED8" font-size="10" font-weight="700">2030</text>
        <rect x="428" y="112.8" width="38" height="127.2" rx="3" fill="#1E40AF"/><text x="447" y="106" text-anchor="middle" fill="#1E40AF" font-size="10" font-weight="800">3,348</text><text x="447" y="256" text-anchor="middle" fill="#475569" font-size="10">2031</text>
        <rect x="486" y="102.9" width="38" height="137.1" rx="3" fill="#1E40AF"/><text x="505" y="96" text-anchor="middle" fill="#1E40AF" font-size="10" font-weight="800">3,414</text><text x="505" y="256" text-anchor="middle" fill="#475569" font-size="10">2032</text>
        <rect x="544" y="92.5" width="38" height="147.5" rx="3" fill="#1E40AF"/><text x="563" y="85" text-anchor="middle" fill="#1E40AF" font-size="10" font-weight="800">3,483</text><text x="563" y="256" text-anchor="middle" fill="#475569" font-size="10">2033</text>
        <rect x="602" y="81.8" width="38" height="158.2" rx="3" fill="#1E40AF"/><text x="621" y="75" text-anchor="middle" fill="#1E40AF" font-size="10" font-weight="800">3,555</text><text x="621" y="256" text-anchor="middle" fill="#475569" font-size="10">2034</text>
        <rect x="660" y="71.8" width="42" height="168.2" rx="3" fill="#D97706"/><text x="681" y="64" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="900">3,621</text><text x="681" y="256" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="800">2035</text>

        <!-- Right Callout Card -->
        <rect x="750" y="62" width="190" height="186" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
        <text x="845" y="94" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">用電需求年均成長率</text>
        <text x="845" y="138" text-anchor="middle" fill="#047857" font-size="34" font-weight="900">2.5%</text>
        <text x="845" y="164" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="800">高於日本 (1.1%)、韓國 (2.0%)</text>
        <line x1="770" y1="180" x2="920" y2="180" stroke="#FDE68A"/>
        <text x="845" y="202" text-anchor="middle" fill="#475569" font-size="10.5">每年滾動增加約 75 億度</text>
        <text x="845" y="224" text-anchor="middle" fill="#475569" font-size="10.5">2030/35 備用 6.6 / 11.1 GW</text>
        <text x="36" y="290" fill="#64748B" font-size="10">*註：2025 年為實績值；日本 2020–2040 估 1.1%，韓國第 11 次長期計畫 2024–2038 估 2.0%。</text>
      </svg>`,
      notes: {
        conclusion: '十年累計淨增 791 億度電（2,830 → 3,621 億度），成長動能遠超鄰國日韓。',
        detail: '署長以愛爾蘭高 GDP 卻高通膨為鑑，強調電力屬於超長期基礎建設（Key Note），提前投入才能讓全民共享成長果實；2035 年大型民間算力目前盤點約 1.2 GW，並將納入公部門/學研滾動檢討。',
        transition: '為了吃下這 791 億度新增用電，未來十年的 26 GW 燃氣機組分別蓋在哪裡？來看現場地圖重繪。'
      }
    },
    {
      chapter: '北中南 26GW 燃氣地圖（重繪 S9–S10）', duration: '1:10', archetype: '版型 2：並列論法',
      title: '2026–2035 年北中南同步新增 26 GW 燃氣機組，2026 年底台中/興達 4 部 5.2 GW 先上線',
      svgCaption: '重繪現場投影片 Slide 10｜2026–2035 全台新增燃氣機組分布清單（累計 26 GW）',
      svg: `<svg viewBox="0 0 960 330" class="w-full h-auto"><rect width="960" height="330" rx="12" fill="#F8FAFC"/>
        <!-- North to South Plant Matrix -->
        <rect x="20" y="18" width="665" height="294" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <rect x="20" y="18" width="665" height="34" rx="10" fill="#0B1F3A"/>
        <text x="40" y="40" fill="#FBBF24" font-size="12.5" font-weight="800">由北到南新增燃氣機組建置圖譜（台電＋民營 IPP）</text>

        <!-- Row 1: North -->
        <text x="36" y="76" fill="#1E3A8A" font-size="11.5" font-weight="800">北部區域</text>
        <rect x="110" y="58" width="168" height="30" rx="6" fill="#0F766E"/><text x="194" y="77" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">協和更新：1.3 GW</text>
        <rect x="288" y="58" width="186" height="30" rx="6" fill="#1E3A8A"/><text x="381" y="77" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">國光 (IPP) 新建：1.2 GW</text>
        <rect x="484" y="58" width="184" height="30" rx="6" fill="#475569"/><text x="576" y="77" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">大潭增建：已商轉 ✓</text>

        <!-- Row 2: Central -->
        <text x="36" y="126" fill="#1E3A8A" font-size="11.5" font-weight="800">中部區域</text>
        <rect x="110" y="108" width="168" height="30" rx="6" fill="#0F766E"/><text x="194" y="127" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">通霄二期：2.8 GW</text>
        <rect x="288" y="108" width="186" height="30" rx="6" fill="#0F766E"/><text x="381" y="127" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">台中新建：2.6 GW</text>
        <rect x="484" y="108" width="184" height="30" rx="6" fill="#0D9488"/><text x="576" y="127" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">台中二期：5.2 GW</text>

        <!-- Row 3: Central-South IPP & South -->
        <text x="36" y="176" fill="#1E3A8A" font-size="11.5" font-weight="800">南部區域</text>
        <rect x="110" y="158" width="168" height="30" rx="6" fill="#1E3A8A"/><text x="194" y="177" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">麥寮 (IPP)：2.4 GW</text>
        <rect x="288" y="158" width="186" height="30" rx="6" fill="#0F766E"/><text x="381" y="177" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">興達更新：2.6 GW</text>
        <rect x="484" y="158" width="184" height="30" rx="6" fill="#0F766E"/><text x="576" y="177" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">興達二期：2.6 GW</text>

        <!-- Row 4: Dalin + Future -->
        <text x="36" y="226" fill="#B45309" font-size="11.5" font-weight="800">南端＋預留</text>
        <rect x="110" y="208" width="168" height="30" rx="6" fill="#0F766E"/><text x="194" y="227" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">大林更新：1.1 GW</text>
        <rect x="288" y="208" width="380" height="30" rx="6" fill="#B45309"/><text x="478" y="227" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">新增燃氣電源：4.2 GW（2033 1×0.6GW + 2034–35 3×1.2GW）</text>

        <rect x="36" y="254" width="632" height="42" rx="6" fill="#EFF6FF"/>
        <text x="50" y="279" fill="#1E3A8A" font-size="11.5" font-weight="800">★ 2026 年底前：台中與興達共 4 部大型燃氣機組合計 5.2 GW 立即加入供電系統</text>

        <!-- Right Summary -->
        <rect x="705" y="18" width="235" height="294" rx="10" fill="#0B1F3A"/>
        <text x="822" y="64" text-anchor="middle" fill="#93C5FD" font-size="13" font-weight="800">2026–2035 累計新增</text>
        <text x="822" y="122" text-anchor="middle" fill="#FBBF24" font-size="44" font-weight="900">26 GW</text>
        <line x1="735" y1="145" x2="910" y2="145" stroke="#334155"/>
        <text x="822" y="178" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">2030 備用容量：6.6 GW</text>
        <text x="822" y="206" text-anchor="middle" fill="#34D399" font-size="12" font-weight="800">2035 備用容量：11.1 GW</text>
        <rect x="725" y="232" width="195" height="60" rx="8" fill="#1E293B"/>
        <text x="822" y="256" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="700">圖例：綠＝台電｜藍＝IPP</text>
        <text x="822" y="276" text-anchor="middle" fill="#CBD5E1" font-size="10.5">麥寮 IPP 同步評估結合 CCS</text>
      </svg>`,
      notes: {
        conclusion: '這張圖完整拆解 26 GW 的每一部電廠來源（總和：1.3+1.2+2.8+2.6+5.2+2.4+2.6+2.6+1.1+4.2 = 26.0 GW）。',
        detail: '台塑麥寮 IPP 擴建 2.4 GW 同時也在研究未來結合 CCS 碳捕捉生產去碳電力。',
        transition: '電源結構有多低碳？下一頁重繪 2016 vs 2025 台灣發電配比 100% 堆疊圖。'
      }
    },
    {
      chapter: '能源轉型配比實績（重繪 S11–S12）', duration: '1:05', archetype: '版型 6：對立論法（2016 vs 2025）',
      title: '低碳電力占比十年由 48.3% 躍升至 62.1%，再生能源增至 13.3%（386 億度）且燃煤大減逾 10 個百分點',
      svgCaption: '重繪現場投影片 Slide 11｜2016 vs 2025 發電結構實績對比（能源統計月報）',
      svg: `<svg viewBox="0 0 960 315" class="w-full h-auto"><rect width="960" height="315" rx="12" fill="#F8FAFC"/>
        <!-- 2016 Stacked Bar (height=220, y=45..265) -->
        <text x="155" y="34" text-anchor="middle" fill="#475569" font-size="13" font-weight="800">2016 實績（低碳 48.3%）</text>
        <!-- Nuclear 12.0% = 26.4px -->
        <rect x="85" y="45" width="140" height="26.4" fill="#F97316"/><text x="155" y="62" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">核能 12.0% (317億)</text>
        <!-- RE 4.8% = 10.6px -->
        <rect x="85" y="71.4" width="140" height="16" fill="#16A34A"/><text x="155" y="83" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">綠能 4.8% (127億)</text>
        <!-- Gas 31.5% = 69.3px -->
        <rect x="85" y="87.4" width="140" height="69.3" fill="#1E3A8A"/><text x="155" y="126" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">燃氣 31.5% (833億)</text>
        <!-- Oil 4.5% = 12px -->
        <rect x="85" y="156.7" width="140" height="14" fill="#78350F"/><text x="155" y="167" text-anchor="middle" fill="#fff" font-size="9.5">燃油 4.5% (119億)</text>
        <!-- Coal 45.9% = 94.3px -->
        <rect x="85" y="170.7" width="140" height="94.3" fill="#94A3B8"/><text x="155" y="222" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">燃煤 45.9% (1,212億)</text>

        <!-- Dashed trend connectors -->
        <line x1="225" y1="170.7" x2="345" y2="188" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="225" y1="71.4" x2="345" y2="50" stroke="#16A34A" stroke-width="1.5" stroke-dasharray="4 3"/>

        <!-- 2025 Stacked Bar -->
        <text x="415" y="34" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="900">2025 實績（低碳 62.1%）</text>
        <!-- Nuclear 1.1% -->
        <rect x="345" y="45" width="140" height="10" fill="#F97316"/><text x="492" y="54" fill="#C2410C" font-size="9.5" font-weight="700">核能 1.1% (32億)</text>
        <!-- RE 13.3% = 30px -->
        <rect x="345" y="55" width="140" height="32" fill="#16A34A"/><text x="415" y="75" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">綠能 13.3% (386億)</text>
        <!-- Gas 47.7% = 101px -->
        <rect x="345" y="87" width="140" height="95" fill="#1E3A8A"/><text x="415" y="138" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">燃氣 47.7% (1,382億)</text>
        <!-- Oil 1.5% -->
        <rect x="345" y="182" width="140" height="8" fill="#78350F"/>
        <!-- Coal 35.3% = 75px -->
        <rect x="345" y="190" width="140" height="75" fill="#94A3B8"/><text x="415" y="232" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">燃煤 35.3% (1,022億)</text>

        <!-- Right Strategy Box (Slide 12) -->
        <rect x="575" y="24" width="365" height="270" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <rect x="575" y="24" width="365" height="34" rx="10" fill="#0F766E"/>
        <text x="592" y="46" fill="#fff" font-size="12.5" font-weight="800">多元綠能發展策略（原圖 Slide 12）</text>
        <text x="592" y="82" fill="#0B1F3A" font-size="11.5" font-weight="800">☀ 太陽光電</text>
        <text x="592" y="100" fill="#475569" font-size="10.5">屋頂優先（小補助、大強制）；地面以漁電共生、鹽化/下陷地為主</text>
        <text x="592" y="132" fill="#0B1F3A" font-size="11.5" font-weight="800">🌀 風力發電</text>
        <text x="592" y="150" fill="#475569" font-size="10.5">離岸為主（東北季風近滿載 5GW 省大量進口氣）；陸風須無爭議</text>
        <text x="592" y="182" fill="#0B1F3A" font-size="11.5" font-weight="800">🌋 地熱發電</text>
        <text x="592" y="200" fill="#475569" font-size="10.5">優先商業化淺層（清水/仁澤/台東/瑞穗）＋中油深層加強型測試</text>
        <text x="592" y="232" fill="#0B1F3A" font-size="11.5" font-weight="800">💧 水力發電</text>
        <text x="592" y="250" fill="#475569" font-size="10.5">既有水利/污水廠落差設 &lt;2 萬瓩小水力，結合公民電廠</text>
      </svg>`,
      notes: {
        conclusion: '台灣低碳發電占比在十年間實質跳升 13.8 個百分點，燃氣已正式超越燃煤成為最大主力電源。',
        detail: '註：現場原圖 Slide 11 堆疊圖標示 2025 再生能源 13.3%（386 億度），右側文字寫 13.1%（統計口徑微差），本簡報完整保留原圖精確數值。',
        transition: '電源準備好之後，電網如何避免 921 中寮變電所式的單點脆斷？來看 5,645 億元強化電網韌性計畫。'
      }
    },
    {
      chapter: '5,645 億電網韌性方程式（重繪 S13）', duration: '1:05', archetype: '版型 3：結合論法',
      title: '十年砸 5,645 億元推「分散 4,379 億 ＋ 強固 1,250 億 ＋ 防衛 16.9 億」，解除二龍一中單點風險',
      svgCaption: '重繪現場投影片 Slide 13｜強化電網韌性建設計畫（2022–2032）三大工程方程式',
      svg: `<svg viewBox="0 0 960 320" class="w-full h-auto"><rect width="960" height="320" rx="12" fill="#F8FAFC"/>
        <!-- Col 1 -->
        <rect x="20" y="18" width="230" height="284" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="2"/>
        <rect x="20" y="18" width="230" height="54" rx="10" fill="#1D4ED8"/>
        <text x="135" y="40" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">分散工程｜4,379 億元</text>
        <text x="135" y="60" text-anchor="middle" fill="#BFDBFE" font-size="10.5">執行中 2,555 億元・降集中風險</text>
        <text x="34" y="96" fill="#0F172A" font-size="11.5" font-weight="800">• 電廠直供園區</text><text x="44" y="112" fill="#475569" font-size="10.5">燃氣直供科學/產業園區</text>
        <text x="34" y="138" fill="#0F172A" font-size="11.5" font-weight="800">• 綠能分散供電</text><text x="44" y="154" fill="#475569" font-size="10.5">加速再生能源在地併網</text>
        <text x="34" y="180" fill="#0F172A" font-size="11.5" font-weight="800">• 樞紐節點分群</text><text x="44" y="196" fill="#475569" font-size="10.5">分散龍潭、中寮、龍崎風險</text>
        <text x="34" y="222" fill="#0F172A" font-size="11.5" font-weight="800">• 增加配送節點</text><text x="44" y="238" fill="#475569" font-size="10.5">增建都會關鍵變電所</text>
        <text x="34" y="264" fill="#0F172A" font-size="11.5" font-weight="800">• 精進區域調度</text><text x="44" y="280" fill="#475569" font-size="10.5">建立區域調度分散風險</text>

        <text x="264" y="166" text-anchor="middle" fill="#0B1F3A" font-size="22" font-weight="900">＋</text>

        <!-- Col 2 -->
        <rect x="278" y="18" width="210" height="284" rx="10" fill="#fff" stroke="#0F766E" stroke-width="2"/>
        <rect x="278" y="18" width="210" height="54" rx="10" fill="#0F766E"/>
        <text x="383" y="40" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">強固工程｜1,250 億元</text>
        <text x="383" y="60" text-anchor="middle" fill="#A7F3D0" font-size="10.5">執行中 1,190 億元・穩設備</text>
        <text x="292" y="106" fill="#0F172A" font-size="11.5" font-weight="800">• 電網擴充更新</text><text x="302" y="124" fill="#475569" font-size="10.5">加速老舊設備更新升級與擴容</text>
        <text x="292" y="164" fill="#0F172A" font-size="11.5" font-weight="800">• 廣增儲能設備</text><text x="302" y="182" fill="#475569" font-size="10.5">增加綠能胃納量、增系統穩定</text>
        <text x="292" y="222" fill="#0F172A" font-size="11.5" font-weight="800">• 變電所屋內化</text><text x="302" y="240" fill="#475569" font-size="10.5">避免外力干擾與極端氣候威脅</text>

        <text x="502" y="166" text-anchor="middle" fill="#0B1F3A" font-size="22" font-weight="900">＋</text>

        <!-- Col 3 -->
        <rect x="516" y="18" width="184" height="284" rx="10" fill="#fff" stroke="#B45309" stroke-width="2"/>
        <rect x="516" y="18" width="184" height="54" rx="10" fill="#B45309"/>
        <text x="608" y="40" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">防衛｜16.9 億元</text>
        <text x="608" y="60" text-anchor="middle" fill="#FDE68A" font-size="10.5">已編預算・阻事故擴散</text>
        <text x="530" y="114" fill="#0F172A" font-size="11.5" font-weight="800">• 強化防衛縱深</text><text x="540" y="132" fill="#475569" font-size="10.5">廠網各層保護電驛設定</text>
        <text x="530" y="186" fill="#0F172A" font-size="11.5" font-weight="800">• 即時動態防衛</text><text x="540" y="204" fill="#475569" font-size="10.5">監測電驛狀態精準防擴散</text>

        <text x="714" y="166" text-anchor="middle" fill="#0B1F3A" font-size="22" font-weight="900">＝</text>

        <!-- Col 4 Result -->
        <rect x="728" y="18" width="212" height="284" rx="10" fill="#0B1F3A"/>
        <text x="834" y="56" text-anchor="middle" fill="#FBBF24" font-size="13" font-weight="800">強化電網韌性總預算</text>
        <text x="834" y="102" text-anchor="middle" fill="#fff" font-size="30" font-weight="900">5,645 億元</text>
        <text x="834" y="130" text-anchor="middle" fill="#34D399" font-size="11.5" font-weight="700">執行中 3,761 億元</text>
        <text x="834" y="150" text-anchor="middle" fill="#94A3B8" font-size="10.5">餘 1,884 億元續編專案</text>
        <rect x="744" y="176" width="180" height="106" rx="8" fill="#1E293B"/>
        <text x="834" y="202" text-anchor="middle" fill="#FBBF24" font-size="11.5" font-weight="800">解除「二龍一中」危機</text>
        <text x="834" y="224" text-anchor="middle" fill="#E2E8F0" font-size="10.5">龍潭・中寮・龍崎 345kV</text>
        <text x="834" y="244" text-anchor="middle" fill="#E2E8F0" font-size="10.5">增加分支專線不把雞蛋放同籃</text>
        <text x="834" y="264" text-anchor="middle" fill="#93C5FD" font-size="10.5">極端情境分區供電仍保基本電</text>
      </svg>`,
      notes: {
        conclusion: '高達 77.5% 的韌性經費（4,379 億元）砸在「分散工程」，核心思維就是不再讓所有電力都擠進 345kV 主幹線。',
        detail: '署長回憶 921 大地震中寮變電所斷層受損導致南北解聯的慘痛教訓，強調透過分支專線與屋內化可徹底強化抗災韌性。',
        transition: '分散工程最關鍵的一招就是「五大電廠直供七大園區」——來看下一頁的配對架構圖。'
      }
    },
    {
      chapter: '五大電廠直供七大園區（重繪 S14）', duration: '1:00', archetype: '版型 4：連鎖論法',
      title: '推動「五大電廠配對七大產業園區」專線直供，已助台積電高雄楠梓廠如期快速通電',
      svgCaption: '重繪現場投影片 Slide 14｜五大電廠配對七大科技園區直供圖譜',
      svg: `<svg viewBox="0 0 960 270" class="w-full h-auto"><rect width="960" height="270" rx="12" fill="#F8FAFC"/>
        <!-- 5 Direct Supply Rows -->
        <g font-family="Noto Sans TC, sans-serif">
          <rect x="24" y="20" width="190" height="38" rx="8" fill="#1D4ED8"/><text x="119" y="44" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">① 大潭電廠</text>
          <line x1="214" y1="39" x2="290" y2="39" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="290,34 300,39 290,44" fill="#1D4ED8"/>
          <rect x="304" y="20" width="280" height="38" rx="8" fill="#FEF3C7" stroke="#F59E0B"/><text x="444" y="44" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">桃園航空城、桃園工業區</text>

          <rect x="24" y="68" width="190" height="38" rx="8" fill="#1D4ED8"/><text x="119" y="92" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">② 通霄電廠</text>
          <line x1="214" y1="87" x2="290" y2="87" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="290,82 300,87 290,92" fill="#1D4ED8"/>
          <rect x="304" y="68" width="280" height="38" rx="8" fill="#FEF3C7" stroke="#F59E0B"/><text x="444" y="92" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">新竹科學園區（竹科）</text>

          <rect x="24" y="116" width="190" height="38" rx="8" fill="#1D4ED8"/><text x="119" y="140" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">③ 台中電廠</text>
          <line x1="214" y1="135" x2="290" y2="135" stroke="#1D4ED8" stroke-width="2.5"/><polygon points="290,130 300,135 290,140" fill="#1D4ED8"/>
          <rect x="304" y="116" width="280" height="38" rx="8" fill="#FEF3C7" stroke="#F59E0B"/><text x="444" y="140" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">中部科學園區（中科）</text>

          <rect x="24" y="164" width="190" height="38" rx="8" fill="#0F766E"/><text x="119" y="188" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">④ 興達電廠</text>
          <line x1="214" y1="183" x2="290" y2="183" stroke="#0F766E" stroke-width="2.5"/><polygon points="290,178 300,183 290,188" fill="#0F766E"/>
          <rect x="304" y="164" width="280" height="38" rx="8" fill="#ECFDF5" stroke="#10B981"/><text x="444" y="188" text-anchor="middle" fill="#065F46" font-size="12" font-weight="800">南科、沙科、楠梓園區</text>

          <rect x="24" y="212" width="190" height="38" rx="8" fill="#0F766E"/><text x="119" y="236" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">⑤ 大林電廠</text>
          <line x1="214" y1="231" x2="290" y2="231" stroke="#0F766E" stroke-width="2.5"/><polygon points="290,226 300,231 290,236" fill="#0F766E"/>
          <rect x="304" y="212" width="280" height="38" rx="8" fill="#ECFDF5" stroke="#10B981"/><text x="444" y="236" text-anchor="middle" fill="#065F46" font-size="12" font-weight="800">高雄楠梓園區</text>
        </g>
        <!-- Right Completed Card -->
        <rect x="610" y="20" width="326" height="230" rx="10" fill="#0B1F3A"/>
        <text x="630" y="54" fill="#FBBF24" font-size="13" font-weight="800">✓ 目前已完成直供園區</text>
        <text x="630" y="88" fill="#FFFFFF" font-size="12" font-weight="700">• 新北產業園區、林口工業區</text>
        <text x="630" y="116" fill="#FFFFFF" font-size="12" font-weight="700">• 南科台南園區（含台南綠電直供線）</text>
        <text x="630" y="144" fill="#FFFFFF" font-size="12" font-weight="700">• 南科高雄園區及永安工業區</text>
        <rect x="630" y="168" width="286" height="64" rx="8" fill="#1E293B"/>
        <text x="644" y="192" fill="#34D399" font-size="11.5" font-weight="800">實績驗證：台積電高雄楠梓廠</text>
        <text x="644" y="214" fill="#CBD5E1" font-size="10.5">無須繞道龍崎 345kV 再降壓，專線先行完工</text>
      </svg>`,
      notes: {
        conclusion: '電廠直供園區大幅縮短輸電距離、降低線損並加快高科技廠房通電速度。',
        detail: '台南太陽光電也已拉專線一路直供南科，讓綠電與園區負載精準匹配。',
        transition: '除了電網，表前與表後「科技儲能」有哪些補助與法規強制商機？'
      }
    },
    {
      chapter: '科技儲能 50 億補助與效益（重繪 S15–S16）', duration: '1:05', archetype: '版型 2：並列論法',
      title: '表前儲能已建近 1.8 GW，表後儲能 2026–2029 補助 50 億並結合《能管法》第 10 條強制建置',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-5 text-xs mb-4">
          <div class="p-5 rounded-xl bg-amber-50 border-2 border-amber-500 space-y-2.5">
            <div class="font-black text-amber-900 text-sm">原圖 Slide 15｜科技儲能補助時程與門檻</div>
            <ul class="list-disc pl-4 space-y-1.5 text-slate-700">
              <li><b>2025/8/28：</b>行政院核定「科技儲能補助計畫」，2026–2029 全程 <b>50 億元</b>。</li>
              <li><b>2025/12/19：</b>經濟部公告「經濟部產業儲能設備設置補助要點」（每 MWh 補 500 萬、單案上限 5,000 萬）。</li>
              <li><b>國產化綁定：</b>強制鼓勵採用<b>國產電芯</b>儲能系統（對外通訊非中國製），帶動本土供應鏈。</li>
              <li><b>法規強制：</b>《能源管理法》第 10 條要求 5MW+ 新擴建大戶須自建發電或儲能。</li>
            </ul>
          </div>
          <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-2.5">
            <div class="font-black text-mckNavy text-sm">原圖 Slide 16｜推動三大核心效益</div>
            <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200"><b>1. 提升電力調度彈性：</b>快速充放電協助調頻、尖峰管理及再生能源整合（表前已建近 1.8GW，遠超原訂 0.5GW）。</div>
            <div class="p-3 rounded-lg bg-blue-50 border border-blue-200"><b>2. 強化產業用電韌性：</b>表後儲能促成尖離峰移轉、需量管理，並於電網異常時保護用戶自身。</div>
            <div class="p-3 rounded-lg bg-slate-100 border border-slate-200"><b>3. 帶動國內儲能供應鏈：</b>透過國產電池芯實績，帶動儲能設備、系統整合與 O&amp;M 維運技術。</div>
          </div>
        </div>
      `,
      notes: {
        conclusion: '2026–2029 是台灣工業表後儲能的黃金四年：財務補助＋法規強制雙引擎同時啟動。',
        detail: '進金生能源進能服事業部應立即盤點國產電芯與非紅資安認證供應商，搶占 50 億補助窗口。',
        transition: '最後看本場次壓軸：AIDC《能源使用說明書》五類用戶門檻與三大審查重點（Slides 17–18）。'
      }
    },
    {
      chapter: 'AIDC 能源說明書審查（重繪 S17–S18）', duration: '1:10', archetype: '版型 5：麥肯錫論法',
      title: '2025/11/5 正式將 5MW 以上資料中心納入先期審查，把關「區位、產業效益、七大 BAT 節能」',
      svgCaption: '重繪現場投影片 Slides 17–18｜五類能源用戶門檻對照與 AIDC 三大審查重點',
      svg: `<svg viewBox="0 0 960 330" class="w-full h-auto"><rect width="960" height="330" rx="12" fill="#F8FAFC"/>
        <!-- Left Table: Slide 17 -->
        <rect x="20" y="16" width="465" height="298" rx="10" fill="#fff" stroke="#CBD5E1"/>
        <rect x="20" y="16" width="465" height="34" rx="10" fill="#0B1F3A"/>
        <text x="36" y="38" fill="#FBBF24" font-size="12" font-weight="800">能源用戶先期審查門檻（2025.11.5 新增資料中心）</text>
        <g font-size="11" font-family="Noto Sans TC, sans-serif">
          <rect x="30" y="60" width="445" height="42" rx="6" fill="#F8FAFC"/><text x="42" y="78" fill="#0F172A" font-weight="800">1. 電力類（火力電廠）</text><text x="42" y="95" fill="#475569">裝置容量達 50 MW 以上</text>
          <rect x="30" y="108" width="445" height="42" rx="6" fill="#F8FAFC"/><text x="42" y="126" fill="#0F172A" font-weight="800">2. 汽電共生類（非生質/廢棄物）</text><text x="42" y="143" fill="#475569">裝置 ≥ 50 MW；或契約容量 ≥ 25 MW</text>
          <rect x="30" y="156" width="445" height="42" rx="6" fill="#F8FAFC"/><text x="42" y="174" fill="#0F172A" font-weight="800">3. 石油煉製類</text><text x="42" y="191" fill="#475569">日煉 ≥ 10 萬桶；或契約＋自發 ≥ 25 MW</text>
          <rect x="30" y="204" width="445" height="42" rx="6" fill="#F8FAFC"/><text x="42" y="222" fill="#0F172A" font-weight="800">4. 製造業（半導體/石化等）</text><text x="42" y="239" fill="#475569">契約容量＋自用發電合計 ≥ 25 MW</text>
          <rect x="30" y="252" width="445" height="52" rx="6" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
          <text x="42" y="273" fill="#065F46" font-size="12" font-weight="900">★ 5. 資料中心（AIDC／主機代管）</text>
          <text x="42" y="294" fill="#047857" font-weight="800">契約容量＋自用發電合計 ≥ 5 MW（門檻最嚴！）</text>
        </g>

        <!-- Right Cards: Slide 18 -->
        <rect x="502" y="16" width="438" height="298" rx="10" fill="#fff" stroke="#1D4ED8" stroke-width="1.8"/>
        <rect x="502" y="16" width="438" height="34" rx="10" fill="#1D4ED8"/>
        <text x="518" y="38" fill="#fff" font-size="12" font-weight="800">AIDC 三大審查重點（原圖 Slide 18）</text>

        <rect x="516" y="62" width="200" height="106" rx="8" fill="#EFF6FF"/>
        <text x="528" y="84" fill="#1E3A8A" font-size="12" font-weight="900">① 供電與區位</text>
        <text x="528" y="106" fill="#334155" font-size="11">• 台電供電可行性</text>
        <text x="528" y="126" fill="#334155" font-size="11">• 自用發電與燃料規劃</text>
        <text x="528" y="146" fill="#334155" font-size="11">• 設置區域地方條件</text>

        <rect x="726" y="62" width="200" height="106" rx="8" fill="#FFFBEB"/>
        <text x="738" y="84" fill="#92400E" font-size="12" font-weight="900">② 產業效益（五大項）</text>
        <text x="738" y="104" fill="#334155" font-size="10.5">• 投資效益 &amp; 就業效益</text>
        <text x="738" y="122" fill="#334155" font-size="10.5">• 供應鏈及國產化</text>
        <text x="738" y="140" fill="#334155" font-size="10.5">• AI 生態系</text>
        <text x="738" y="158" fill="#334155" font-size="10.5">• 資訊安全與韌性</text>

        <rect x="516" y="180" width="410" height="122" rx="8" fill="#0B1F3A"/>
        <text x="532" y="204" fill="#FBBF24" font-size="12" font-weight="900">③ 能源效率最佳可行技術（七大檢核項目）</text>
        <text x="532" y="228" fill="#E2E8F0" font-size="11">1. 資訊設備之選用　　　　5. 電力系統</text>
        <text x="532" y="250" fill="#E2E8F0" font-size="11">2. 資訊軟體服務之配置　　6. 能源監控與管理 (EMS)</text>
        <text x="532" y="272" fill="#E2E8F0" font-size="11">3. 資料管理　　　　　　　7. 資料中心整體效率 (PUE)</text>
        <text x="532" y="292" fill="#34D399" font-size="11" font-weight="700">4. 冷卻系統（液冷／高效冰水機核心得分項）</text>
      </svg>`,
      notes: {
        conclusion: 'AIDC 審查門檻（5MW）僅為傳統製造業（25MW）的五分之一，反映政府對算力高密度耗電的高度重視。',
        detail: '此制度類似 ISO 持續改善架構，將隨液冷與電力電子技術演進逐步提高標準。',
        transition: '最後兩頁整合本場次結語（Slide 19）、ASR 事實查核與進金生團隊行動落地。'
      }
    },
    {
      chapter: '能源署結語與 ASR 校正（重繪 S19）', duration: '1:00', archetype: '品質保證附錄',
      title: '結語聚焦「供應端電源 × 系統端電網儲能 × 需求端效率」，並完整校正 12 處 ASR 錯字',
      bodyHtml: `
        <div class="grid md:grid-cols-2 gap-5 text-xs">
          <div class="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2.5">
            <div class="font-black text-emerald-900 text-sm">原圖 Slide 19｜能源署三大結語</div>
            <p class="text-slate-700">1. 最新電力供需報告已寬估 2026–2035 年均用電成長至 <b>2.5%</b>（納入經濟、氣溫、半導體、AIDC 與深度節能）。</p>
            <p class="text-slate-700">2. 多元綠能＋26GW 燃氣＋5,645 億電網強韌，確保 2030/2035 備用容量達 <b>6.6 GW / 11.1 GW</b>。</p>
            <p class="text-slate-700">3. 透過審查機制引導 AIDC 赴綠電與電網充裕區，降低傳輸損耗、提升效率。</p>
          </div>
          <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
            <div class="font-black text-mckNavy text-sm">本場次事實查核與 ASR 語音校正</div>
            <p class="text-slate-600 font-mono text-[11px] leading-relaxed">
              • 「PCN / Miso / Castle」➔ <b>PJM / MISO / CAISO</b><br/>
              • 「GS 計畫 / Water Beat」➔ <b>GX 戰略區域 / Watt-Bit 連攜</b><br/>
              • 「伊巴拉克 / 氟鋼」➔ <b>茨城縣 / 福岡</b><br/>
              • 「宜蘭忍者 / 花園瑞穗」➔ <b>宜蘭仁澤 / 花蓮瑞穗</b><br/>
              • 「大盤 / 通宵 / 賣掉 / 新達 / 男子」➔ <b>大潭 / 通霄 / 麥寮 / 興達 / 楠梓</b><br/>
              • 「335KV」➔ <b>345 kV</b>｜誤存本資料夾之 3 張台達投影片已移歸專題二
            </p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '吳志偉署長以「供應端、系統端、需求端」三軸收尾，清楚界定公私部門的分工與商機所在。',
        detail: '我們亦發現原資料夾中最後 3 張照片屬台達電子簡報，已精準拆分至專題講座二，確保各場次邏輯零混雜。',
        transition: '最後一頁收斂能源署政策給進金生能源團隊的具體落地 SOP。'
      }
    },
    {
      chapter: '對進金生團隊戰略落地', duration: '1:00', archetype: '版型 2：並列論法（行動）',
      title: '搶占「50 億表後儲能國產案＋5MW AIDC 七大檢核顧問＋中南部園區直供綠電」三大紅利',
      bodyHtml: `
        <div class="grid md:grid-cols-3 gap-4 text-xs">
          <div class="p-5 rounded-xl bg-amber-50 border-2 border-amber-500 space-y-2">
            <div class="font-black text-amber-900 text-sm">BD 立即行動｜50 億表後儲能＋能管法 10 條</div>
            <p class="text-slate-700">針對科學園區與工業區 5MW 以上新擴建大戶，推出「國產電芯＋非紅通訊」表後儲能統包方案，協助客戶申請每 MWh 500 萬元（最高 5,000 萬）補助並合規。</p>
          </div>
          <div class="p-5 rounded-xl bg-blue-50 border-2 border-blue-500 space-y-2">
            <div class="font-black text-blue-900 text-sm">EPC 技術對接｜AIDC 能源說明書七大檢核</div>
            <p class="text-slate-700">打包「電力系統＋EMS 監控＋高效冷卻整合＋屋頂光電/自發備援」，協助 5MW+ 資料中心開發商通過 PUE ≤ 1.3/1.4 先期審查。</p>
          </div>
          <div class="p-5 rounded-xl bg-emerald-50 border-2 border-emerald-500 space-y-2">
            <div class="font-black text-emerald-900 text-sm">區域聚焦｜鎖定中南部五大電廠直供園區</div>
            <p class="text-slate-700">順應能源署區位引導政策，重兵佈局中科、南科、沙科、高雄楠梓與桃園航空城之工商業屋頂與微電網需求。</p>
          </div>
        </div>
      `,
      notes: {
        conclusion: '能源署簡報直接給了進金生未來四年的「政策商機地圖」：哪裡有補助、哪裡強制建置、哪裡電網最穩一目了然。',
        detail: '建議接著閱讀專題二（台達李立仁處長），看企業如何用 AI 數位分身與 EnergiQ 把減碳變成可驗證的 ROI。',
        transition: '專題講座一 15 分鐘深度簡報完畢，感謝聆聽！'
      }
    }
  ]
});
