(function () {
  const STORAGE_KEY = 'shinee_passport_v1';
  const VIEW_KEY = 'shinee_passport_view_v1';

  const MEMBERS = [
    { id: 'SHINee', emoji: '💎' },
    { id: '溫流', emoji: '🐰' },
    { id: '鐘鉉', emoji: '🐶' },
    { id: 'KEY', emoji: '🐹' },
    { id: '珉豪', emoji: '🐿️' },
    { id: '泰民', emoji: '🐥' }
  ];

  const REGIONS = ['ALL', '台灣', '韓國', '日本'];


  function loadShows() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  let cloudSync = null;
  function saveShows(skipCloud = false) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shows));
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  function loadViewMode() {
    const v = localStorage.getItem(VIEW_KEY);
    return v === 'timeline' ? 'timeline' : 'tickets';
  }

  let shows = loadShows();
  let viewMode = loadViewMode();
  let activeMember = 'ALL';
  let activeRegion = 'ALL';
  let activeYear = 'ALL';
  let activeStatus = 'ALL';
  let editingId = null;

  const seenCountEl = document.getElementById('ps-seenCount');
  const upcomingWrapEl = document.getElementById('ps-upcomingWrap');
  const upcomingCountEl = document.getElementById('ps-upcomingCount');
  const regionCountEl = document.getElementById('ps-regionCount');
  const memberGridEl = document.getElementById('ps-memberGrid');
  const regionChipsEl = document.getElementById('ps-regionChips');
  const yearSelectEl = document.getElementById('ps-yearSelect');
  const viewTicketsBtn = document.getElementById('ps-viewTicketsBtn');
  const viewTimelineBtn = document.getElementById('ps-viewTimelineBtn');
  const listTitleEl = document.getElementById('ps-listTitle');
  const filteredCountEl = document.getElementById('ps-filteredCount');
  const ticketListEl = document.getElementById('ps-ticketList');
  const timelineListEl = document.getElementById('ps-timelineList');
  const emptyEl = document.getElementById('ps-empty');
  const toastEl = document.getElementById('ps-toast');

  // Modal elements
  const modal = document.getElementById('ps-modal');
  const modalTitle = document.getElementById('ps-modalTitle');
  const form = document.getElementById('ps-form');
  const titleInput = document.getElementById('ps-titleInput');
  const memberInput = document.getElementById('ps-memberInput');
  const regionInput = document.getElementById('ps-regionInput');
  const statusInput = document.getElementById('ps-statusInput');
  const dateInput = document.getElementById('ps-dateInput');
  const typeInput = document.getElementById('ps-typeInput');
  const venueInput = document.getElementById('ps-venueInput');
  const seatInput = document.getElementById('ps-seatInput');
  const priceInput = document.getElementById('ps-priceInput');
  const friendInput = document.getElementById('ps-friendInput');
  const noteInput = document.getElementById('ps-noteInput');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function memberEmoji(id) {
    const found = MEMBERS.find(m => m.id === id);
    return found ? found.emoji : '💎';
  }

  function getCountdownLabel(dateStr) {
    if (!dateStr) return '即將出發';
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const d = new Date(dateStr + 'T00:00:00');
    const diff = Math.round((d - now) / 86400000);
    if (diff > 0) return `倒數 ${diff} 天`;
    if (diff === 0) return '就是今天！';
    return '即將出發';
  }

  function formatDateParts(dateStr) {
    if (!dateStr) return { year: '未定', md: '--/--', full: '未填日期' };
    const [y, m, d] = dateStr.split('-');
    return {
      year: y || '',
      md: (m && d) ? `${m}/${d}` : dateStr,
      full: `${y}/${m}/${d}`
    };
  }

  function renderMemberGrid() {
    memberGridEl.innerHTML = MEMBERS.map(m => {
      const count = shows.filter(s => s.member === m.id).length;
      const active = activeMember === m.id ? 'active' : '';
      return `
        <button type="button" data-ps-member="${m.id}" class="ps-member-card ${active}">
          <div class="text-xs font-bold text-teal-800">${m.emoji} ${m.id}</div>
          <div class="text-sm font-extrabold text-slate-900 mt-0.5">${count} 場</div>
        </button>
      `;
    }).join('');
  }

  function renderRegionChips() {
    regionChipsEl.innerHTML = REGIONS.map(r => `
      <button type="button" data-ps-region="${r}" class="ps-chip-btn ${activeRegion === r ? 'active' : ''}">
        ${r === 'ALL' ? '全部地區' : r}
      </button>
    `).join('');
  }

  function renderYearOptions() {
    const years = Array.from(new Set(shows.map(s => (s.date || '').slice(0, 4)).filter(Boolean))).sort((a, b) => b.localeCompare(a));
    if (activeYear !== 'ALL' && !years.includes(activeYear)) activeYear = 'ALL';
    yearSelectEl.innerHTML = '<option value="ALL">全部年份</option>' +
      years.map(y => `<option value="${y}">${y} 年</option>`).join('');
    yearSelectEl.value = activeYear;
  }

  function _dateNum(s) {
    const m = String(s || '').trim().match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
    if (!m) return 0;
    return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
  }

  function render() {
    const seenTotal = shows.filter(s => s.status !== 'upcoming').length;
    const upcomingTotal = shows.filter(s => s.status === 'upcoming').length;
    const distinctRegions = new Set(shows.map(s => s.region).filter(Boolean)).size;

    seenCountEl.textContent = seenTotal;
    regionCountEl.textContent = distinctRegions;
    if (upcomingTotal > 0) {
      upcomingCountEl.textContent = upcomingTotal;
      upcomingWrapEl.classList.remove('hidden');
    } else {
      upcomingWrapEl.classList.add('hidden');
    }

    renderMemberGrid();
    renderRegionChips();
    renderYearOptions();

    viewTicketsBtn.classList.toggle('active', viewMode === 'tickets');
    viewTimelineBtn.classList.toggle('active', viewMode === 'timeline');

    const filtered = shows
      .filter(s => {
        if (activeMember !== 'ALL' && s.member !== activeMember) return false;
        if (activeRegion !== 'ALL' && s.region !== activeRegion) return false;
        if (activeYear !== 'ALL' && !(s.date || '').startsWith(activeYear)) return false;
        if (activeStatus === 'seen' && s.status === 'upcoming') return false;
        if (activeStatus === 'upcoming' && s.status !== 'upcoming') return false;
        const kw = (document.getElementById('ps-searchInput')?.value || '').trim().toLowerCase();
        if (kw && !`${s.title} ${s.venue} ${s.seat} ${s.friend} ${s.note} ${s.member} ${s.region}`.toLowerCase().includes(kw)) return false;
        return true;
      })
      .sort((a, b) => _dateNum(b.date) - _dateNum(a.date));

    const titlePrefix = activeMember === 'ALL' ? '全部觀演紀錄' : `${memberEmoji(activeMember)} ${activeMember} 的場次`;
    listTitleEl.textContent = `${viewMode === 'tickets' ? '🎫' : '🗓️'} ${titlePrefix}`;
    filteredCountEl.textContent = `顯示 ${filtered.length} 場`;

    if (filtered.length === 0) {
      ticketListEl.innerHTML = '';
      timelineListEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
    } else {
      emptyEl.classList.add('hidden');
      if (viewMode === 'tickets') {
        ticketListEl.classList.remove('hidden');
        timelineListEl.classList.add('hidden');
        renderTickets(filtered);
      } else {
        ticketListEl.classList.add('hidden');
        timelineListEl.classList.remove('hidden');
        renderTimeline(filtered);
      }
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderMetaChips(s) {
    const chips = [];
    if (s.venue) chips.push(`<span class="ps-meta-chip">🏟️ ${esc(s.venue)}</span>`);
    if (s.seat) chips.push(`<span class="ps-meta-chip">💺 ${esc(s.seat)}</span>`);
    if (s.price) chips.push(`<span class="ps-meta-chip">💰 ${esc(s.price)}</span>`);
    if (s.friend) chips.push(`<span class="ps-meta-chip">👯 ${esc(s.friend)}</span>`);
    return chips.join('');
  }

  function renderTickets(list) {
    ticketListEl.innerHTML = list.map(s => {
      const dp = formatDateParts(s.date);
      const isUpcoming = s.status === 'upcoming';
      return `
        <article class="ps-ticket ${isUpcoming ? 'upcoming' : ''}">
          <div class="ps-ticket-main space-y-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">${memberEmoji(s.member)} ${esc(s.member)}</span>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">${esc(s.region || '')}</span>
              <span class="text-[11px] font-semibold text-teal-700">${esc(s.type || '')}</span>
            </div>
            <h4 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug break-words">${esc(s.title)}</h4>
            <div class="flex flex-wrap gap-1.5">
              ${renderMetaChips(s)}
            </div>
            ${s.note ? `<p class="text-xs text-slate-600 leading-relaxed pt-0.5">${esc(s.note)}</p>` : ''}
          </div>
          <div class="ps-ticket-stub">
            <span class="ps-stamp ${isUpcoming ? 'upcoming' : ''}">${isUpcoming ? getCountdownLabel(s.date) : '已達成'}</span>
            <div class="text-[11px] font-bold text-slate-500 leading-none mt-1">${esc(dp.year)}</div>
            <div class="text-sm font-extrabold text-teal-950 leading-none">${esc(dp.md)}</div>
            <div class="flex items-center gap-1 mt-1">
              <button type="button" class="ps-icon-btn" data-ps-edit="${esc(s.id)}" title="編輯">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
              </button>
              <button type="button" class="ps-icon-btn danger" data-ps-del="${esc(s.id)}" title="刪除">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14H6L5 6"></path></svg>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderTimeline(list) {
    const groups = new Map();
    list.forEach(s => {
      const y = (s.date || '').slice(0, 4) || '未定年份';
      if (!groups.has(y)) groups.set(y, []);
      groups.get(y).push(s);
    });

    let html = '';
    groups.forEach((items, year) => {
      html += `
        <section class="space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="text-sm font-extrabold text-teal-950 bg-white border border-teal-200 px-3 py-0.5 rounded-full shadow-xs">${esc(year)}</span>
            <span class="text-xs font-bold text-teal-700">${items.length} 場</span>
          </div>
          <div class="ps-year-rail space-y-2.5">
            ${items.map(s => {
              const dp = formatDateParts(s.date);
              const isUpcoming = s.status === 'upcoming';
              return `
                <article class="ps-tl-item ${isUpcoming ? 'upcoming' : ''}">
                  <span class="ps-tl-dot"></span>
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0 space-y-1.5">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-xs font-extrabold text-teal-800">${esc(dp.md)}</span>
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">${memberEmoji(s.member)} ${esc(s.member)}</span>
                        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${isUpcoming ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}">${isUpcoming ? `⏳ ${getCountdownLabel(s.date)}` : '✅ 已看完'}</span>
                        <span class="text-[11px] font-semibold text-slate-500">${esc(s.region || '')}</span>
                      </div>
                      <h4 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug break-words">${esc(s.title)}</h4>
                      <div class="flex flex-wrap gap-1.5">${renderMetaChips(s)}</div>
                      ${s.note ? `<p class="text-xs text-slate-600 leading-relaxed">${esc(s.note)}</p>` : ''}
                    </div>
                    <div class="flex items-center gap-0.5 shrink-0">
                      <button type="button" class="ps-icon-btn" data-ps-edit="${esc(s.id)}" title="編輯">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                      </button>
                      <button type="button" class="ps-icon-btn danger" data-ps-del="${esc(s.id)}" title="刪除">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14H6L5 6"></path></svg>
                      </button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    });
    timelineListEl.innerHTML = html;
  }

  // 事件：篩選
  memberGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ps-member]');
    if (!btn) return;
    const m = btn.dataset.psMember;
    activeMember = (activeMember === m) ? 'ALL' : m;
    const psSearchEl = document.getElementById('ps-searchInput');
  if (psSearchEl) psSearchEl.addEventListener('input', render);
  const psCopyBtn = document.getElementById('ps-copySummaryBtn');
  if (psCopyBtn) {
    psCopyBtn.addEventListener('click', async () => {
      const seen = shows.filter(s => s.status !== 'upcoming');
      const up = shows.filter(s => s.status === 'upcoming');
      const regions = Array.from(new Set(shows.map(s => s.region).filter(Boolean))).join('、');
      const lines = [
        `🎫 5HINee 觀演護照戰績`,
        `已達成 ${seen.length} 場${up.length ? `｜即將出發 ${up.length} 場` : ''}${regions ? `｜足跡：${regions}` : ''}`,
        ...seen.slice(0, 15).map(s => `• ${s.date || '未定'} ${s.title}${s.venue ? `（${s.venue}）` : ''}`)
      ];
      const text = lines.join('\n');
      try { await navigator.clipboard.writeText(text); } catch {
        const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      showToast('已複製觀演戰績！');
    });
  }


  render();
  });

  regionChipsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ps-region]');
    if (!btn) return;
    activeRegion = btn.dataset.psRegion;
    render();
  });

  yearSelectEl.addEventListener('change', () => {
    activeYear = yearSelectEl.value;
    render();
  });

  document.querySelectorAll('[data-ps-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeStatus = btn.dataset.psStatus;
      document.querySelectorAll('[data-ps-status]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // 切換票根 / 時間軸
  viewTicketsBtn.addEventListener('click', () => {
    viewMode = 'tickets';
    localStorage.setItem(VIEW_KEY, viewMode);
    render();
  });
  viewTimelineBtn.addEventListener('click', () => {
    viewMode = 'timeline';
    localStorage.setItem(VIEW_KEY, viewMode);
    render();
  });

  // 編輯 / 刪除委派
  function handleListClick(e) {
    const editBtn = e.target.closest('[data-ps-edit]');
    if (editBtn) {
      const s = shows.find(x => x.id === editBtn.dataset.psEdit);
      if (!s) return;
      editingId = s.id;
      modalTitle.textContent = '編輯觀演紀錄';
      titleInput.value = s.title || '';
      memberInput.value = s.member || 'SHINee';
      regionInput.value = s.region || '台灣';
      statusInput.value = s.status || 'seen';
      dateInput.value = s.date || '';
      typeInput.value = s.type || '🎤 演唱會';
      venueInput.value = s.venue || '';
      seatInput.value = s.seat || '';
      priceInput.value = s.price || '';
      friendInput.value = s.friend || '';
      noteInput.value = s.note || '';
      modal.classList.remove('hidden');
      titleInput.focus();
      return;
    }

    const delBtn = e.target.closest('[data-ps-del]');
    if (delBtn) {
      const s = shows.find(x => x.id === delBtn.dataset.psDel);
      if (!s) return;
      if (confirm(`確定要刪除「${s.title}」的票根紀錄嗎？`)) {
        shows = shows.filter(x => x.id !== s.id);
        saveShows();
        render();
        showToast('已刪除紀錄');
      }
    }
  }
  ticketListEl.addEventListener('click', handleListClick);
  timelineListEl.addEventListener('click', handleListClick);

  // Modal 開關與儲存
  document.getElementById('ps-openAddBtn').addEventListener('click', () => {
    editingId = null;
    modalTitle.textContent = '新增觀演紀錄';
    form.reset();
    memberInput.value = activeMember !== 'ALL' ? activeMember : 'SHINee';
    regionInput.value = activeRegion !== 'ALL' ? activeRegion : '台灣';
    statusInput.value = 'seen';
    modal.classList.remove('hidden');
    titleInput.focus();
  });

  function closeModal() { modal.classList.add('hidden'); }
  document.getElementById('ps-closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('ps-cancelBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const date = dateInput.value;
    if (!title || !date) return;

    const record = {
      id: editingId || `ps_${Date.now()}`,
      title,
      member: memberInput.value,
      region: regionInput.value,
      status: statusInput.value,
      date,
      type: typeInput.value,
      venue: venueInput.value.trim(),
      seat: seatInput.value.trim(),
      price: priceInput.value.trim(),
      friend: friendInput.value.trim(),
      note: noteInput.value.trim()
    };

    if (editingId) {
      const idx = shows.findIndex(x => x.id === editingId);
      if (idx !== -1) shows[idx] = record;
      showToast('已更新票根紀錄');
    } else {
      shows.unshift(record);
      showToast('已新增觀演票根');
    }

    saveShows();
    closeModal();
    render();
  });

  render();
  try {
    const rawDraft = localStorage.getItem('shinee_passport_draft');
    if (rawDraft) {
      localStorage.removeItem('shinee_passport_draft');
      const d = JSON.parse(rawDraft);
      if (d && typeof d === 'object') {
        editingId = null;
        modalTitle.textContent = '新增觀演紀錄（已從歌單帶入）';
        titleInput.value = d.title || '';
        memberInput.value = d.member || 'SHINee';
        regionInput.value = ['台灣', '韓國', '日本'].includes(d.region) ? d.region : '台灣';
        statusInput.value = d.status === 'upcoming' ? 'upcoming' : 'seen';
        dateInput.value = d.date || '';
        typeInput.value = d.type || '🎤 演唱會';
        venueInput.value = d.venue || '';
        seatInput.value = '';
        priceInput.value = '';
        friendInput.value = '';
        noteInput.value = '';
        modal.classList.remove('hidden');
        setTimeout(() => seatInput.focus(), 120);
      }
    }
  } catch (e) {}
    if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'passport',
      mountSelector: '#hub-passport',
      getData: () => shows,
      applyData: (cloud) => {
        if (Array.isArray(cloud)) {
          shows = cloud;
          saveShows(true);
          render();
        }
      }
    });
  }
})();
