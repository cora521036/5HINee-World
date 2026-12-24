(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const USER_KEY = 'shinee_current_user';
  const STATUS_KEY = 'shinee_collection_status_v1';

  const CATALOG = window.SHINEE_COLLECTION_DATA || { series: [], items: [] };

  const MEMBERS = [
    { id: 'ALL', label: '全部', emoji: '💎', bg: 'linear-gradient(135deg,#ccfbf1,#99f6e4)' },
    { id: 'ONEW', label: '溫流', emoji: '🐰', bg: 'linear-gradient(135deg,#d1fae5,#a7f3d0)' },
    { id: 'JONGHYUN', label: '鐘鉉', emoji: '🐶', bg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)' },
    { id: 'KEY', label: 'KEY', emoji: '🐹', bg: 'linear-gradient(135deg,#f3e8ff,#e9d5ff)' },
    { id: 'MINHO', label: '珉豪', emoji: '🐿️', bg: 'linear-gradient(135deg,#ffedd5,#fed7aa)' },
    { id: 'TAEMIN', label: '泰民', emoji: '🐥', bg: 'linear-gradient(135deg,#fef9c3,#fef08a)' }
  ];
  const MEMBER_ZH = Object.fromEntries(MEMBERS.map(m => [m.id, m.label]));
  const MEMBER_EM = Object.fromEntries(MEMBERS.map(m => [m.id, m.emoji]));
  const MEMBER_BG = Object.fromEntries(MEMBERS.map(m => [m.id, m.bg]));

  // Preferred display order for dynamic category tabs inside a series
  const CAT_ORDER = ['專輯', '小卡', '周邊', 'DVD', '藍光'];

  const STATUS_MAP = {
    pending: { label: '待收', next: 'buying' },
    buying: { label: '收購中', next: 'owned' },
    owned: { label: '已收', next: 'pending' }
  };

  let statusMap = {}; // { [itemId]: 'owned' | 'buying' | 'pending' }

  const state = {
    member: 'ALL',
    srQuery: '',
    activeSeriesId: null,
    cat: '全部',
    innerMember: 'ALL',
    status: 'all',
    itQuery: '',
    selectMode: false,
    selected: new Set()
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toDateNum(d) {
    return Number(String(d || '').replace(/[^0-9]/g, '').slice(0, 8)) || 0;
  }

  function showToast(msg) {
    const el = document.getElementById('col-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getStatus(id) {
    return STATUS_MAP[statusMap[id]] ? statusMap[id] : 'pending';
  }

  function getSafeUser() {
    let user = '';
    try { user = (localStorage.getItem(USER_KEY) || '').trim(); } catch (e) {}
    if (!user) return '';
    return encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
  }

  function loadLocal() {
    try {
      const saved = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}');
      if (saved && typeof saved === 'object') statusMap = saved;
    } catch (e) {}
  }

  function saveLocal() {
    try { localStorage.setItem(STATUS_KEY, JSON.stringify(statusMap)); } catch (e) {}
  }

  async function pullCloud() {
    const safe = getSafeUser();
    const hint = document.getElementById('col-syncHint');
    if (!safe) { if (hint) hint.textContent = '本機儲存（設定暱稱可雲端同步）'; return; }
    if (hint) hint.textContent = '同步中...';
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}/collection_status.json`);
      const data = await res.json();
      if (data && typeof data === 'object') {
        statusMap = data;
        saveLocal();
        render();
      }
      if (hint) hint.textContent = '已連接個人雲端同步';
    } catch (e) {
      if (hint) hint.textContent = '離線（本機儲存）';
    }
  }

  async function pushCloud() {
    saveLocal();
    const safe = getSafeUser();
    if (!safe) return;
    try {
      await fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}/collection_status.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(statusMap)
      });
    } catch (e) {}
  }

  function renderSeriesList() {
    const allItems = CATALOG.items || [];
    const allOwned = allItems.filter(x => getStatus(x.id) === 'owned').length;
    const pct = allItems.length ? Math.round((allOwned / allItems.length) * 100) : 0;
    document.getElementById('col-overallTxt').textContent = `${pct}% (${allOwned} / ${allItems.length})`;
    document.getElementById('col-overallFill').style.width = `${pct}%`;

    document.getElementById('col-memberGrid').innerHTML = MEMBERS.map(m => `
      <button type="button" class="col-mem-btn ${state.member === m.id ? 'active' : ''}" data-col-mem="${m.id}">
        <span>${m.emoji}</span><span>${m.label}</span>
      </button>
    `).join('');

    const list = (CATALOG.series || []).filter(s => {
      if (state.member !== 'ALL' && s.member !== 'ALL' && s.member !== state.member) return false;
      if (state.srQuery && !`${s.title} ${s.date || ''} ${s.year || ''} ${MEMBER_ZH[s.member] || ''}`.toLowerCase().includes(state.srQuery.toLowerCase())) return false;
      return true;
    });

    const container = document.getElementById('col-seriesListContainer');
    if (!list.length) {
      container.innerHTML = `<div class="col-empty">目前還沒有符合的系列 💎</div>`;
      return;
    }

    const sorted = [...list].sort((a, b) => toDateNum(b.date) - toDateNum(a.date) || (Number(b.year) || 0) - (Number(a.year) || 0));
    container.innerHTML = `
      <div class="col-series-grid">
        ${sorted.map(s => {
          const sItems = allItems.filter(i => i.series === s.id);
          const sOwned = sItems.filter(i => getStatus(i.id) === 'owned').length;
          const isDone = sItems.length > 0 && sOwned === sItems.length;
          const visual = s.img
            ? `<img src="${esc(s.img)}" alt="${esc(s.title)}" />`
            : `<span>${esc(s.emoji || '💎')}</span>`;
          return `
            <div class="col-sr-card" data-col-open="${esc(s.id)}">
              <div class="col-sr-thumb" style="background:${s.bg || MEMBER_BG[s.member] || MEMBER_BG.ALL}">
                ${visual}
                <span class="col-sr-prog-badge ${isDone ? 'done' : ''}">${sOwned}/${sItems.length}</span>
              </div>
              <div class="col-sr-body">
                <div class="col-sr-name">${esc(s.title)}</div>
                <div class="col-sr-date">${esc(s.date || s.year || '')}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderSeriesDetail() {
    const sr = (CATALOG.series || []).find(s => s.id === state.activeSeriesId);
    if (!sr) { state.activeSeriesId = null; render(); return; }

    const srAll = (CATALOG.items || []).filter(i => i.series === sr.id);
    const srOwned = srAll.filter(i => getStatus(i.id) === 'owned').length;
    const pct = srAll.length ? Math.round((srOwned / srAll.length) * 100) : 0;

    document.getElementById('col-detailTitle').textContent = `${sr.emoji || '💎'} ${sr.title}`;
    document.getElementById('col-detailSub').textContent = `${sr.date || sr.year || ''} · ${MEMBER_ZH[sr.member] || '團體'}`;
    document.getElementById('col-detailTxt').textContent = `${pct}% (${srOwned} / ${srAll.length})`;
    document.getElementById('col-detailFill').style.width = `${pct}%`;

    // Dynamic category tabs: show only categories present in this series
    const rawCats = [...new Set(srAll.map(i => i.cat).filter(Boolean))];
    const cats = rawCats.sort((a, b) => {
      const ia = CAT_ORDER.indexOf(a);
      const ib = CAT_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    const catTabsEl = document.getElementById('col-catTabs');
    if (cats.length <= 1) {
      catTabsEl.innerHTML = cats.map(c => `<button type="button" class="col-cat-tab active">${esc(c)}<span class="cnt">${srAll.length}</span></button>`).join('');
      state.cat = '全部';
    } else {
      const tabList = ['全部', ...cats];
      if (!tabList.includes(state.cat)) state.cat = '全部';
      catTabsEl.innerHTML = tabList.map(c => {
        const cnt = c === '全部' ? srAll.length : srAll.filter(i => i.cat === c).length;
        return `<button type="button" class="col-cat-tab ${state.cat === c ? 'active' : ''}" data-col-cat="${esc(c)}">${esc(c)}<span class="cnt">${cnt}</span></button>`;
      }).join('');
    }

    // Show inner member filter only if series has 2+ distinct members
    const distinctMembers = [...new Set(srAll.map(i => i.member))];
    const memRow = document.getElementById('col-innerMemRow');
    if (distinctMembers.length > 1) {
      memRow.classList.remove('hidden');
      const mOpts = ['ALL', ...distinctMembers.filter(m => m !== 'ALL')];
      if (distinctMembers.includes('ALL')) mOpts.push('ALL_GROUP');
      if (!mOpts.includes(state.innerMember)) state.innerMember = 'ALL';
      document.getElementById('col-innerMemChips').innerHTML = mOpts.map(m => {
        const label = m === 'ALL' ? '全部' : m === 'ALL_GROUP' ? '團體' : (MEMBER_ZH[m] || m);
        return `<button type="button" class="col-pill ${state.innerMember === m ? 'active' : ''}" data-col-imem="${m}">${esc(label)}</button>`;
      }).join('');
    } else {
      memRow.classList.add('hidden');
      state.innerMember = 'ALL';
    }

    document.getElementById('col-statusChips').innerHTML = [
      { k: 'all', l: '全部' },
      { k: 'owned', l: '✅ 已收' },
      { k: 'buying', l: '🛒 收購中' },
      { k: 'pending', l: '⬜ 待收' }
    ].map(s => `<button type="button" class="col-pill ${state.status === s.k ? 'active' : ''}" data-col-st="${s.k}">${s.l}</button>`).join('');

    const selBtn = document.getElementById('col-selectBtn');
    selBtn.classList.toggle('on', state.selectMode);
    selBtn.textContent = state.selectMode ? '完成' : '選取';
    document.getElementById('col-batchBar').classList.toggle('show', state.selectMode && state.selected.size > 0);
    document.getElementById('col-batchCount').textContent = `已選 ${state.selected.size} 項`;

    const list = srAll.filter(it => {
      if (state.cat !== '全部' && it.cat !== state.cat) return false;
      if (state.innerMember === 'ALL_GROUP' && it.member !== 'ALL') return false;
      if (state.innerMember !== 'ALL' && state.innerMember !== 'ALL_GROUP' && it.member !== state.innerMember) return false;
      if (state.status !== 'all' && getStatus(it.id) !== state.status) return false;
      if (state.itQuery && !`${it.title} ${MEMBER_ZH[it.member] || ''} ${it.cat}`.toLowerCase().includes(state.itQuery.toLowerCase())) return false;
      return true;
    });

    const grid = document.getElementById('col-detailGrid');
    grid.classList.toggle('select-mode', state.selectMode);
    if (!list.length) {
      grid.innerHTML = `<div class="col-empty">這個篩選條件下目前沒有項目 👀</div>`;
      return;
    }

    grid.innerHTML = list.map(it => {
      const isChecked = state.selected.has(it.id);
      const stKey = getStatus(it.id);
      const st = STATUS_MAP[stKey];
      const bg = MEMBER_BG[it.member] || MEMBER_BG.ALL;
      const visual = it.img
        ? `<img src="${esc(it.img)}" alt="${esc(it.title)}" />`
        : `<span class="col-card-emoji">${esc(it.emoji || MEMBER_EM[it.member] || '💎')}</span>`;
      return `
        <div class="col-card ${stKey} ${isChecked ? 'checked' : ''}" data-col-id="${esc(it.id)}">
          <div class="col-card-img" style="background:${bg}">
            <span class="col-card-check">${isChecked ? '✓' : ''}</span>
            <span class="col-card-dot">${st.label}</span>
            ${visual}
          </div>
          <div class="col-card-cat">${esc(it.cat)}</div>
          <div class="col-card-title">${esc(it.title)}</div>
        </div>
      `;
    }).join('');
  }

  function render() {
    const inDetail = !!state.activeSeriesId;
    document.getElementById('col-listView').classList.toggle('hidden', inDetail);
    document.getElementById('col-detailView').classList.toggle('hidden', !inDetail);
    if (inDetail) renderSeriesDetail();
    else {
      document.getElementById('col-batchBar').classList.remove('show');
      renderSeriesList();
    }
  }

  document.addEventListener('click', e => {
    const memBtn = e.target.closest('[data-col-mem]');
    if (memBtn) { state.member = memBtn.dataset.colMem; render(); return; }

    const openSr = e.target.closest('[data-col-open]');
    if (openSr) {
      state.activeSeriesId = openSr.dataset.colOpen;
      state.cat = '全部'; state.innerMember = 'ALL'; state.status = 'all'; state.itQuery = '';
      state.selectMode = false; state.selected.clear();
      document.getElementById('col-itemSearch').value = '';
      render(); return;
    }

    const catBtn = e.target.closest('[data-col-cat]');
    if (catBtn) { state.cat = catBtn.dataset.colCat; render(); return; }

    const imemBtn = e.target.closest('[data-col-imem]');
    if (imemBtn) { state.innerMember = imemBtn.dataset.colImem; render(); return; }

    const stBtn = e.target.closest('[data-col-st]');
    if (stBtn) { state.status = stBtn.dataset.colSt; render(); return; }

    const card = e.target.closest('[data-col-id]');
    if (card) {
      const id = card.dataset.colId;
      if (state.selectMode) {
        if (state.selected.has(id)) state.selected.delete(id); else state.selected.add(id);
        render(); return;
      }
      const next = STATUS_MAP[getStatus(id)].next;
      if (next === 'pending') delete statusMap[id];
      else statusMap[id] = next;
      pushCloud();
      render(); return;
    }

    const batchBtn = e.target.closest('[data-col-batch]');
    if (batchBtn) {
      const nextSt = batchBtn.dataset.colBatch;
      state.selected.forEach(id => {
        if (nextSt === 'pending') delete statusMap[id];
        else statusMap[id] = nextSt;
      });
      state.selected.clear();
      state.selectMode = false;
      pushCloud();
      render();
      showToast('已批次更新狀態');
    }
  });

  document.getElementById('col-backBtn').onclick = () => {
    state.activeSeriesId = null; state.selectMode = false; state.selected.clear(); render();
  };
  document.getElementById('col-selectBtn').onclick = () => {
    state.selectMode = !state.selectMode; state.selected.clear(); render();
  };
  document.getElementById('col-seriesSearch').addEventListener('input', e => { state.srQuery = e.target.value.trim(); render(); });
  document.getElementById('col-itemSearch').addEventListener('input', e => { state.itQuery = e.target.value.trim(); render(); });

  loadLocal();
  render();
  pullCloud();
})();
