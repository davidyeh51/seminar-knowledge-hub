// 研討會議知識庫首頁邏輯：目錄渲染、跨場次即時搜尋、Supabase 整合
(function () {
  const cfg = window.SEMINAR_CONFIG;
  let sb = null;
  try {
    if (window.supabase && cfg.supabase.url && cfg.supabase.publishableKey) {
      sb = window.supabase.createClient(cfg.supabase.url, cfg.supabase.publishableKey);
    }
  } catch (e) {
    console.warn('Supabase init error:', e);
  }

  const state = {
    decks: [...window.SEMINAR_LIBRARY],
    searchIndex: [...window.SEMINAR_SEARCH_INDEX],
    activeCategory: '全部',
    user: null,
    actions: [],
    notes: [],
    sbConnected: false
  };

  const CATEGORIES = ['全部', '台灣研討會', '台電研討會', '國際論壇', 'SNEC 光儲展', 'RE+ 國際展會', '書籍／專題研究'];

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function highlightTerm(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark>$1</mark>');
  }

  // ---- Category Tabs ----
  function renderCategoryTabs() {
    const container = document.getElementById('categoryTabs');
    container.innerHTML = CATEGORIES.map(cat => {
      const active = state.activeCategory === cat;
      const count = cat === '全部'
        ? state.decks.length
        : state.decks.filter(d => d.category === cat).length;
      return `
        <button onclick="setCategory('${cat}')"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
            active
              ? 'bg-mckNavy text-white border-mckNavy shadow-sm'
              : 'bg-white text-slate-600 border-slate-300 hover:border-blue-400 hover:text-blue-700'
          }">
          ${escapeHtml(cat)} <span class="ml-1 opacity-75">(${count})</span>
        </button>
      `;
    }).join('');
  }

  window.setCategory = function (cat) {
    state.activeCategory = cat;
    renderCategoryTabs();
    renderCatalog();
  };

  // ---- Catalog Grid ----
  window.renderCatalog = function () {
    const statusFilter = document.getElementById('statusFilter').value;
    const filtered = state.decks.filter(d => {
      const catMatch = state.activeCategory === '全部' || d.category === state.activeCategory;
      const statusMatch = statusFilter === 'all' || (statusFilter === 'published' ? d.status !== 'planned' : d.status === 'planned');
      return catMatch && statusMatch;
    });

    const grid = document.getElementById('catalogGrid');
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">此分類目前尚無資料，可點擊右上角「+ 擴充登記簡報／書籍」新增。</div>`;
      return;
    }

    grid.innerHTML = filtered.map(d => {
      const isPublished = d.status === 'published';
      const isExternal = d.status === 'external';
      const isPlanned = d.status === 'planned';
      const is15Min = d.slug.startsWith('20261202-s');
      const badgeHtml = isPublished
        ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">● ${is15Min ? '已上線 15 分鐘深度簡報' : '已上線 10 分鐘總覽'}</span>`
        : isExternal
        ? `<span class="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold">↗ 已發布外部平台</span>`
        : `<span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold">⏳ 預留擴充槽位</span>`;

      const actionHtml = isPublished
        ? `<a href="${escapeHtml(d.deck_url)}" class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-mckNavy hover:bg-blue-700 text-white text-xs font-extrabold transition shadow-sm">開啟麥肯錫 ${is15Min ? '15 分鐘簡報' : '10 分鐘總覽'}（${d.slide_count} 頁／${d.svg_count} SVG）→</a>`
        : isExternal
        ? `<a href="${escapeHtml(d.deck_url)}" target="_blank" rel="noopener" class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-extrabold transition shadow-sm">前往 RE+ 26 簡報平台（${d.slide_count} 頁）↗</a>`
        : `<button onclick="alert('此槽位對應本地資料夾 ${escapeHtml(d.folder_code)}，已預留擴充框架。準備好逐字稿或 PDF 後，可依 Step 1-3 產出簡報並更新連結！')" class="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition">預留槽位（待匯入簡報）</button>`;

      const tagsHtml = (d.tags || []).slice(0, 5).map(t =>
        `<span onclick="quickSearch('${escapeHtml(t)}')" class="cursor-pointer px-2 py-0.5 rounded bg-slate-100 hover:bg-amber-100 text-slate-700 text-[11px] font-semibold">#${escapeHtml(t)}</span>`
      ).join('');

      return `
        <article class="hub-card bg-white rounded-2xl border ${d.featured ? 'border-amber-400 ring-2 ring-amber-400/20' : 'border-slate-200'} p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="text-[11px] font-extrabold text-mckBlue tracking-wide uppercase">${escapeHtml(d.folder_code)}｜${escapeHtml(d.category)}</span>
              ${badgeHtml}
            </div>
            <h3 class="text-base md:text-lg font-black text-mckNavy leading-snug mb-1.5">${escapeHtml(d.title)}</h3>
            <p class="text-xs font-semibold text-amber-700 mb-2.5">${escapeHtml(d.subtitle)}</p>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">${escapeHtml(d.summary)}</p>
            <div class="flex flex-wrap gap-1.5 mb-4">${tagsHtml}</div>
          </div>
          <div class="pt-3 border-t border-slate-100 space-y-3">
            <div class="flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>📅 ${escapeHtml(d.event_date)}</span>
              <span>🏛️ ${escapeHtml(d.organizer)}</span>
            </div>
            ${actionHtml}
          </div>
        </article>
      `;
    }).join('');
  };

  // ---- Global Search ----
  function runPortalSearch(query) {
    const q = query.trim();
    const sec = document.getElementById('searchResultsSection');
    const clearBtn = document.getElementById('clearSearchBtn');
    const list = document.getElementById('searchResultsList');
    const badge = document.getElementById('searchCountBadge');

    if (!q) {
      sec.classList.add('hidden');
      clearBtn.classList.add('hidden');
      return;
    }
    clearBtn.classList.remove('hidden');
    sec.classList.remove('hidden');

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = [];

    // Match slide-level search index
    state.searchIndex.forEach(item => {
      const hay = `${item.seminar_title} ${item.speaker} ${item.title} ${item.keywords} ${item.snippet}`.toLowerCase();
      if (terms.every(t => hay.includes(t))) {
        matches.push({
          type: 'slide',
          badge: `Slide ${String(item.slide_id).padStart(2, '0')}｜${item.speaker}`,
          title: item.title,
          snippet: item.snippet,
          seminar: item.seminar_title,
          url: `${item.url.split('#')[0]}?q=${encodeURIComponent(q)}#${item.url.split('#')[1]}`
        });
      }
    });

    // Also match deck-level items (like RE+ 26 or planned slots)
    state.decks.forEach(d => {
      if (d.slug === '2026-ai-smart-energy-strategy') return;
      const hay = `${d.title} ${d.subtitle} ${d.summary} ${(d.tags || []).join(' ')} ${d.category}`.toLowerCase();
      if (terms.every(t => hay.includes(t))) {
        matches.push({
          type: 'deck',
          badge: `${d.folder_code}｜${d.category}`,
          title: d.title,
          snippet: d.summary,
          seminar: d.organizer,
          url: d.deck_url,
          external: d.status === 'external'
        });
      }
    });

    badge.textContent = matches.length;
    if (matches.length === 0) {
      list.innerHTML = `<div class="col-span-full py-6 text-center text-xs text-slate-500">找不到「<b>${escapeHtml(q)}</b>」的相關內容，請嘗試其他關鍵字（如 AIDC、26GW、SOFC、台達、永豐餘）。</div>`;
      return;
    }

    list.innerHTML = matches.map(m => `
      <a href="${escapeHtml(m.url)}" ${m.external ? 'target="_blank" rel="noopener"' : ''}
        class="block p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 transition">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[11px] font-extrabold text-blue-700">${escapeHtml(m.badge)}</span>
          <span class="text-[10px] text-slate-400 font-semibold">${escapeHtml(m.seminar)} ${m.external ? '↗' : '→'}</span>
        </div>
        <div class="text-xs font-black text-mckNavy mb-1">${highlightTerm(m.title, q)}</div>
        <p class="text-[11px] text-slate-600 leading-relaxed line-clamp-2">${highlightTerm(m.snippet, q)}</p>
      </a>
    `).join('');
  }

  window.quickSearch = function (term) {
    const input = document.getElementById('portalSearchInput');
    input.value = term;
    runPortalSearch(term);
    input.focus();
  };

  window.clearPortalSearch = function () {
    const input = document.getElementById('portalSearchInput');
    input.value = '';
    runPortalSearch('');
  };

  document.getElementById('portalSearchInput').addEventListener('input', e => {
    runPortalSearch(e.target.value);
  });

  // ---- Supabase Sync & Auth ----
  async function syncSupabase() {
    const statusText = document.getElementById('sbStatusText');
    if (!sb) {
      statusText.textContent = '離線靜態模式';
      renderWorkspacePreview();
      return;
    }

    try {
      const { data: { session } } = await sb.auth.getSession();
      state.user = session?.user || null;
      updateAuthUI();

      const [decksRes, actionsRes, notesRes] = await Promise.all([
        sb.from('seminar_decks').select('*').order('event_date', { ascending: false }),
        sb.from('seminar_actions').select('*').order('code', { ascending: true }),
        sb.from('seminar_notes').select('*').order('created_at', { ascending: false }).limit(8)
      ]);

      if (decksRes.data && decksRes.data.length > 0) {
        // Merge remote decks with local rich metadata
        const mergedMap = new Map(state.decks.map(d => [d.slug, d]));
        decksRes.data.forEach(rd => {
          const local = mergedMap.get(rd.slug);
          mergedMap.set(rd.slug, local ? { ...rd, ...local, status: rd.status || local.status } : rd);
        });
        state.decks = Array.from(mergedMap.values());
      }

      if (actionsRes.data) state.actions = actionsRes.data;
      if (notesRes.data) state.notes = notesRes.data;

      state.sbConnected = true;
      statusText.textContent = 'Supabase RLS 已連線';
      updateKpis();
      renderCategoryTabs();
      renderCatalog();
      renderWorkspacePreview();
    } catch (e) {
      console.warn('Supabase sync fallback:', e);
      statusText.textContent = '離線快取模式';
      renderWorkspacePreview();
    }
  }

  function updateKpis() {
    const publishedCount = state.decks.filter(d => d.status !== 'planned').length;
    const plannedCount = state.decks.filter(d => d.status === 'planned').length;
    document.getElementById('kpiPublished').textContent = publishedCount;
    document.getElementById('kpiPlanned').textContent = `${plannedCount}+`;
    document.getElementById('kpiNodes').textContent = state.searchIndex.length;
    document.getElementById('kpiActions').textContent = state.actions.length || 4;
  }

  function renderWorkspacePreview() {
    const actEl = document.getElementById('portalActionsList');
    const noteEl = document.getElementById('portalNotesList');

    if (state.actions.length === 0) {
      actEl.innerHTML = `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-500">尚無雲端行動項，請點擊右上角「進入完整戰情室」檢視預設四大行動。</div>`;
    } else {
      actEl.innerHTML = state.actions.map(a => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="flex items-center gap-2 mb-0.5">
              <span class="px-1.5 py-0.5 rounded bg-mckNavy text-white font-mono text-[10px] font-bold">${escapeHtml(a.code)}</span>
              <span class="font-bold text-blue-700">${escapeHtml(a.owner_team)}</span>
              <span class="text-slate-400">• ${escapeHtml(a.status)}</span>
            </div>
            <div class="font-bold text-slate-800 truncate">${escapeHtml(a.title)}</div>
          </div>
          <div class="text-right shrink-0">
            <div class="font-mono font-black text-amber-600">${a.progress}%</div>
          </div>
        </div>
      `).join('');
    }

    if (state.notes.length === 0) {
      noteEl.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-slate-500 text-center">尚無團隊共筆筆記。登入 Supabase 後即可在任意簡報頁寫入團隊洞見與會議決策紀錄！</div>`;
    } else {
      noteEl.innerHTML = state.notes.map(n => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-emerald-700">${escapeHtml(n.slide_ref)}｜${escapeHtml(n.author_name)}</span>
            <span class="text-[10px] text-slate-400">${new Date(n.created_at).toLocaleDateString('zh-TW')}</span>
          </div>
          <div class="font-bold text-slate-800">${escapeHtml(n.title)}</div>
          <p class="text-slate-600 mt-0.5">${escapeHtml(n.content)}</p>
        </div>
      `).join('');
    }
  }

  function updateAuthUI() {
    const label = document.getElementById('authBtnLabel');
    const signedBox = document.getElementById('authSignedInBox');
    const form = document.getElementById('authForm');
    if (state.user) {
      label.textContent = `已登入 (${state.user.email.split('@')[0]})`;
      document.getElementById('authUserEmail').textContent = state.user.email;
      signedBox.classList.remove('hidden');
      form.classList.add('hidden');
    } else {
      label.textContent = 'Supabase 團隊登入';
      signedBox.classList.add('hidden');
      form.classList.remove('hidden');
    }
  }

  window.openAuthModal = () => document.getElementById('authModal').classList.remove('hidden');
  window.openAddDeckModal = () => document.getElementById('addDeckModal').classList.remove('hidden');
  window.openSqlModal = () => document.getElementById('sqlModal').classList.remove('hidden');
  window.closeModal = (id) => document.getElementById(id).classList.add('hidden');

  window.handleSignIn = async function (e) {
    e.preventDefault();
    if (!sb) return;
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const errEl = document.getElementById('authErrorMsg');
    errEl.classList.add('hidden');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      errEl.textContent = error.message;
      errEl.classList.remove('hidden');
      return;
    }
    state.user = data.user;
    updateAuthUI();
    closeModal('authModal');
    syncSupabase();
  };

  window.handleSignUp = async function () {
    if (!sb) return;
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const errEl = document.getElementById('authErrorMsg');
    errEl.classList.add('hidden');
    if (!email || !password) {
      errEl.textContent = '請填寫 Email 與密碼（至少 6 碼）';
      errEl.classList.remove('hidden');
      return;
    }
    const { error } = await sb.auth.signUp({ email, password });
    if (error) {
      errEl.textContent = error.message;
      errEl.classList.remove('hidden');
      return;
    }
    errEl.className = 'text-xs text-emerald-700 font-semibold';
    errEl.textContent = '註冊請求已送出！請至信箱確認驗證信（或若已關閉信箱確認則可直接登入）。';
    errEl.classList.remove('hidden');
  };

  window.handleSignOut = async function () {
    if (!sb) return;
    await sb.auth.signOut();
    state.user = null;
    updateAuthUI();
    closeModal('authModal');
  };

  window.handleAddDeck = async function (e) {
    e.preventDefault();
    const msg = document.getElementById('addDeckMsg');
    msg.classList.remove('hidden');
    if (!sb || !state.user) {
      msg.className = 'text-xs font-bold text-rose-600';
      msg.textContent = '請先點擊右上角「Supabase 團隊登入」再登記新簡報。';
      return;
    }
    const slug = document.getElementById('newDeckSlug').value.trim();
    const category = document.getElementById('newDeckCategory').value;
    const folderMap = { '台灣研討會': '1.4.1', '台電研討會': '1.4.2', '國際論壇': '1.4.4', 'SNEC 光儲展': '1.4.5', 'RE+ 國際展會': '1.4.6', '書籍／專題研究': 'BOOK' };
    const payload = {
      slug,
      category,
      folder_code: folderMap[category] || 'EXT',
      title: document.getElementById('newDeckTitle').value.trim(),
      subtitle: document.getElementById('newDeckSubtitle').value.trim() || '預留擴充槽位',
      event_date: document.getElementById('newDeckDate').value,
      organizer: '團隊登記',
      status: 'planned',
      deck_url: document.getElementById('newDeckUrl').value.trim() || `./decks/${slug}.html`,
      summary: document.getElementById('newDeckSummary').value.trim(),
      tags: document.getElementById('newDeckTags').value.split(',').map(s => s.trim()).filter(Boolean),
      slide_count: 0,
      svg_count: 0
    };
    const { error } = await sb.from('seminar_decks').insert([payload]);
    if (error) {
      msg.className = 'text-xs font-bold text-rose-600';
      msg.textContent = '寫入失敗：' + error.message;
      return;
    }
    msg.className = 'text-xs font-bold text-emerald-700';
    msg.textContent = '已成功新增簡報槽位至 Supabase！';
    setTimeout(() => {
      closeModal('addDeckModal');
      syncSupabase();
    }, 800);
  };

  // Init
  renderCategoryTabs();
  renderCatalog();
  updateKpis();
  syncSupabase();
})();
