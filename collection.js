(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const USER_KEY = 'shinee_current_user';
  const STORE_KEY = 'shinee_collection_v1';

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

  const PC_CATS = ['全部', '專輯＋簽售', '演唱會周邊', '生日小卡', '其他／聯名'];
  const MERCH_CATS = ['全部', '手燈・應援', '娃娃・吊飾', '服飾・包袋', '文具・其他'];

  const STATUS_MAP = {
    pending: { label: '待收', next: 'buying' },
    buying: { label: '收購中', next: 'owned' },
    owned: { label: '已收', next: 'pending' }
  };

  let store = { series: [], items: [] };
  let editingSeriesId = null;
  let editingItemId = null;

  const state = {
    member: 'ALL',
    srQuery: '',
    activeSeriesId: null,
    type: 'pc',
    cat: '全部',
    status: 'all',
    itQuery: '',
    selectMode: false,
    selected: new Set()
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('col-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getSafeUser() {
    let user = '';
    try { user = (localStorage.getItem(USER_KEY) || '').trim(); } catch (e) {}
    if (!user) return '';
    return encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
  }

  function loadLocal() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && Array.isArray(saved.series) && Array.isArray(saved.items)) store = saved;
    } catch (e) {}
  }

  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }

  async function pullCloud() {
    const safe = getSafeUser();
    const hint = document.getElementById('col-syncHint');
    if (!safe) { if (hint) hint.textContent = '本機儲存（設定暱稱可雲端同步）'; return; }
    if (hint) hint.textContent = '同步中...';
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}/collection.json`);
      const data = await res.json();
      if (data && typeof data === 'object') {
        store = {
          series: Array.isArray(data.series) ? data.series : [],
          items: Array.isArray(data.items) ? data.items : []
        };
        saveLocal();
        render();
      }
      if (hint) hint.textContent = '已連接雲端同步';
    } catch (e) {
      if (hint) hint.textContent = '離線（本機儲存）';
    }
  }

  async function pushCloud() {
    saveLocal();
    const safe = getSafeUser();
    if (!safe) return;
    try {
      await fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}/collection.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(store)
      });
    } catch (e) {}
  }

  function compressImage(file, maxDim = 480, quality = 0.72) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => resolve(reader.result);
        img.src = reader.result;
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  function renderSeriesList() {
    const allOwned = store.items.filter(x => x.status === 'owned').length;
    const pct = store.items.length ? Math.round((allOwned / store.items.length) * 100) : 0;
    document.getElementById('col-overallTxt').textContent = `${pct}% (${allOwned} / ${store.items.length})`;
    document.getElementById('col-overallFill').style.width = `${pct}%`;

    document.getElementById('col-memberGrid').innerHTML = MEMBERS.map(m => `
      <button type="button" class="col-mem-btn ${state.member === m.id ? 'active' : ''}" data-col-mem="${m.id}">
        <span>${m.emoji}</span><span>${m.label}</span>
      </button>
    `).join('');

    const list = store.series.filter(s => {
      if (state.member !== 'ALL' && s.member !== 'ALL' && s.member !== state.member) return false;
      if (state.srQuery && !`${s.title} ${s.year} ${MEMBER_ZH[s.member] || ''}`.toLowerCase().includes(state.srQuery.toLowerCase())) return false;
      return true;
    });

    const container = document.getElementById('col-seriesListContainer');
    if (!list.length) {
      container.innerHTML = `<div class="col-empty">還沒有系列紀錄 💎<br/>點右上「＋ 新增系列」建立你的第一個收藏系列吧！</div>`;
      return;
    }

    const years = [...new Set(list.map(s => Number(s.year) || 0))].sort((a, b) => b - a);
    container.innerHTML = years.map(y => {
      const ySeries = list.filter(s => (Number(s.year) || 0) === y);
      return `
        <div class="col-year-head">
          <span class="col-year-title">${y || '未分年'}</span>
          <span class="col-year-cnt">${ySeries.length} 個系列</span>
        </div>
        <div class="col-series-list">
          ${ySeries.map(s => {
            const sItems = store.items.filter(i => i.series === s.id);
            const pcs = sItems.filter(i => i.type === 'pc');
            const mcs = sItems.filter(i => i.type === 'merch');
            const pcOwned = pcs.filter(i => i.status === 'owned').length;
            const mcOwned = mcs.filter(i => i.status === 'owned').length;
            return `
              <div class="col-series-item" data-col-open="${esc(s.id)}">
                <div class="col-sr-thumb" style="${s.img ? `background-image:url('${esc(s.img)}')` : `background:${s.bg || MEMBER_BG.ALL}`}">
                  ${s.img ? '' : esc(s.emoji || '💎')}
                </div>
                <div class="col-sr-info">
                  <div class="col-sr-name">${esc(s.title)}</div>
                  <div class="col-sr-meta">
                    <span class="col-sr-pill">🃏 小卡 ${pcOwned} / ${pcs.length}</span>
                    <span class="col-sr-pill merch">🛍️ 周邊 ${mcOwned} / ${mcs.length}</span>
                  </div>
                </div>
                <span class="col-sr-arrow">›</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');
  }

  function renderSeriesDetail() {
    const sr = store.series.find(s => s.id === state.activeSeriesId);
    if (!sr) { state.activeSeriesId = null; render(); return; }

    const srAll = store.items.filter(i => i.series === sr.id);
    const srOwned = srAll.filter(i => i.status === 'owned').length;
    const pct = srAll.length ? Math.round((srOwned / srAll.length) * 100) : 0;

    document.getElementById('col-detailTitle').textContent = `${sr.emoji || '💎'} ${sr.title}`;
    document.getElementById('col-detailSub').textContent = `${sr.year || ''} · ${MEMBER_ZH[sr.member] || 'SHINee'}`;
    document.getElementById('col-detailTxt').textContent = `${pct}% (${srOwned} / ${srAll.length})`;
    document.getElementById('col-detailFill').style.width = `${pct}%`;

    document.getElementById('col-cntPc').textContent = srAll.filter(i => i.type === 'pc').length;
    document.getElementById('col-cntMerch').textContent = srAll.filter(i => i.type === 'merch').length;
    document.querySelectorAll('.col-type-card').forEach(c => c.classList.toggle('active', c.dataset.colType === state.type));

    const cats = state.type === 'pc' ? PC_CATS : MERCH_CATS;
    document.getElementById('col-catLabel').textContent = state.type === 'pc' ? '分類' : '品項';
    document.getElementById('col-catChips').innerHTML = cats.map(c =>
      `<button type="button" class="col-pill ${state.cat === c ? 'active' : ''}" data-col-cat="${c}">${c}</button>`
    ).join('');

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
      if (it.type !== state.type) return false;
      if (state.cat !== '全部' && it.cat !== state.cat) return false;
      if (state.status !== 'all' && it.status !== state.status) return false;
      if (state.itQuery && !`${it.title} ${MEMBER_ZH[it.member] || ''} ${it.cat}`.toLowerCase().includes(state.itQuery.toLowerCase())) return false;
      return true;
    });

    const grid = document.getElementById('col-detailGrid');
    grid.classList.toggle('select-mode', state.selectMode);
    if (!list.length) {
      grid.innerHTML = `<div class="col-empty">這個分類還沒有收藏 👀<br/>點右上「＋ 新增收藏」就能加入！</div>`;
      return;
    }

    grid.innerHTML = list.map(it => {
      const isChecked = state.selected.has(it.id);
      const bg = MEMBER_BG[it.member] || MEMBER_BG.ALL;
      const visual = it.img
        ? `<img src="${esc(it.img)}" alt="${esc(it.title)}" />`
        : `<span class="col-card-emoji">${esc(it.emoji || MEMBER_EM[it.member] || '💎')}</span>`;
      const st = STATUS_MAP[it.status] || STATUS_MAP.pending;
      return `
        <div class="col-card ${it.status || 'pending'} ${isChecked ? 'checked' : ''}" data-col-id="${esc(it.id)}">
          <div class="col-card-img ${it.type === 'merch' ? 'merch' : ''}" style="background:${bg}">
            <span class="col-card-check">${isChecked ? '✓' : ''}</span>
            <span class="col-card-dot">${st.label}</span>
            ${visual}
          </div>
          <div class="col-card-mem">${esc(MEMBER_ZH[it.member] || it.member)}</div>
          <div class="col-card-title">${esc(it.title)}</div>
          <div class="col-card-cat">${esc(it.cat)}</div>
          <div class="col-card-edit-row"><button type="button" class="col-card-edit" data-col-edit-item="${esc(it.id)}">編輯</button></div>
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

  function syncItemModalCats(selectedCat) {
    const t = document.getElementById('col-itType').value;
    const cats = (t === 'pc' ? PC_CATS : MERCH_CATS).slice(1);
    const el = document.getElementById('col-itCat');
    el.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
    if (selectedCat && cats.includes(selectedCat)) el.value = selectedCat;
  }

  function openSeriesModal(sr = null) {
    editingSeriesId = sr ? sr.id : null;
    document.getElementById('col-srModalTitle').textContent = sr ? '✏️ 編輯系列' : '＋ 新增系列';
    document.getElementById('col-srTitle').value = sr ? sr.title : '';
    document.getElementById('col-srYear').value = sr ? (sr.year || 2027) : 2027;
    document.getElementById('col-srMember').value = sr ? (sr.member || 'ALL') : 'ALL';
    document.getElementById('col-srEmoji').value = sr ? (sr.emoji || '💎') : '💎';
    document.getElementById('col-srBg').value = sr ? (sr.bg || 'linear-gradient(135deg,#ccfbf1,#99f6e4)') : 'linear-gradient(135deg,#ccfbf1,#99f6e4)';
    document.getElementById('col-srImgUrl').value = (sr && sr.img && !sr.img.startsWith('data:')) ? sr.img : '';
    document.getElementById('col-srFile').value = '';
    document.getElementById('col-delSeriesBtn').classList.toggle('hidden', !sr);
    document.getElementById('col-seriesModal').classList.add('open');
  }

  function openItemModal(it = null) {
    editingItemId = it ? it.id : null;
    const sr = store.series.find(s => s.id === state.activeSeriesId);
    document.getElementById('col-itModalTitle').textContent = it ? '✏️ 編輯收藏' : '＋ 新增收藏';
    document.getElementById('col-itType').value = it ? it.type : state.type;
    syncItemModalCats(it ? it.cat : '');
    document.getElementById('col-itTitle').value = it ? it.title : '';
    document.getElementById('col-itMember').value = it ? (it.member || 'ALL') : ((sr && sr.member) || 'ALL');
    document.getElementById('col-itStatus').value = it ? (it.status || 'pending') : 'pending';
    document.getElementById('col-itImgUrl').value = (it && it.img && !it.img.startsWith('data:')) ? it.img : '';
    document.getElementById('col-itFile').value = '';
    document.getElementById('col-delItemBtn').classList.toggle('hidden', !it);
    document.getElementById('col-itemModal').classList.add('open');
  }

  // Event delegation
  document.addEventListener('click', e => {
    const memBtn = e.target.closest('[data-col-mem]');
    if (memBtn) { state.member = memBtn.dataset.colMem; render(); return; }

    const openSr = e.target.closest('[data-col-open]');
    if (openSr) {
      state.activeSeriesId = openSr.dataset.colOpen;
      state.type = 'pc'; state.cat = '全部'; state.status = 'all'; state.itQuery = '';
      state.selectMode = false; state.selected.clear();
      document.getElementById('col-itemSearch').value = '';
      render(); return;
    }

    const typeCard = e.target.closest('[data-col-type]');
    if (typeCard) { state.type = typeCard.dataset.colType; state.cat = '全部'; render(); return; }

    const catBtn = e.target.closest('[data-col-cat]');
    if (catBtn) { state.cat = catBtn.dataset.colCat; render(); return; }

    const stBtn = e.target.closest('[data-col-st]');
    if (stBtn) { state.status = stBtn.dataset.colSt; render(); return; }

    const editItemBtn = e.target.closest('[data-col-edit-item]');
    if (editItemBtn) {
      e.stopPropagation();
      const it = store.items.find(x => x.id === editItemBtn.dataset.colEditItem);
      if (it) openItemModal(it);
      return;
    }

    const card = e.target.closest('[data-col-id]');
    if (card) {
      const id = card.dataset.colId;
      if (state.selectMode) {
        if (state.selected.has(id)) state.selected.delete(id); else state.selected.add(id);
        render(); return;
      }
      const it = store.items.find(x => x.id === id);
      if (!it) return;
      it.status = (STATUS_MAP[it.status] || STATUS_MAP.pending).next;
      pushCloud();
      render(); return;
    }

    const batchBtn = e.target.closest('[data-col-batch]');
    if (batchBtn) {
      const nextSt = batchBtn.dataset.colBatch;
      state.selected.forEach(id => {
        const it = store.items.find(x => x.id === id);
        if (it) it.status = nextSt;
      });
      state.selected.clear();
      state.selectMode = false;
      pushCloud();
      render();
      showToast('已批次更新狀態');
      return;
    }

    const closeBtn = e.target.closest('[data-col-close]');
    if (closeBtn) { document.getElementById(closeBtn.dataset.colClose).classList.remove('open'); }
  });

  document.getElementById('col-backBtn').onclick = () => {
    state.activeSeriesId = null; state.selectMode = false; state.selected.clear(); render();
  };
  document.getElementById('col-openAddSeriesBtn').onclick = () => openSeriesModal(null);
  document.getElementById('col-editSeriesBtn').onclick = () => {
    const sr = store.series.find(s => s.id === state.activeSeriesId);
    if (sr) openSeriesModal(sr);
  };
  document.getElementById('col-openAddItemBtn').onclick = () => openItemModal(null);
  document.getElementById('col-selectBtn').onclick = () => {
    state.selectMode = !state.selectMode; state.selected.clear(); render();
  };
  document.getElementById('col-itType').onchange = () => syncItemModalCats('');
  document.getElementById('col-seriesSearch').addEventListener('input', e => { state.srQuery = e.target.value.trim(); render(); });
  document.getElementById('col-itemSearch').addEventListener('input', e => { state.itQuery = e.target.value.trim(); render(); });

  document.querySelectorAll('.col-modal-bg').forEach(bg => {
    bg.addEventListener('click', e => { if (e.target === bg) bg.classList.remove('open'); });
  });

  document.getElementById('col-saveSeriesBtn').onclick = async () => {
    const title = document.getElementById('col-srTitle').value.trim();
    if (!title) { showToast('請填寫系列名稱'); return; }
    const file = document.getElementById('col-srFile').files[0];
    const urlVal = document.getElementById('col-srImgUrl').value.trim();
    const existing = editingSeriesId ? store.series.find(s => s.id === editingSeriesId) : null;
    const img = file ? await compressImage(file, 480, 0.72) : (urlVal || (existing ? existing.img : ''));
    const payload = {
      title,
      year: Number(document.getElementById('col-srYear').value) || 2027,
      member: document.getElementById('col-srMember').value,
      emoji: document.getElementById('col-srEmoji').value.trim() || '💎',
      bg: document.getElementById('col-srBg').value,
      img
    };
    if (existing) Object.assign(existing, payload);
    else store.series.unshift({ id: 'sr-' + Date.now(), ...payload });
    document.getElementById('col-seriesModal').classList.remove('open');
    await pushCloud();
    render();
    showToast(existing ? '已更新系列' : '已建立系列');
  };

  document.getElementById('col-delSeriesBtn').onclick = async () => {
    if (!editingSeriesId) return;
    if (!confirm('確定要刪除這個系列嗎？裡面的收藏也會一起移除。')) return;
    store.series = store.series.filter(s => s.id !== editingSeriesId);
    store.items = store.items.filter(i => i.series !== editingSeriesId);
    if (state.activeSeriesId === editingSeriesId) state.activeSeriesId = null;
    document.getElementById('col-seriesModal').classList.remove('open');
    await pushCloud();
    render();
    showToast('已刪除系列');
  };

  document.getElementById('col-saveItemBtn').onclick = async () => {
    const title = document.getElementById('col-itTitle').value.trim();
    if (!title || !state.activeSeriesId) { showToast('請填寫名稱'); return; }
    const file = document.getElementById('col-itFile').files[0];
    const urlVal = document.getElementById('col-itImgUrl').value.trim();
    const existing = editingItemId ? store.items.find(x => x.id === editingItemId) : null;
    const img = file ? await compressImage(file, 480, 0.72) : (urlVal || (existing ? existing.img : ''));
    const member = document.getElementById('col-itMember').value;
    const payload = {
      type: document.getElementById('col-itType').value,
      cat: document.getElementById('col-itCat').value,
      title,
      member,
      emoji: MEMBER_EM[member] || '💎',
      status: document.getElementById('col-itStatus').value,
      img
    };
    if (existing) Object.assign(existing, payload);
    else store.items.unshift({ id: 'it-' + Date.now(), series: state.activeSeriesId, ...payload });
    state.type = payload.type;
    state.cat = '全部';
    document.getElementById('col-itemModal').classList.remove('open');
    await pushCloud();
    render();
    showToast(existing ? '已更新收藏' : '已加入圖鑑');
  };

  document.getElementById('col-delItemBtn').onclick = async () => {
    if (!editingItemId) return;
    store.items = store.items.filter(x => x.id !== editingItemId);
    document.getElementById('col-itemModal').classList.remove('open');
    await pushCloud();
    render();
    showToast('已刪除項目');
  };

  loadLocal();
  render();
  pullCloud();
})();
