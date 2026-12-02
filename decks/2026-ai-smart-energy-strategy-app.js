// 20261202_AI 時代智慧能源新戰略 — 14 頁簡報控制器、關鍵字搜尋與 Supabase 協作邏輯
(function () {
  const D = window.SEMINAR_DECK_DATA;
  const S = window.SEMINAR_DECK_SVGS;

  let sbClient = null;
  try {
    if (window.supabase && D.supabase.url && D.supabase.publishableKey) {
      sbClient = window.supabase.createClient(D.supabase.url, D.supabase.publishableKey);
    }
  } catch (e) {
    console.warn('Supabase init warning:', e);
  }

  const state = {
    viewMode: 'deck', // 'deck' | 'scroll'
    currentSlide: 1,
    showNotes: true,
    timerSeconds: 600,
    timerRunning: false,
    timerInterval: null,
    user: null,
    actions: [...D.fallbackActions],
    notes: [],
    bookmarks: [],
    sbConnected: false,
    searchQuery: ''
  };

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  // ---------------- Presenter Notes Renderer ----------------
  function renderPresenterNotes(slideId) {
    const meta = D.slidesMeta.find(m => m.id === slideId);
    if (!meta) return '';
    return `
      <div class="presenter-notes ${state.showNotes ? '' : 'hidden'} mt-5 bg-slate-50 border-t border-slate-200 px-6 py-4 rounded-b-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span class="text-[11px] font-extrabold tracking-wider text-mckNavy uppercase">🎤 麥肯錫三段式講者備忘錄（建議停留 ${meta.duration}｜${meta.archetype}）</span>
          <span class="text-[10px] font-mono text-slate-400">Slide ${String(slideId).padStart(2, '0')} / 14</span>
        </div>
        <div class="grid md:grid-cols-3 gap-3 text-xs leading-relaxed">
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <div class="font-bold text-blue-700 mb-1">① 本頁結論</div>
            <p class="text-slate-700">${meta.notes.conclusion}</p>
          </div>
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <div class="font-bold text-amber-700 mb-1">② 數據與補充說明</div>
            <p class="text-slate-700">${meta.notes.detail}</p>
          </div>
          <div class="bg-white p-3 rounded-lg border border-slate-200">
            <div class="font-bold text-emerald-700 mb-1">③ 下一頁轉場</div>
            <p class="text-slate-700">${meta.notes.transition}</p>
          </div>
        </div>
      </div>
    `;
  }

  function slideHeader(id, kicker, title) {
    return `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <div class="mck-kicker">${kicker}</div>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${D.slidesMeta[id - 1].archetype}</span>
      </div>
      <h2 class="mck-action-title mb-5">${title}</h2>
    `;
  }

  // ---------------- Build All 14 Slides HTML ----------------
  function buildAllSlides() {
    return [
      // SLIDE 01: Executive Cover
      `
      <section data-slide="1" class="slide-card">
        <div class="bg-gradient-to-br from-[#0B1F3A] via-[#132E57] to-[#1E3A8A] text-white p-8 md:p-12 relative overflow-hidden">
          <div class="absolute right-0 top-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
          <div class="relative z-10 max-w-5xl">
            <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-5">
              <span>2026 能源願景高峰論壇（2026/12/02）</span>
              <span>•</span>
              <span>進金生能源｜大衛與團隊 10 分鐘決策萃取</span>
            </div>
            <h2 class="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              AI 時代・智慧能源新戰略：<br/>
              <span class="text-amber-400">算力即國力下的電力基建與企業韌性藍圖</span>
            </h2>
            <p class="text-slate-200 text-sm md:text-base leading-relaxed max-w-3xl mb-8">
              彙整經濟部長 <b>龔明鑫</b>、能源署長 <b>吳志偉</b>、台電總經理 <b>郭天合</b>、工研院所長 <b>劉志文</b>、台達處長 <b>李立仁</b> 與永豐餘董事長 <b>葉惠青</b> 六大領袖核心簡報，經麥肯錫金字塔重構與上網事實查核，轉譯為進金生能源團隊立即行動方案。
            </p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div class="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4">
                <div class="text-xs text-blue-200 font-semibold">2026 台灣 GDP 成長</div>
                <div class="text-2xl md:text-3xl font-black text-amber-300 mt-1">13.28%</div>
                <div class="text-[11px] text-slate-300">48 年新高，用電年增上修至 2.5%</div>
              </div>
              <div class="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4">
                <div class="text-xs text-blue-200 font-semibold">十年新增燃氣機組</div>
                <div class="text-2xl md:text-3xl font-black text-white mt-1">26 GW</div>
                <div class="text-[11px] text-slate-300">25 部機組（在建 9.3GW 全球第 7）</div>
              </div>
              <div class="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4">
                <div class="text-xs text-blue-200 font-semibold">表後儲能四年補助</div>
                <div class="text-2xl md:text-3xl font-black text-emerald-300 mt-1">50 億元</div>
                <div class="text-[11px] text-slate-300">2026–29 年 500 萬/MWh＋能管法 10 條</div>
              </div>
              <div class="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4">
                <div class="text-xs text-blue-200 font-semibold">電網設備極端瓶頸</div>
                <div class="text-2xl md:text-3xl font-black text-rose-300 mt-1">132 週</div>
                <div class="text-[11px] text-slate-300">變壓器交期飆 8.8 倍・北部送電 6%</div>
              </div>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(1)}
      </section>
      `,

      // SLIDE 02: Pyramid Skeleton (SVG 01)
      `
      <section data-slide="2" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(2, 'SLIDE 02｜EXECUTIVE ARCHITECTURE（SVG 01 原創金字塔）', D.slidesMeta[1].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
            ${S.pyramidSkeleton()}
          </div>
        </div>
        ${renderPresenterNotes(2)}
      </section>
      `,

      // SLIDE 03: Minister Kung Macro Direction (SVG 02)
      `
      <section data-slide="3" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(3, 'SLIDE 03｜貴賓致詞：龔明鑫 經濟部部長（SVG 02 重繪原圖）', D.slidesMeta[2].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.gdpAndLoadGrowth()}
          </div>
          <div class="grid md:grid-cols-4 gap-3 text-xs">
            <div class="p-3.5 rounded-xl bg-blue-50 border border-blue-100">
              <div class="font-extrabold text-blue-900 mb-1">1. 多元天然氣＋CCS</div>
              <p class="text-slate-700">2026 年底前 4 部（每部 1.3GW 共 5.2GW）先上線，增供電 10%+；中油、台電與台積電合作推動燃氣＋CCS 邁向無碳基載。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100">
              <div class="font-extrabold text-emerald-900 mb-1">2. 離岸風電全球第 5</div>
              <p class="text-slate-700">台灣海峽已設 <b>517 座</b>風機（&gt;5 GW），2025 單年新增全球第 3；2035 年盤點航道外可再增 <b>15–18 GW</b>。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-100">
              <div class="font-extrabold text-amber-900 mb-1">3. 屋頂光電主力推進</div>
              <p class="text-slate-700">累計達 <b>16.3 GW</b>（屋頂型逾 <b>10 GW</b>）；澄清不實誤解，屋頂爭議低將全力衝刺，地面型持續溝通推進。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
              <div class="font-extrabold text-slate-900 mb-1">4. 核能三原則＆RE100</div>
              <p class="text-slate-700">秉持「核安無虞、核廢有解、社會共識」推動核三/核二自主安檢，並對新型核能保持開放，因應台積電 2040 RE100。</p>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(3)}
      </section>
      `,

      // SLIDE 04: International AIDC Benchmarks (SVG 03)
      `
      <section data-slide="4" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(4, 'SLIDE 04｜專題一：吳志偉 經濟部能源署署長（SVG 03 重繪原圖）', D.slidesMeta[3].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.intlPolicyAndTaiwanAIDC()}
          </div>
          <div class="grid md:grid-cols-3 gap-4 text-xs">
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">美國｜FERC Large Load 改革</div>
              <p class="text-slate-600">2026/6/18 要求六大區域檢討大型負載併網規則（PJM、MISO、CAISO 於 11/18 提改革方案），推動電源與負載協同（Power Couple）及保護民生電價承諾。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">日本｜GX 9 區 10 據點 + Watt-Bit</div>
              <p class="text-slate-600">為解決東京、大阪電網與通訊擴建瓶頸，2026/9 認定北海道、宮城、茨城、福岡、鹿兒島等 9 區 10 據點，結合電力與通訊引導算力分散。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">澳洲 & 歐盟｜水電碳與強制門檻</div>
              <p class="text-slate-600">澳洲 2026/9 公布大型 DC 國家標準草案，要求搭配潔淨電力、儲能與用電調整；歐盟要求 500kW+ 申報能源績效，德國 2027 起強制 100% 綠能。</p>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(4)}
      </section>
      `,

      // SLIDE 05: Taiwan 5MW AIDC Review & BTM Storage 5B Subsidy
      `
      <section data-slide="5" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(5, 'SLIDE 05｜專題一：台灣 AIDC 審查與儲能新政（吳志偉署長）', D.slidesMeta[4].title)}
          <div class="grid lg:grid-cols-3 gap-5">
            <!-- Pillar 1 -->
            <div class="rounded-xl border-2 border-blue-600 bg-white overflow-hidden flex flex-col">
              <div class="bg-blue-700 text-white px-4 py-3 font-extrabold text-sm">支柱 1｜5MW 以上 AIDC 強制審查</div>
              <div class="p-4 text-xs space-y-2.5 flex-1">
                <div class="p-2.5 rounded-lg bg-blue-50 border border-blue-100">
                  <div class="font-black text-blue-900">PUE 雙軌紅線（將滾動下修）</div>
                  <p class="text-slate-700 mt-0.5">• 超大型（賣 Token）：<b>PUE ≤ 1.3</b><br/>• 主機代管（租空間）：<b>PUE ≤ 1.4</b><br/>（註：歐洲最新已達 1.15，單櫃耗電 1MW vs 家庭 20kW）</p>
                </div>
                <p class="text-slate-700"><b>七大節能檢核：</b>涵蓋 IT 設備、冷卻系統、電力系統、EMS 監控等，避免算力落地後移轉境外卻耗盡本地資源。</p>
                <p class="text-slate-700"><b>新增產業效益評估：</b>審查投資、就業、供應鏈與資安韌性，並引導至中南部綠電充裕區。</p>
              </div>
            </div>

            <!-- Pillar 2 -->
            <div class="rounded-xl border-2 border-amber-500 bg-white overflow-hidden flex flex-col">
              <div class="bg-amber-600 text-white px-4 py-3 font-extrabold text-sm">支柱 2｜表後儲能 50 億補助＋修法強制</div>
              <div class="p-4 text-xs space-y-2.5 flex-1">
                <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-100">
                  <div class="font-black text-amber-900">2026–2029 四年 50 億元補助</div>
                  <p class="text-slate-700 mt-0.5">• 目標 4 年建置 1 GWh（100 萬度）<br/>• 額度：<b>每 MWh 補助 500 萬元</b>（單案上限 5,000 萬）<br/>• 條件：<b>強制國產鋰電池芯＋非紅通訊模組</b></p>
                </div>
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div class="font-black text-slate-900">《能源管理法》第 10 條修法</div>
                  <p class="text-slate-700 mt-0.5">2026/8 三讀通過：新設或擴建達規定容量（規劃 5MW+）大戶，強制自建<b>發電或儲能設備</b>（違者罰 15–75 萬元）。</p>
                </div>
                <p class="text-slate-600">另表前電網儲能已建近 <b>1.8 GW</b>（原規劃 0.5 GW）。</p>
              </div>
            </div>

            <!-- Pillar 3 -->
            <div class="rounded-xl border-2 border-emerald-600 bg-white overflow-hidden flex flex-col">
              <div class="bg-emerald-700 text-white px-4 py-3 font-extrabold text-sm">支柱 3｜供電余裕與多元自主綠能</div>
              <div class="p-4 text-xs space-y-2.5 flex-1">
                <div class="grid grid-cols-2 gap-2">
                  <div class="p-2.5 rounded-lg bg-emerald-50 text-center">
                    <div class="text-[11px] text-emerald-700 font-bold">2030 備用容量</div>
                    <div class="text-xl font-black text-emerald-900">6.6 GW</div>
                  </div>
                  <div class="p-2.5 rounded-lg bg-emerald-50 text-center">
                    <div class="text-[11px] text-emerald-700 font-bold">2035 備用容量</div>
                    <div class="text-xl font-black text-emerald-900">11.1 GW</div>
                  </div>
                </div>
                <p class="text-slate-700"><b>低碳佔比躍升：</b>2016→2025 低碳電力從 48.3% 升至 <b>62.1%</b>，再生能源 4.8%→<b>13.1%</b>，燃煤降至 35.3%。</p>
                <p class="text-slate-700"><b>新綠能布局：</b>淺層地熱（宜蘭清水/仁澤、台東、花蓮瑞穗）＋中油深層測試；小水力結合污水廠落差；漁電共生轉由漁民主導。</p>
                <p class="text-slate-500">民間大型 AIDC 2035 估 1.2GW（含公部門/學研將滾動上修）。</p>
              </div>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(5)}
      </section>
      `,

      // SLIDE 06: Taipower Supply & Nuclear/Renewables
      `
      <section data-slide="6" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(6, 'SLIDE 06｜專題三：郭天合 台電總經理——電源端準備', D.slidesMeta[5].title)}
          <div class="grid md:grid-cols-2 gap-5 text-xs">
            <div class="space-y-4">
              <div class="p-4 rounded-xl bg-mckNavy text-white">
                <div class="text-amber-300 font-extrabold text-xs uppercase tracking-wider mb-1">三力共振＋氣候變數</div>
                <p class="text-slate-200 leading-relaxed">「淨零轉型 × 半導體 AI × 地緣政治通膨」正重組全球電力版圖。台灣 GDP 僅佔全球 0.8%，但 2026 上半年在建燃氣機組達 <b>9.3 GW（全球第 7）</b>，對抗戰後複循環機組買不到且物價大漲之難關。</p>
              </div>
              <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <div class="font-black text-mckNavy text-sm">2026–2035 負載與備轉容量軌跡</div>
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-2.5 rounded-lg bg-slate-50">
                    <div class="text-slate-500">夜尖峰負載</div>
                    <div class="font-black text-base text-slate-900">3,884 → 4,795 萬瓩</div>
                  </div>
                  <div class="p-2.5 rounded-lg bg-blue-50">
                    <div class="text-blue-700">淨尖峰供電</div>
                    <div class="font-black text-base text-blue-900">4,383 → 5,904 萬瓩</div>
                  </div>
                </div>
                <p class="text-slate-700">• 2029 相對低點仍有 302 萬瓩（約 2.5–3 部大型機組）餘裕；<b>2031 年後備轉容量率幾乎皆逾 20%</b>。<br/>• 2026 年 7–11 月供電全綠燈（153 天），5 部除役轉緊備機組（260 萬瓩，年上限 720 小時）<b>啟動 0 次</b>。</p>
              </div>
            </div>

            <div class="space-y-4">
              <div class="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
                <div class="font-black text-blue-900 text-sm">核三再運轉與 SMR 評估進展</div>
                <ul class="space-y-1.5 text-slate-700 list-disc pl-4">
                  <li><b>2026/1/15：</b>台電與美國<b>西屋公司 (Westinghouse)</b> 簽署 MOU 協助自主安檢。</li>
                  <li><b>2026/3/27：</b>正式向核安會提交《核三廠再運轉計畫》。</li>
                  <li><b>2026/9/24：</b>核安會完成計畫書審查核定；後續須完成 <b>18–24 個月</b>現場整備與國際同儕檢核後送審換照。</li>
                  <li><b>SMR 評估：</b>台電積極參與 GE、西屋等 SMR 技術評估，並未落後。</li>
                </ul>
              </div>
              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div class="font-black text-emerald-900 text-sm mb-2">再生能源與百萬噸級 CCUS 目標</div>
                <div class="grid grid-cols-2 gap-2 text-[11.5px]">
                  <div class="bg-white p-2 rounded border border-emerald-100"><b>離岸風電：</b>2030 10.97GW → <b>2035 18.41GW</b></div>
                  <div class="bg-white p-2 rounded border border-emerald-100"><b>太陽光電：</b>2030 31.20GW → <b>2035 35.02GW</b></div>
                  <div class="bg-white p-2 rounded border border-emerald-100"><b>地熱／水力：</b>2035 地熱 0.45GW / 水力 2.18GW</div>
                  <div class="bg-white p-2 rounded border border-emerald-100"><b>CCS 碳捕集：</b>由年 2,000 噸邁向<b>百萬噸級</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(6)}
      </section>
      `,

      // SLIDE 07: Power Supply & Grid Bottlenecks (SVG 04)
      `
      <section data-slide="7" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(7, 'SLIDE 07｜電網端瓶頸：郭天合總經理 × 劉志文所長（SVG 04 重繪原圖）', D.slidesMeta[6].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.powerSupplyAndGridBottleneck()}
          </div>
          <div class="grid md:grid-cols-3 gap-4 text-xs">
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
              <div class="font-extrabold text-amber-900 mb-1">AIDC 用電「螞蟻雄兵」盲點</div>
              <p class="text-slate-700">郭總經理提醒：除正式申設 1,618 MW 核供外，民間與學界自購 NVIDIA H100/200/300 組裝算力集群形成難以統計之「隱形負載」，且 AI 晶片算力波動直接干擾電網頻率與住戶品質。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
              <div class="font-extrabold text-blue-900 mb-1">電廠直供園區解除「雞蛋同籃」</div>
              <p class="text-slate-700">過去電力須先送至龍潭、龍崎、中寮（二龍一中）345kV 主幹線再降壓；台電砸逾 5,000 億元改建「電廠直供工業園區」專線，已使台積電高雄楠梓廠如期通電。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-200">
              <div class="font-extrabold text-slate-900 mb-1">四方合力與成本公平性</div>
              <p class="text-slate-700">協和電廠環評歷時 7 年始通過；未來 AIDC 應「靠近電源端＋成立專區由縣市府/能源署/台電把關」，並檢討專線費用分攤避免衝擊民生電價。</p>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(7)}
      </section>
      `,

      // SLIDE 08: ITRI AI Physics & 2035 Low-Carbon Gap
      `
      <section data-slide="8" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(8, 'SLIDE 08｜專題四：劉志文 工研院綠能所所長——算力物理極限與低碳缺口', D.slidesMeta[7].title)}
          <div class="grid lg:grid-cols-12 gap-5 text-xs">
            <div class="lg:col-span-5 space-y-3">
              <div class="p-4 rounded-xl bg-mckNavy text-white">
                <div class="text-amber-300 font-bold mb-1">算力密度暴衝 30 萬倍的代價</div>
                <div class="grid grid-cols-2 gap-3 mt-3">
                  <div class="p-3 rounded-lg bg-white/10">
                    <div class="text-[11px] text-blue-200">NVIDIA Rubin 晶片</div>
                    <div class="text-xl font-black text-amber-300 mt-0.5">2,300 W</div>
                    <div class="text-[10.5px] text-slate-300">10×10cm・3,300 億電晶體<br/>（486 僅 120 萬顆）</div>
                  </div>
                  <div class="p-3 rounded-lg bg-white/10">
                    <div class="text-[11px] text-emerald-200">生物人腦能效基準</div>
                    <div class="text-xl font-black text-emerald-300 mt-0.5">20 W</div>
                    <div class="text-[10.5px] text-slate-300">860 億神經元・100 兆連結<br/>AI 功耗達人腦 115 倍</div>
                  </div>
                </div>
              </div>
              <div class="p-4 rounded-xl bg-white border border-slate-200">
                <div class="font-extrabold text-mckNavy mb-1.5">2025 全球 AI 投資 5,817 億美元｜不會泡沫化</div>
                <p class="text-slate-600 leading-relaxed">「綠色算力與永續能源是水幫魚、魚幫水」。GPU 同步啟停造成 <b>MW 級功率劇烈震盪</b>，對海島低慣量電網造成頻偏風險，且晶片供電須精準穩壓至 <b>1 伏特 DC</b>。</p>
              </div>
            </div>

            <div class="lg:col-span-7 space-y-3">
              <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div class="font-black text-amber-900 text-sm mb-2">工研院能源經濟模型：2035 年低碳電力仍缺 150–290 億度（7%）</div>
                <div class="grid grid-cols-3 gap-2.5 text-center my-3">
                  <div class="bg-white p-2.5 rounded-lg border border-amber-200">
                    <div class="text-[11px] text-slate-500">2035 全國總用電</div>
                    <div class="text-base font-black text-slate-900">3,621–3,992 億度</div>
                  </div>
                  <div class="bg-white p-2.5 rounded-lg border border-amber-200">
                    <div class="text-[11px] text-slate-500">低碳電力需求</div>
                    <div class="text-base font-black text-blue-700">1,150–1,440 億度</div>
                  </div>
                  <div class="bg-amber-600 text-white p-2.5 rounded-lg">
                    <div class="text-[11px] text-amber-100">扣除風光核後缺口</div>
                    <div class="text-base font-black">150–290 億度</div>
                  </div>
                </div>
                <p class="text-slate-700 leading-relaxed">受國家減碳目標 <b>NDC 3.0</b>（2030 減 28%±2%、2035 減 38%±2%）與歐盟 CBAM、Apple RE100 夾擊，即使再生能源達標，仍須導入<b>無碳／合成低碳燃料（綠氨、藍氨、綠甲醇、綠甲烷）</b>與碳捕捉填補缺口。</p>
              </div>
              <div class="p-4 rounded-xl bg-white border border-slate-200">
                <div class="font-extrabold text-mckNavy mb-1">並網慢三大制度破局點：擴電網 × 自建電力 × 修法發憑證</div>
                <p class="text-slate-600">網路海纜節點（北部）與電力充裕區（中南部）空間錯位！短期以臨時變電所（如北士科）與設專區應急，中長期須修《再生能源條例》與《電業法》承認<b>低碳燃料電力憑證</b>，允許低碳電直供、轉供活絡市場。</p>
              </div>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(8)}
      </section>
      `,

      // SLIDE 09: ITRI 5-Dimension Tech (SVG 05)
      `
      <section data-slide="9" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(9, 'SLIDE 09｜專題四：工研院「發・儲・網・用・捕」五維技術解方（SVG 05 重繪）', D.slidesMeta[8].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.itriFiveDimTech()}
          </div>
          <div class="grid md:grid-cols-3 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-blue-50 border border-blue-100">
              <b class="text-blue-900">關鍵對比 1｜空間密度差 250 倍：</b>1 MW SOFC 燃料電池僅需 <b>40 m²</b>（約 1 只 40 呎貨櫃），遠小於太陽光電之 10,000 m²，且噪音 &lt;65 dB（燃氣渦輪 80 dB），適合都會機房旁就地供電。
            </div>
            <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
              <b class="text-emerald-900">關鍵對比 2｜善用三港既有 60 萬噸氨儲槽：</b>台灣台中港、麥寮、高雄港年進口 60 萬噸灰氨，擴大儲槽並連結國際綠氨供應鏈，可快速降低低碳燃料進口成本。
            </div>
            <div class="p-3 rounded-lg bg-amber-50 border border-amber-100">
              <b class="text-amber-900">關鍵突破 3｜台達 × 工研院聯手：</b>於台達天然氣 SOFC 燃料電池尾端加裝<b>固態胺二氧化碳捕集器</b>，搭配大地電磁法監測地下封存，把天然氣排碳降至國際低碳標準（&lt;50g/度）。
            </div>
          </div>
        </div>
        ${renderPresenterNotes(9)}
      </section>
      `,

      // SLIDE 10: Delta AI Closed-Loop Decarbonization (SVG 06)
      `
      <section data-slide="10" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(10, 'SLIDE 10｜專題二：李立仁 台達 ESG 資深處長（SVG 06 重繪原圖）', D.slidesMeta[9].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.deltaAiClosedLoop()}
          </div>
          <div class="grid md:grid-cols-3 gap-4 text-xs">
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">破除四大減碳落地痛點</div>
              <p class="text-slate-600">台達解決「165 據點難拆解、各廠節能碎片化、總部碳中和委員會未賦能、供應商輔導從 10 家變數百家」難題，直接將 Agentic AI 納入 HR 組織並賦予員工編號。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">日本 GX 基金與微電網趨勢</div>
              <p class="text-slate-600">日本政府出資 2 兆、10 年募 15 兆日圓 GX 基金，並對自建微電網參與需量反應之企業提供<b>最高 50% 投資抵減與補助</b>；中國則將光電覆蓋與綠建築列為省級硬指標。</p>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200">
              <div class="font-extrabold text-mckNavy mb-1">台北瑞光二總部與資料中心實戰</div>
              <p class="text-slate-600">台北瑞光二總部為台灣首座近零碳綠建築；舊資料中心導入列間空調＋EC 風扇、冷熱通道分離（省 10–20%）、照明控制（省 50%）與 DCIM 動態調控（再省 5–15%）達成 PUE 1.29。</p>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(10)}
      </section>
      `,

      // SLIDE 11: YFY Circular Biomass & Self-Generation
      `
      <section data-slide="11" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(11, 'SLIDE 11｜專題五（上）：葉惠青 永豐餘董事長——自主發電與循環生質能', D.slidesMeta[10].title)}
          <div class="grid lg:grid-cols-3 gap-5 text-xs">
            <div class="p-5 rounded-xl bg-mckNavy text-white space-y-3">
              <div class="text-amber-300 font-extrabold uppercase tracking-wider">企業韌性三大策略</div>
              <h3 class="text-lg font-black leading-snug">「綠色解方」不只買綠電，而是用效率、自發電與智慧化掌控自主權</h3>
              <div class="grid grid-cols-2 gap-2.5 pt-2">
                <div class="p-3 rounded-lg bg-white/10">
                  <div class="text-[11px] text-blue-200">自主發電總規模</div>
                  <div class="text-2xl font-black text-amber-300">177 MW</div>
                  <div class="text-[10.5px] text-slate-300">平均自發率 ~60%</div>
                </div>
                <div class="p-3 rounded-lg bg-white/10">
                  <div class="text-[11px] text-emerald-200">單廠最高自發比</div>
                  <div class="text-2xl font-black text-emerald-300">86%</div>
                  <div class="text-[10.5px] text-slate-300">可與台電孤島運作</div>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed pt-1">面對 CBAM 2026 收費、Apple 2030 供應鏈 100% 潔淨能源、台灣 500+ 廠碳費與未來 ETS 碳交易，低碳能源是 AI 時代基本門票。</p>
            </div>

            <div class="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div class="text-emerald-700 font-extrabold uppercase tracking-wider">固・液・氣三態本土綠電</div>
              <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                <div class="font-black text-emerald-900">1. 液態｜花蓮木質素發電 20 → 43 MW</div>
                <p class="text-slate-700 mt-0.5">製漿黑液濃縮發電，擴建至 43 MW 後該廠自用電比率將超過 <b>95%</b>，屬標準基載綠電。</p>
              </div>
              <div class="p-3 rounded-lg bg-blue-50 border border-blue-100">
                <div class="font-black text-blue-900">2. 氣態｜沼氣發電 5.6 MW（全台最大）</div>
                <p class="text-slate-700 mt-0.5">桃園龜山污水廠導入厭氧共消化（收廚餘、食品污泥、水肥），COD 增 10 噸/日，<b>年發電 600–640 萬度</b>、污泥減 40–50%、年減碳 <b>7,000 噸</b>。</p>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="font-black text-slate-900">3. 固態｜代煤木顆粒、SRF 與廢輪胎</div>
                <p class="text-slate-700 mt-0.5">經濟部預告混燒木質綠電約 3.05 元/度，惟須審慎評估鍋爐結渣/積灰與改造成本。</p>
              </div>
            </div>

            <div class="p-5 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
              <div class="text-amber-900 font-extrabold uppercase tracking-wider">台灣沼氣生質能 16 億度潛力</div>
              <p class="text-slate-700 leading-relaxed">台灣生質能僅佔總發電 <b>1%</b>（沼氣僅 <b>0.1%</b>），遠低於德法英（7–9%）與丹麥（&gt;30%）。</p>
              <div class="bg-white p-3 rounded-lg border border-amber-200 grid grid-cols-2 gap-2 text-center">
                <div>
                  <div class="text-[11px] text-slate-500">丹麥（600 萬人）</div>
                  <div class="text-lg font-black text-emerald-700">150 座沼氣廠</div>
                  <div class="text-[10px] text-slate-400">每百萬人 25 座</div>
                </div>
                <div>
                  <div class="text-[11px] text-slate-500">台灣（2,300 萬人）</div>
                  <div class="text-lg font-black text-amber-700">僅約 50 座</div>
                  <div class="text-[10px] text-slate-400">沼氣 FIT ~7.0192 元/度</div>
                </div>
              </div>
              <p class="text-slate-700">環境部沼氣聯盟預估可創造 <b>16 億度綠電</b>、減少 <b>781 億元</b>外部成本（尤其明年禁止廚餘養豬更需出路），建議政府建置全台料源資訊平台與標準化促參/BOT 機制。</p>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(11)}
      </section>
      `,

      // SLIDE 12: YFY 6-Step Smart Energy & VPP (SVG 07)
      `
      <section data-slide="12" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(12, 'SLIDE 12｜專題五（下）× 團隊落地矩陣（SVG 07 原創＆重繪）', D.slidesMeta[11].title)}
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
            ${S.yfyAndTeamMatrix()}
          </div>
          <div class="grid md:grid-cols-3 gap-4 text-xs">
            <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
              <b class="text-emerald-900">台灣首座結合汽電共生表後儲能：</b>直接降低契約容量 <b>1,000 kW</b>（不與電網搶電），負載曲線大幅平緩，並將餘裕容量投入台電補充備轉與夜尖峰 <b>10 元/度</b>需量反應。
            </div>
            <div class="p-3 rounded-lg bg-blue-50 border border-blue-100">
              <b class="text-blue-900">防災微電網 × 電動巴士 V2G：</b>永豐餘於台南、嘉義建置 7 處防災型微電網；更與工研院 iEMS 合作，利用電動巴士夜間離峰充電聚合為 <b>VPP 虛擬電廠</b>提供輔助服務。
            </div>
            <div class="p-3 rounded-lg bg-amber-50 border border-amber-100">
              <b class="text-amber-900">進金生對接啟示：</b>「省一度電比蓋一座電廠容易」——結合 50 億表後儲能補助與《能管法》第 10 條，將客戶從單純光電/儲能工程升級為「微電網＋AI EMS＋電力交易」長期夥伴。
            </div>
          </div>
        </div>
        ${renderPresenterNotes(12)}
      </section>
      `,

      // SLIDE 13: Fact-Check & ASR Correction Log
      `
      <section data-slide="13" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(13, 'SLIDE 13｜FACT-CHECK & ASR CORRECTION LOG（上網查證與 AI 轉錄校正）', D.slidesMeta[12].title)}
          <div class="overflow-x-auto border border-slate-200 rounded-xl">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-mckNavy text-white">
                <tr>
                  <th class="p-3 w-32">講者</th>
                  <th class="p-3 w-28">查核結果</th>
                  <th class="p-3">上網事實查證與年代／數據確認</th>
                  <th class="p-3">AI 語音轉錄 (ASR) 錯字與單位校正</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 bg-white">
                ${D.factChecks.map(fc => {
                  const badge = fc.status === 'verified'
                    ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">✓ 查證屬實</span>`
                    : fc.status === 'corrected'
                    ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-extrabold">⚠ 年代校正</span>`
                    : `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold">ℹ 補充脈絡</span>`;
                  return `
                    <tr class="hover:bg-slate-50 align-top">
                      <td class="p-3 font-extrabold text-mckNavy">${escapeHtml(fc.speaker)}</td>
                      <td class="p-3">${badge}</td>
                      <td class="p-3 text-slate-700 leading-relaxed">${fc.corrected}</td>
                      <td class="p-3 text-slate-600 leading-relaxed bg-slate-50/70 font-mono text-[11px]">${escapeHtml(fc.asrFixes)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
        ${renderPresenterNotes(13)}
      </section>
      `,

      // SLIDE 14: Team Strategy & Live Supabase War Room
      `
      <section data-slide="14" class="slide-card">
        <div class="p-6 md:p-8">
          ${slideHeader(14, 'SLIDE 14｜進金生能源團隊落地戰情室 × SUPABASE 雲端協作', D.slidesMeta[13].title)}

          <div class="flex flex-wrap items-center justify-between gap-2 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full ${state.sbConnected ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
              <span class="font-bold text-mckNavy">Supabase 連線狀態：${state.sbConnected ? '已連線（RLS 行級安全保護中）' : '離線快取模式'}</span>
              <span class="text-slate-500">| 公開唯讀，團隊登入後可即時新增筆記與調整行動進度</span>
            </div>
            <button onclick="openAuthModal()" class="px-3 py-1 rounded-lg bg-mckNavy text-white font-bold hover:bg-blue-700">
              ${state.user ? `已登入：${state.user.email}` : '登入編輯雲端資料'}
            </button>
          </div>

          <div class="grid lg:grid-cols-12 gap-6">
            <!-- Action Tracker -->
            <div class="lg:col-span-7 space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-black text-mckNavy">⚡ 團隊四大落地行動方案（seminar_actions）</h3>
                <span class="text-[11px] text-slate-500">登入後可直接調整進度 %</span>
              </div>
              <div id="deckActionsList" class="space-y-3"></div>
            </div>

            <!-- Team Notes & Bookmarks -->
            <div class="lg:col-span-5 space-y-4">
              <div class="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <h3 class="text-sm font-black text-mckNavy mb-3">📝 張貼團隊共筆／會議補充（seminar_notes）</h3>
                <form onsubmit="handleAddNote(event)" class="space-y-2.5 text-xs">
                  <div class="grid grid-cols-2 gap-2">
                    <select id="noteType" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white">
                      <option value="insight">💡 策略洞見</option>
                      <option value="action">🎯 部門指派</option>
                      <option value="question">❓ 待確認議題</option>
                      <option value="factcheck">✓ 補充查核</option>
                    </select>
                    <input id="noteSlideRef" type="text" value="全場總覽" placeholder="關聯頁次 (如 Slide 5)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
                  </div>
                  <input id="noteTitle" type="text" required placeholder="筆記標題（一句話摘要）" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white" />
                  <textarea id="noteContent" rows="2" required placeholder="寫下團隊後續追蹤、客戶名單或技術對接備註..." class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"></textarea>
                  <div id="noteMsg" class="hidden text-xs font-bold"></div>
                  <button type="submit" class="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">儲存共筆至 Supabase</button>
                </form>
              </div>

              <div class="bg-white rounded-xl p-4 border border-slate-200">
                <h3 class="text-sm font-black text-mckNavy mb-2.5">💬 最新團隊討論紀錄</h3>
                <div id="deckNotesList" class="space-y-2.5 max-h-60 overflow-y-auto text-xs"></div>
              </div>
            </div>
          </div>
        </div>
        ${renderPresenterNotes(14)}
      </section>
      `
    ];
  }

  // ---------------- Render & Navigation ----------------
  function renderSlides() {
    const container = document.getElementById('slidesContainer');
    container.innerHTML = buildAllSlides().join('');

    const select = document.getElementById('slideSelect');
    if (select.options.length === 0) {
      D.slidesMeta.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = `${String(m.id).padStart(2, '0')}｜${m.chapter}`;
        select.appendChild(opt);
      });
    }

    renderActionsList();
    renderNotesList();
    applyViewState();
    applySearchHighlight();
  }

  function applyViewState() {
    const cards = document.querySelectorAll('#slidesContainer > section[data-slide]');
    const navBar = document.getElementById('deckNavBar');

    if (state.viewMode === 'deck') {
      navBar.classList.remove('hidden');
      cards.forEach(c => {
        const sid = Number(c.getAttribute('data-slide'));
        c.classList.toggle('hidden', sid !== state.currentSlide);
      });
    } else {
      navBar.classList.add('hidden');
      cards.forEach(c => c.classList.remove('hidden'));
    }

    document.getElementById('slideSelect').value = state.currentSlide;
    document.getElementById('slideCounter').textContent = `${String(state.currentSlide).padStart(2, '0')} / 14`;
    document.getElementById('progressBar').style.width = `${(state.currentSlide / 14) * 100}%`;

    const isBookmarked = state.bookmarks.some(b => b.slide_id === state.currentSlide);
    const bmBtn = document.getElementById('btnBookmarkSlide');
    bmBtn.textContent = isBookmarked ? '★ 已收藏' : '★ 收藏';
    bmBtn.classList.toggle('bg-amber-600', isBookmarked);
    bmBtn.classList.toggle('text-white', isBookmarked);
  }

  window.setViewMode = function (mode) {
    state.viewMode = mode;
    document.getElementById('btnModeDeck').className = `px-2.5 py-1 rounded-md transition ${mode === 'deck' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
    document.getElementById('btnModeScroll').className = `px-2.5 py-1 rounded-md transition ${mode === 'scroll' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
    applyViewState();
  };

  window.goToSlide = function (n) {
    state.currentSlide = Math.max(1, Math.min(14, n));
    if (state.viewMode === 'scroll') {
      const target = document.querySelector(`section[data-slide="${state.currentSlide}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      applyViewState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    history.replaceState(null, '', `#slide-${state.currentSlide}`);
  };

  window.prevSlide = () => goToSlide(state.currentSlide - 1);
  window.nextSlide = () => goToSlide(state.currentSlide + 1);

  window.toggleNotes = function () {
    state.showNotes = !state.showNotes;
    document.getElementById('notesStateLabel').textContent = state.showNotes ? '開' : '關';
    document.getElementById('notesStateLabel').className = state.showNotes ? 'text-emerald-400' : 'text-slate-400';
    document.querySelectorAll('.presenter-notes').forEach(el => el.classList.toggle('hidden', !state.showNotes));
  };

  // ---------------- Timer ----------------
  function renderTimer() {
    const m = Math.floor(state.timerSeconds / 60);
    const s = state.timerSeconds % 60;
    document.getElementById('timerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  window.toggleTimer = function () {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          renderTimer();
        } else {
          clearInterval(state.timerInterval);
          state.timerRunning = false;
        }
      }, 1000);
    }
  };

  window.resetTimer = function () {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    state.timerSeconds = 600;
    renderTimer();
  };

  // ---------------- In-Deck Keyword Search & Highlight ----------------
  function runDeckSearch(query) {
    const q = query.trim();
    state.searchQuery = q;
    const dd = document.getElementById('deckSearchDropdown');
    const clearBtn = document.getElementById('clearDeckSearch');

    // Reset DOM cleanly before computing hits & highlighting
    renderSlides();

    if (!q) {
      dd.classList.add('hidden');
      clearBtn.classList.add('hidden');
      document.getElementById('activeSearchBanner').classList.add('hidden');
      return;
    }

    clearBtn.classList.remove('hidden');
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const cards = document.querySelectorAll('#slidesContainer > section[data-slide]');
    const hits = [];

    cards.forEach(c => {
      const sid = Number(c.getAttribute('data-slide'));
      const meta = D.slidesMeta[sid - 1];
      const text = `${meta.chapter} ${meta.title} ${meta.notes.conclusion} ${meta.notes.detail} ${c.textContent}`.toLowerCase();
      if (terms.every(t => text.includes(t))) {
        hits.push({ sid, chapter: meta.chapter, title: meta.title });
      }
    });

    dd.classList.remove('hidden');
    if (hits.length === 0) {
      dd.innerHTML = `<div class="p-3 text-xs text-slate-500">本簡報找不到「${escapeHtml(q)}」</div>`;
    } else {
      dd.innerHTML = hits.map(h => `
        <button onclick="selectSearchHit(${h.sid})" class="w-full text-left p-3 hover:bg-blue-50 transition block">
          <div class="text-[11px] font-extrabold text-blue-700">Slide ${String(h.sid).padStart(2, '0')}｜${escapeHtml(h.chapter)}</div>
          <div class="text-xs font-bold text-mckNavy line-clamp-2 mt-0.5">${escapeHtml(h.title)}</div>
        </button>
      `).join('');
    }
  }

  window.selectSearchHit = function (sid) {
    document.getElementById('deckSearchDropdown').classList.add('hidden');
    goToSlide(sid);
  };

  window.clearDeckSearch = function () {
    document.getElementById('deckSearchInput').value = '';
    runDeckSearch('');
  };

  function applySearchHighlight() {
    const q = state.searchQuery;
    const banner = document.getElementById('activeSearchBanner');
    if (!q) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    document.getElementById('bannerQueryText').textContent = q;

    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const walker = document.createTreeWalker(document.getElementById('slidesContainer'), NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && !['SCRIPT', 'STYLE', 'SVG', 'TEXT', 'TSPAN', 'OPTION', 'TEXTAREA', 'INPUT'].includes(node.parentElement.tagName.toUpperCase())) {
        if (regex.test(node.nodeValue)) textNodes.push(node);
      }
    }
    textNodes.forEach(tn => {
      const span = document.createElement('span');
      span.innerHTML = escapeHtml(tn.nodeValue).replace(regex, '<mark class="search-hl">$1</mark>');
      tn.parentNode.replaceChild(span, tn);
    });
  }

  document.getElementById('deckSearchInput').addEventListener('input', e => runDeckSearch(e.target.value));

  // ---------------- Supabase Actions / Notes / Bookmarks ----------------
  function renderActionsList() {
    const el = document.getElementById('deckActionsList');
    if (!el) return;
    el.innerHTML = state.actions.map(a => `
      <div class="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-xs space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-mckNavy text-white font-mono font-bold">${escapeHtml(a.code)}</span>
            <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">${escapeHtml(a.priority)}</span>
            <span class="font-bold text-blue-700">${escapeHtml(a.owner_team)}</span>
          </div>
          <span class="text-slate-500 font-semibold">${escapeHtml(a.horizon)}</span>
        </div>
        <div class="font-black text-sm text-mckNavy">${escapeHtml(a.title)}</div>
        <p class="text-slate-600">${escapeHtml(a.target_kpi)}</p>
        <div class="flex items-center gap-3 pt-1">
          <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-emerald-600 transition-all" style="width:${a.progress}%"></div>
          </div>
          <span class="font-mono font-bold text-emerald-700 w-10 text-right">${a.progress}%</span>
          ${state.user ? `
            <button onclick="bumpProgress('${escapeHtml(a.code)}', ${Math.min(100, a.progress + 15)})" class="px-2 py-1 rounded bg-blue-600 text-white font-bold hover:bg-blue-500">+15%</button>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  function renderNotesList() {
    const el = document.getElementById('deckNotesList');
    if (!el) return;
    if (state.notes.length === 0) {
      el.innerHTML = `<div class="text-slate-400 text-center py-4">尚無團隊共筆，登入後即可新增筆記！</div>`;
      return;
    }
    el.innerHTML = state.notes.map(n => `
      <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
        <div class="flex items-center justify-between text-[11px] mb-1">
          <span class="font-bold text-emerald-700">${escapeHtml(n.slide_ref)}｜${escapeHtml(n.author_name)}</span>
          <span class="text-slate-400">${new Date(n.created_at).toLocaleDateString('zh-TW')}</span>
        </div>
        <div class="font-bold text-mckNavy">${escapeHtml(n.title)}</div>
        <p class="text-slate-600 mt-0.5">${escapeHtml(n.content)}</p>
      </div>
    `).join('');
  }

  window.bumpProgress = async function (code, nextVal) {
    if (!sbClient || !state.user) return;
    const status = nextVal >= 100 ? '已完成' : nextVal > 0 ? '進行中' : '待啟動';
    const { error } = await sbClient
      .from('seminar_actions')
      .update({ progress: nextVal, status, updated_by: state.user.email, updated_at: new Date().toISOString() })
      .eq('seminar_slug', D.slug)
      .eq('code', code);
    if (!error) syncSupabase();
  };

  window.handleAddNote = async function (e) {
    e.preventDefault();
    const msg = document.getElementById('noteMsg');
    msg.classList.remove('hidden');
    if (!sbClient || !state.user) {
      msg.className = 'text-xs font-bold text-rose-600';
      msg.textContent = '請先點擊右上角「Supabase 登入」才能寫入雲端共筆。';
      return;
    }
    const payload = {
      seminar_slug: D.slug,
      note_type: document.getElementById('noteType').value,
      slide_ref: document.getElementById('noteSlideRef').value.trim() || '全場總覽',
      title: document.getElementById('noteTitle').value.trim(),
      content: document.getElementById('noteContent').value.trim(),
      author_name: state.user.email.split('@')[0],
      user_id: state.user.id
    };
    const { error } = await sbClient.from('seminar_notes').insert([payload]);
    if (error) {
      msg.className = 'text-xs font-bold text-rose-600';
      msg.textContent = '儲存失敗：' + error.message;
      return;
    }
    msg.className = 'text-xs font-bold text-emerald-700';
    msg.textContent = '已成功同步至 Supabase！';
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
    syncSupabase();
  };

  window.bookmarkCurrentSlide = async function () {
    if (!sbClient || !state.user) {
      openAuthModal();
      return;
    }
    const meta = D.slidesMeta[state.currentSlide - 1];
    const existing = state.bookmarks.find(b => b.slide_id === state.currentSlide);
    if (existing) {
      await sbClient.from('seminar_bookmarks').delete().eq('id', existing.id);
    } else {
      await sbClient.from('seminar_bookmarks').insert([{
        seminar_slug: D.slug,
        slide_id: state.currentSlide,
        slide_title: meta.title,
        author_name: state.user.email.split('@')[0],
        user_id: state.user.id
      }]);
    }
    syncSupabase();
  };

  async function syncSupabase() {
    if (!sbClient) return;
    try {
      const { data: { session } } = await sbClient.auth.getSession();
      state.user = session?.user || null;
      updateAuthUI();

      const [actRes, noteRes, bmRes] = await Promise.all([
        sbClient.from('seminar_actions').select('*').eq('seminar_slug', D.slug).order('code'),
        sbClient.from('seminar_notes').select('*').eq('seminar_slug', D.slug).order('created_at', { ascending: false }),
        sbClient.from('seminar_bookmarks').select('*').eq('seminar_slug', D.slug)
      ]);
      if (actRes.data && actRes.data.length > 0) state.actions = actRes.data;
      if (noteRes.data) state.notes = noteRes.data;
      if (bmRes.data) state.bookmarks = bmRes.data;
      state.sbConnected = true;
      renderActionsList();
      renderNotesList();
      applyViewState();
    } catch (e) {
      console.warn('Supabase sync warning:', e);
    }
  }

  function updateAuthUI() {
    const label = document.getElementById('authBtnLabel');
    const signedBox = document.getElementById('authSignedInBox');
    const form = document.getElementById('authForm');
    if (state.user) {
      label.textContent = state.user.email.split('@')[0];
      document.getElementById('authUserEmail').textContent = state.user.email;
      signedBox.classList.remove('hidden');
      form.classList.add('hidden');
    } else {
      label.textContent = 'Supabase 登入';
      signedBox.classList.add('hidden');
      form.classList.remove('hidden');
    }
  }

  window.openAuthModal = () => document.getElementById('authModal').classList.remove('hidden');
  window.closeAuthModal = () => document.getElementById('authModal').classList.add('hidden');

  window.handleSignIn = async function (e) {
    e.preventDefault();
    if (!sbClient) return;
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const errEl = document.getElementById('authErrorMsg');
    errEl.classList.add('hidden');
    const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
    if (error) {
      errEl.textContent = error.message;
      errEl.classList.remove('hidden');
      return;
    }
    state.user = data.user;
    closeAuthModal();
    syncSupabase();
  };

  window.handleSignUp = async function () {
    if (!sbClient) return;
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const errEl = document.getElementById('authErrorMsg');
    errEl.classList.add('hidden');
    const { error } = await sbClient.auth.signUp({ email, password });
    if (error) {
      errEl.textContent = error.message;
      errEl.classList.remove('hidden');
      return;
    }
    errEl.className = 'text-xs text-emerald-700 font-semibold';
    errEl.textContent = '註冊成功！請確認信箱或直接登入。';
    errEl.classList.remove('hidden');
  };

  window.handleSignOut = async function () {
    if (!sbClient) return;
    await sbClient.auth.signOut();
    state.user = null;
    closeAuthModal();
    syncSupabase();
  };

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key.toLowerCase() === 'n') toggleNotes();
    if (e.key === '/') {
      e.preventDefault();
      document.getElementById('deckSearchInput').focus();
    }
  });

  // Parse URL hash (#slide-7) and ?q=keyword
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  const hashMatch = window.location.hash.match(/slide-(\d+)/);
  if (hashMatch) {
    state.currentSlide = Math.max(1, Math.min(14, Number(hashMatch[1])));
  }

  renderSlides();
  if (initialQuery) {
    document.getElementById('deckSearchInput').value = initialQuery;
    runDeckSearch(initialQuery);
    document.getElementById('deckSearchDropdown').classList.add('hidden');
  }
  syncSupabase();
})();
