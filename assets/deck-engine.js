// 麥肯錫 15 分鐘單場簡報通用引擎（支援 15:00 計時、全頁/簡報模式、關鍵字高亮、講者備忘錄、SVG 重繪與 Supabase 協作）
(function () {
  const SUPABASE_URL = 'https://cowljafosekwvxithwjd.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_YP57cbbDJSP7-PvBgtKivA_25uDcp5n';

  const SESSIONS_NAV = [
    { slug: '2026-ai-smart-energy-strategy', label: '論壇總覽 (10m)', href: './2026-ai-smart-energy-strategy.html' },
    { slug: '20261202-s0-gong', label: '貴賓致詞：龔明鑫 (15m)', href: './20261202-s0-gong.html' },
    { slug: '20261202-s1-wu', label: '專題一：吳志偉 (15m)', href: './20261202-s1-wu.html' },
    { slug: '20261202-s2-li', label: '專題二：李立仁 (15m)', href: './20261202-s2-li.html' },
    { slug: '20261202-s3-guo', label: '專題三：郭天合 (15m)', href: './20261202-s3-guo.html' },
    { slug: '20261202-s4-liu', label: '專題四：劉志文 (15m)', href: './20261202-s4-liu.html' },
    { slug: '20261202-s5-ye', label: '專題五：葉惠青 (15m)', href: './20261202-s5-ye.html' }
  ];

  window.initMcKinsey15MinDeck = function (D) {
    let sbClient = null;
    try {
      if (window.supabase) {
        sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      }
    } catch (e) {
      console.warn('Supabase init warning:', e);
    }

    const totalSlides = D.slides.length;
    const state = {
      viewMode: 'deck',
      currentSlide: 1,
      showNotes: true,
      timerSeconds: 900, // 15:00
      timerRunning: false,
      timerInterval: null,
      user: null,
      notes: [],
      bookmarks: [],
      sbConnected: false,
      searchQuery: ''
    };

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
    }

    // Build Page Shell
    document.title = `${D.title}｜麥肯錫 15 分鐘深度簡報`;
    document.body.className = 'min-h-screen flex flex-col bg-[#F1F5F9] text-[#0F172A]';
    document.body.innerHTML = `
      <header class="no-print sticky top-0 z-40 bg-[#0B1F3A] text-white shadow-lg border-b border-slate-700">
        <div class="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5">
            <a href="../index.html" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-amber-300 transition">← 首頁</a>
            <div>
              <div class="text-[11px] text-amber-300 font-bold tracking-wider">${escapeHtml(D.kicker)}</div>
              <h1 class="text-sm md:text-base font-extrabold tracking-tight leading-tight">${escapeHtml(D.title)}</h1>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <!-- Session Switcher -->
            <select onchange="if(this.value) window.location.href=this.value"
              class="bg-slate-900 border border-amber-400/50 rounded-lg px-2.5 py-1.5 text-xs font-bold text-amber-200 focus:outline-none max-w-[180px]">
              ${SESSIONS_NAV.map(s => `<option value="${s.href}" ${s.slug === D.slug ? 'selected' : ''}>${s.label}</option>`).join('')}
            </select>

            <!-- Search -->
            <div class="relative">
              <input id="deckSearchInput" type="text" placeholder="搜尋本場關鍵字..."
                class="w-36 md:w-48 pl-7 pr-6 py-1.5 rounded-lg bg-slate-800/90 border border-slate-600 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400" />
              <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z"/></svg>
              <button id="clearDeckSearch" onclick="clearDeckSearch()" class="hidden absolute right-1.5 top-1.5 text-slate-400 hover:text-white text-xs px-1">✕</button>
              <div id="deckSearchDropdown" class="hidden absolute right-0 mt-1.5 w-80 max-h-80 overflow-y-auto bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 z-50 divide-y divide-slate-100"></div>
            </div>

            <!-- Mode Toggle -->
            <div class="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700 text-xs font-semibold">
              <button id="btnModeDeck" onclick="setViewMode('deck')" class="px-2 py-1 rounded-md bg-blue-600 text-white transition">簡報</button>
              <button id="btnModeScroll" onclick="setViewMode('scroll')" class="px-2 py-1 rounded-md text-slate-300 hover:text-white transition">全頁</button>
            </div>

            <!-- 15-Min Timer -->
            <button id="btnTimer" onclick="toggleTimer()" ondblclick="resetTimer()" title="15 分鐘簡報倒數（點擊開始/暫停，雙擊重置）"
              class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-mono font-bold text-amber-300 flex items-center gap-1">
              <span>⏱</span><span id="timerDisplay">15:00</span>
            </button>

            <!-- Notes Toggle -->
            <button onclick="toggleNotes()" class="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-slate-200">
              備忘：<span id="notesStateLabel" class="text-emerald-400">開</span>
            </button>

            <!-- Bookmark -->
            <button id="btnBookmarkSlide" onclick="bookmarkCurrentSlide()" class="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-amber-300">★ 收藏</button>

            <!-- Auth -->
            <button onclick="openAuthModal()" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-emerald-200 animate-pulse"></span>
              <span id="authBtnLabel">登入</span>
            </button>
          </div>
        </div>

        <div id="deckNavBar" class="bg-[#132E57] border-t border-slate-700/80">
          <div class="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <button onclick="prevSlide()" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-600 font-bold">← 上一頁</button>
              <select id="slideSelect" onchange="goToSlide(Number(this.value))"
                class="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs text-slate-100 max-w-[200px] md:max-w-md focus:outline-none"></select>
              <button onclick="nextSlide()" class="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 font-bold">下一頁 →</button>
            </div>
            <div class="flex items-center gap-2">
              <span class="hidden md:inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold">15 分鐘深度版・SVG 重繪現場簡報</span>
              <span id="slideCounter" class="font-mono font-bold text-amber-300">01 / ${String(totalSlides).padStart(2, '0')}</span>
            </div>
          </div>
          <div class="h-1 bg-slate-800 w-full">
            <div id="progressBar" class="h-full bg-gradient-to-r from-blue-500 to-amber-400 transition-all duration-300" style="width:${(1 / totalSlides) * 100}%"></div>
          </div>
        </div>
      </header>

      <div id="activeSearchBanner" class="no-print hidden bg-amber-50 border-b border-amber-200 text-xs text-amber-900 px-4 py-2">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <span>🔍 高亮關鍵字：<b id="bannerQueryText"></b></span>
          <button onclick="clearDeckSearch()" class="font-bold text-amber-800 hover:underline">清除 ✕</button>
        </div>
      </div>

      <main id="slidesContainer" class="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-8"></main>

      <!-- Session Bottom Supabase Team Notes -->
      <section class="no-print max-w-7xl w-full mx-auto px-4 pb-8">
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <div class="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">SUPABASE 雲端團隊共筆（本場次專屬）</div>
              <h3 class="text-base font-black text-[#0B1F3A]">會議補充筆記與行動記錄（${escapeHtml(D.speaker)}）</h3>
            </div>
            <span id="sbNotesStatus" class="text-xs text-slate-500 font-semibold">連線中...</span>
          </div>
          <div class="grid lg:grid-cols-12 gap-5">
            <form onsubmit="handleAddNote(event)" class="lg:col-span-5 space-y-2.5 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div class="grid grid-cols-2 gap-2">
                <select id="noteType" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white">
                  <option value="insight">💡 策略洞見</option>
                  <option value="action">🎯 團隊行動</option>
                  <option value="question">❓ 待確認問題</option>
                  <option value="factcheck">✓ 事實補充</option>
                </select>
                <input id="noteSlideRef" type="text" value="Slide 01" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
              </div>
              <input id="noteTitle" type="text" required placeholder="筆記標題" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white" />
              <textarea id="noteContent" rows="2" required placeholder="寫下本場次的延伸觀察、商機或補充..." class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"></textarea>
              <div id="noteMsg" class="hidden font-bold"></div>
              <button type="submit" class="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">張貼至 Supabase（需先登入）</button>
            </form>
            <div id="sessionNotesList" class="lg:col-span-7 space-y-2.5 max-h-56 overflow-y-auto text-xs"></div>
          </div>
        </div>
      </section>

      <footer class="no-print bg-[#0B1F3A] text-slate-400 text-xs py-5 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div>進金生能源｜${escapeHtml(D.title)}（15 分鐘麥肯錫簡報・現場投影片 SVG 重繪・新聞與事實查核補強）</div>
          <div class="flex items-center gap-4">
            <a href="../index.html" class="text-amber-300 hover:underline">返回知識庫首頁</a>
            <button onclick="window.print()" class="text-slate-300 hover:text-white">列印 / PDF</button>
          </div>
        </div>
      </footer>

      <!-- Auth Modal -->
      <div id="authModal" class="no-print hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-black text-[#0B1F3A]">Supabase 團隊登入</h3>
            <button onclick="closeAuthModal()" class="text-slate-400 hover:text-slate-700 font-bold">✕</button>
          </div>
          <div id="authSignedInBox" class="hidden space-y-3">
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">已登入：<span id="authUserEmail" class="font-bold"></span></div>
            <button onclick="handleSignOut()" class="w-full py-2.5 rounded-lg bg-rose-600 text-white text-xs font-bold">登出</button>
          </div>
          <form id="authForm" onsubmit="handleSignIn(event)" class="space-y-3">
            <input id="authEmail" type="email" required placeholder="團隊 Email" class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            <input id="authPassword" type="password" required placeholder="密碼" class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            <div id="authErrorMsg" class="hidden text-xs text-rose-600 font-semibold"></div>
            <div class="flex gap-2">
              <button type="submit" class="flex-1 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-bold">登入</button>
              <button type="button" onclick="handleSignUp()" class="px-4 py-2.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">註冊</button>
            </div>
          </form>
        </div>
      </div>
    `;

    function renderSlideHtml(s, idx) {
      const id = idx + 1;
      const notesHtml = `
        <div class="presenter-notes ${state.showNotes ? '' : 'hidden'} mt-5 bg-slate-50 border-t border-slate-200 px-6 py-4 rounded-b-xl">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span class="text-[11px] font-extrabold tracking-wider text-[#0B1F3A] uppercase">🎤 麥肯錫三段式講者備忘錄（建議停留 ${escapeHtml(s.duration || '1:00')}｜${escapeHtml(s.archetype || '金字塔論法')}）</span>
            <span class="text-[10px] font-mono text-slate-400">Slide ${String(id).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}</span>
          </div>
          <div class="grid md:grid-cols-3 gap-3 text-xs leading-relaxed">
            <div class="bg-white p-3 rounded-lg border border-slate-200">
              <div class="font-bold text-blue-700 mb-1">① 本頁結論</div>
              <p class="text-slate-700">${s.notes.conclusion}</p>
            </div>
            <div class="bg-white p-3 rounded-lg border border-slate-200">
              <div class="font-bold text-amber-700 mb-1">② 數據與現場圖表說明</div>
              <p class="text-slate-700">${s.notes.detail}</p>
            </div>
            <div class="bg-white p-3 rounded-lg border border-slate-200">
              <div class="font-bold text-emerald-700 mb-1">③ 下一頁轉場</div>
              <p class="text-slate-700">${s.notes.transition}</p>
            </div>
          </div>
        </div>
      `;

      if (s.isCover) {
        return `<section data-slide="${id}" class="slide-card">${s.bodyHtml}${notesHtml}</section>`;
      }

      const newsBox = s.newsBadge ? `
        <div class="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs flex items-start gap-2.5">
          <span class="px-2 py-0.5 rounded bg-amber-600 text-white font-extrabold shrink-0">📰 經濟日報新聞補充</span>
          <div class="text-slate-800 leading-relaxed">${s.newsBadge}</div>
        </div>
      ` : '';

      const svgBox = s.svg ? `
        <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-4">
          ${s.svgCaption ? `<div class="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between"><span>📐 ${escapeHtml(s.svgCaption)}</span><span class="text-blue-700">SVG 向量重繪</span></div>` : ''}
          ${s.svg}
        </div>
      ` : '';

      return `
        <section data-slide="${id}" class="slide-card">
          <div class="p-6 md:p-8">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div class="mck-kicker">SLIDE ${String(id).padStart(2, '0')}｜${escapeHtml(s.chapter)}</div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${escapeHtml(s.archetype || '麥肯錫論法')}</span>
            </div>
            <h2 class="mck-action-title mb-5">${s.title}</h2>
            ${svgBox}
            ${s.bodyHtml || ''}
            ${newsBox}
          </div>
          ${notesHtml}
        </section>
      `;
    }

    function renderSlides() {
      const container = document.getElementById('slidesContainer');
      container.innerHTML = D.slides.map((s, idx) => renderSlideHtml(s, idx)).join('');
      const sel = document.getElementById('slideSelect');
      if (sel.options.length === 0) {
        D.slides.forEach((s, i) => {
          const opt = document.createElement('option');
          opt.value = i + 1;
          opt.textContent = `${String(i + 1).padStart(2, '0')}｜${s.chapter}`;
          sel.appendChild(opt);
        });
      }
      applyViewState();
      applySearchHighlight();
    }

    function applyViewState() {
      const cards = document.querySelectorAll('#slidesContainer > section[data-slide]');
      const navBar = document.getElementById('deckNavBar');
      if (state.viewMode === 'deck') {
        navBar.classList.remove('hidden');
        cards.forEach(c => c.classList.toggle('hidden', Number(c.getAttribute('data-slide')) !== state.currentSlide));
      } else {
        navBar.classList.add('hidden');
        cards.forEach(c => c.classList.remove('hidden'));
      }
      document.getElementById('slideSelect').value = state.currentSlide;
      document.getElementById('slideCounter').textContent = `${String(state.currentSlide).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
      document.getElementById('progressBar').style.width = `${(state.currentSlide / totalSlides) * 100}%`;
      document.getElementById('noteSlideRef').value = `Slide ${String(state.currentSlide).padStart(2, '0')}`;

      const isBm = state.bookmarks.some(b => b.slide_id === state.currentSlide);
      const bmBtn = document.getElementById('btnBookmarkSlide');
      bmBtn.textContent = isBm ? '★ 已收藏' : '★ 收藏';
      bmBtn.classList.toggle('bg-amber-600', isBm);
      bmBtn.classList.toggle('text-white', isBm);
    }

    window.setViewMode = function (m) {
      state.viewMode = m;
      document.getElementById('btnModeDeck').className = `px-2 py-1 rounded-md transition ${m === 'deck' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
      document.getElementById('btnModeScroll').className = `px-2 py-1 rounded-md transition ${m === 'scroll' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
      applyViewState();
    };

    window.goToSlide = function (n) {
      state.currentSlide = Math.max(1, Math.min(totalSlides, n));
      if (state.viewMode === 'scroll') {
        const t = document.querySelector(`section[data-slide="${state.currentSlide}"]`);
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

    // Timer (15:00)
    function renderTimer() {
      const m = Math.floor(state.timerSeconds / 60);
      const s = state.timerSeconds % 60;
      document.getElementById('timerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    window.toggleTimer = function () {
      if (state.timerRunning) { clearInterval(state.timerInterval); state.timerRunning = false; }
      else {
        state.timerRunning = true;
        state.timerInterval = setInterval(() => {
          if (state.timerSeconds > 0) { state.timerSeconds--; renderTimer(); }
          else { clearInterval(state.timerInterval); state.timerRunning = false; }
        }, 1000);
      }
    };
    window.resetTimer = function () {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      state.timerSeconds = 900;
      renderTimer();
    };

    // Search
    function runDeckSearch(query) {
      const q = query.trim();
      state.searchQuery = q;
      const dd = document.getElementById('deckSearchDropdown');
      const clearBtn = document.getElementById('clearDeckSearch');
      renderSlides();
      if (!q) {
        dd.classList.add('hidden');
        clearBtn.classList.add('hidden');
        document.getElementById('activeSearchBanner').classList.add('hidden');
        return;
      }
      clearBtn.classList.remove('hidden');
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = [];
      document.querySelectorAll('#slidesContainer > section[data-slide]').forEach(c => {
        const sid = Number(c.getAttribute('data-slide'));
        const s = D.slides[sid - 1];
        const hay = `${s.chapter} ${s.title} ${c.textContent}`.toLowerCase();
        if (terms.every(t => hay.includes(t))) hits.push({ sid, chapter: s.chapter, title: s.title });
      });
      dd.classList.remove('hidden');
      dd.innerHTML = hits.length === 0
        ? `<div class="p-3 text-xs text-slate-500">找不到「${escapeHtml(q)}」</div>`
        : hits.map(h => `
            <button onclick="selectSearchHit(${h.sid})" class="w-full text-left p-3 hover:bg-blue-50 transition block">
              <div class="text-[11px] font-extrabold text-blue-700">Slide ${String(h.sid).padStart(2, '0')}｜${escapeHtml(h.chapter)}</div>
              <div class="text-xs font-bold text-[#0B1F3A] line-clamp-2 mt-0.5">${escapeHtml(h.title)}</div>
            </button>
          `).join('');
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
      if (!q) { banner.classList.add('hidden'); return; }
      banner.classList.remove('hidden');
      document.getElementById('bannerQueryText').textContent = q;
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escaped})`, 'gi');
      const walker = document.createTreeWalker(document.getElementById('slidesContainer'), NodeFilter.SHOW_TEXT, null);
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) {
        if (n.parentElement && !['SCRIPT', 'STYLE', 'SVG', 'TEXT', 'TSPAN', 'OPTION', 'TEXTAREA', 'INPUT'].includes(n.parentElement.tagName.toUpperCase())) {
          if (regex.test(n.nodeValue)) nodes.push(n);
        }
      }
      nodes.forEach(tn => {
        const span = document.createElement('span');
        span.innerHTML = escapeHtml(tn.nodeValue).replace(regex, '<mark class="search-hl">$1</mark>');
        tn.parentNode.replaceChild(span, tn);
      });
    }
    document.getElementById('deckSearchInput').addEventListener('input', e => runDeckSearch(e.target.value));

    // Supabase Notes & Bookmarks
    function renderNotes() {
      const el = document.getElementById('sessionNotesList');
      if (!el) return;
      if (state.notes.length === 0) {
        el.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-slate-400 text-center">本場次尚無團隊共筆，登入後即可紀錄討論與行動。</div>`;
        return;
      }
      el.innerHTML = state.notes.map(n => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex justify-between text-[11px] mb-1">
            <span class="font-bold text-emerald-700">${escapeHtml(n.slide_ref)}｜${escapeHtml(n.author_name)}</span>
            <span class="text-slate-400">${new Date(n.created_at).toLocaleDateString('zh-TW')}</span>
          </div>
          <div class="font-bold text-[#0B1F3A]">${escapeHtml(n.title)}</div>
          <p class="text-slate-600 mt-0.5">${escapeHtml(n.content)}</p>
        </div>
      `).join('');
    }

    window.handleAddNote = async function (e) {
      e.preventDefault();
      const msg = document.getElementById('noteMsg');
      msg.classList.remove('hidden');
      if (!sbClient || !state.user) {
        msg.className = 'text-xs font-bold text-rose-600';
        msg.textContent = '請先點擊右上角「登入」再張貼共筆。';
        return;
      }
      const { error } = await sbClient.from('seminar_notes').insert([{
        seminar_slug: D.slug,
        note_type: document.getElementById('noteType').value,
        slide_ref: document.getElementById('noteSlideRef').value.trim() || 'Slide 01',
        title: document.getElementById('noteTitle').value.trim(),
        content: document.getElementById('noteContent').value.trim(),
        author_name: state.user.email.split('@')[0],
        user_id: state.user.id
      }]);
      if (error) { msg.className = 'text-xs font-bold text-rose-600'; msg.textContent = error.message; return; }
      msg.className = 'text-xs font-bold text-emerald-700';
      msg.textContent = '已同步至 Supabase！';
      document.getElementById('noteTitle').value = '';
      document.getElementById('noteContent').value = '';
      syncSupabase();
    };

    window.bookmarkCurrentSlide = async function () {
      if (!sbClient || !state.user) { openAuthModal(); return; }
      const existing = state.bookmarks.find(b => b.slide_id === state.currentSlide);
      if (existing) await sbClient.from('seminar_bookmarks').delete().eq('id', existing.id);
      else await sbClient.from('seminar_bookmarks').insert([{
        seminar_slug: D.slug,
        slide_id: state.currentSlide,
        slide_title: D.slides[state.currentSlide - 1].title,
        author_name: state.user.email.split('@')[0],
        user_id: state.user.id
      }]);
      syncSupabase();
    };

    async function syncSupabase() {
      const st = document.getElementById('sbNotesStatus');
      if (!sbClient) { st.textContent = '離線靜態模式'; renderNotes(); return; }
      try {
        const { data: { session } } = await sbClient.auth.getSession();
        state.user = session?.user || null;
        const lbl = document.getElementById('authBtnLabel');
        if (state.user) {
          lbl.textContent = state.user.email.split('@')[0];
          document.getElementById('authUserEmail').textContent = state.user.email;
          document.getElementById('authSignedInBox').classList.remove('hidden');
          document.getElementById('authForm').classList.add('hidden');
        } else {
          lbl.textContent = '登入';
          document.getElementById('authSignedInBox').classList.add('hidden');
          document.getElementById('authForm').classList.remove('hidden');
        }
        const [nRes, bRes] = await Promise.all([
          sbClient.from('seminar_notes').select('*').eq('seminar_slug', D.slug).order('created_at', { ascending: false }),
          sbClient.from('seminar_bookmarks').select('*').eq('seminar_slug', D.slug)
        ]);
        if (nRes.data) state.notes = nRes.data;
        if (bRes.data) state.bookmarks = bRes.data;
        state.sbConnected = true;
        st.textContent = '● Supabase RLS 已同步';
        renderNotes();
        applyViewState();
      } catch (e) {
        st.textContent = '離線模式';
        renderNotes();
      }
    }

    window.openAuthModal = () => document.getElementById('authModal').classList.remove('hidden');
    window.closeAuthModal = () => document.getElementById('authModal').classList.add('hidden');
    window.handleSignIn = async function (e) {
      e.preventDefault();
      const { data, error } = await sbClient.auth.signInWithPassword({
        email: document.getElementById('authEmail').value.trim(),
        password: document.getElementById('authPassword').value
      });
      if (error) { const err = document.getElementById('authErrorMsg'); err.textContent = error.message; err.classList.remove('hidden'); return; }
      state.user = data.user; closeAuthModal(); syncSupabase();
    };
    window.handleSignUp = async function () {
      const { error } = await sbClient.auth.signUp({
        email: document.getElementById('authEmail').value.trim(),
        password: document.getElementById('authPassword').value
      });
      const err = document.getElementById('authErrorMsg');
      err.className = error ? 'text-xs text-rose-600 font-semibold' : 'text-xs text-emerald-700 font-semibold';
      err.textContent = error ? error.message : '註冊請求已送出，請至信箱確認或直接登入。';
      err.classList.remove('hidden');
    };
    window.handleSignOut = async function () { await sbClient.auth.signOut(); state.user = null; closeAuthModal(); syncSupabase(); };

    document.addEventListener('keydown', e => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key.toLowerCase() === 'n') toggleNotes();
      if (e.key === '/') { e.preventDefault(); document.getElementById('deckSearchInput').focus(); }
    });

    const params = new URLSearchParams(window.location.search);
    const initQ = params.get('q') || '';
    const hm = window.location.hash.match(/slide-(\d+)/);
    if (hm) state.currentSlide = Math.max(1, Math.min(totalSlides, Number(hm[1])));

    renderSlides();
    if (initQ) {
      document.getElementById('deckSearchInput').value = initQ;
      runDeckSearch(initQ);
      document.getElementById('deckSearchDropdown').classList.add('hidden');
    }
    syncSupabase();
  };
})();
