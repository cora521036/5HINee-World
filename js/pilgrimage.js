// ==================== 4. 聖地巡遊清單（本地版） ====================
(function () {
  const P_KEY = 'shinee_pilgrimage_v1';
  const MEMBERS = [
    { id: 'SHINee', emoji: '💎', label: 'SHINee' },
    { id: '溫流', emoji: '🐰', label: '溫流' },
    { id: '鐘鉉', emoji: '🐶', label: '鐘鉉' },
    { id: 'KEY', emoji: '🐹', label: 'KEY' },
    { id: '珉豪', emoji: '🐿️', label: '珉豪' },
    { id: '泰民', emoji: '🐥', label: '泰民' }
  ];
  const REGIONS = ['ALL', '韓國', '日本', '台灣'];
  const TYPES = ['ALL', '☕ 咖啡廳', '🍜 餐廳', '🎬 拍攝地', '🏢 地標', '🛍️ 快閃／周邊', '✨ 其他'];

  let spots = [];
  let selectedMember = 'ALL';
  let selectedRegion = 'ALL';
  let selectedType = 'ALL';
  let selectedStatus = 'ALL';
  let editingId = null;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function memberEmoji(name) {
    const found = MEMBERS.find(m => m.id === name);
    return found ? `${found.emoji} ${found.label}` : name;
  }
  function normalizeSpot(s) {
    let googleUrl = s.googleUrl || '';
    let naverUrl = s.naverUrl || '';
    // Backward compatibility with older single mapUrl field
    if (s.mapUrl && !googleUrl && !naverUrl) {
      if (/naver/i.test(s.mapUrl)) naverUrl = s.mapUrl;
      else googleUrl = s.mapUrl;
    }
    return {
      id: s.id || ('p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6)),
      name: s.name || '',
      member: s.member || 'SHINee',
      region: (s.region === '首爾' || s.region === '韓國其他' || !s.region || s.region === '其他') ? '韓國' : s.region,
      type: s.type || '✨ 其他',
      area: s.area || '',
      station: s.station || '',
      googleUrl,
      naverUrl,
      note: s.note || '',
      visited: Boolean(s.visited)
    };
  }
  function normalizeUrl(url) {
    const u = String(url || '').trim();
    if (!u) return '';
    return /^https?:\/\//i.test(u) ? u : 'https://' + u;
  }
  let cloudSync = null;
  function save(skipCloud = false) {
    try { localStorage.setItem(P_KEY, JSON.stringify(spots)); } catch (e) {}
    if (!skipCloud && cloudSync) cloudSync.schedulePush();
  }

  try {
    const raw = localStorage.getItem(P_KEY);
    if (raw) spots = (JSON.parse(raw) || []).map(normalizeSpot);
  } catch (e) { spots = []; }

  const pMemberGrid = document.getElementById('p-memberGrid');
  const pRegionChips = document.getElementById('p-regionChips');
  const pTypeChips = document.getElementById('p-typeChips');
  const pListTitle = document.getElementById('p-listTitle');
  const pFilteredCount = document.getElementById('p-filteredCount');
  const pList = document.getElementById('p-list');
  const pEmpty = document.getElementById('p-empty');
  const pModal = document.getElementById('p-modal');
  const pModalTitle = document.getElementById('p-modalTitle');
  const pSubmitBtn = document.getElementById('p-submitBtn');
  const pForm = document.getElementById('p-form');

  function renderFilters() {
    // Member cards
    pMemberGrid.innerHTML = MEMBERS.map(m => {
      const cnt = spots.filter(s => s.member === m.id).length;
      const active = selectedMember === m.id;
      return `<button type="button" data-p-member="${m.id}" class="p-member-card ${active ? 'active' : ''}">
        <div class="p-member-name">${m.emoji} ${m.label}</div>
        <div class="p-member-count">${cnt} 個</div>
      </button>`;
    }).join('');

    // Region chips
    pRegionChips.innerHTML = REGIONS.map(r => {
      const label = r === 'ALL' ? '全部地區' : r;
      return `<button type="button" data-p-region="${r}" class="p-chip ${selectedRegion === r ? 'active' : ''}">${label}</button>`;
    }).join('');

    // Type chips
    pTypeChips.innerHTML = TYPES.map(t => {
      const label = t === 'ALL' ? '全部類型' : t;
      return `<button type="button" data-p-type="${t}" class="p-chip ${selectedType === t ? 'active' : ''}">${label}</button>`;
    }).join('');

    // Status buttons
    document.querySelectorAll('.p-status-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.pStatus === selectedStatus);
    });
  }

  function renderList() {
    const q = (document.getElementById('p-searchInput').value || '').trim().toLowerCase();
    const visitedCnt = spots.filter(s => s.visited).length;
    const pct = spots.length ? Math.round((visitedCnt / spots.length) * 100) : 0;
    document.getElementById('p-totalCount').textContent = spots.length;
    document.getElementById('p-visitedCount').textContent = visitedCnt;
    const pctEl = document.getElementById('p-progressPct');
    const fillEl = document.getElementById('p-progressFill');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const filtered = spots.filter(s => {
      if (selectedMember !== 'ALL' && s.member !== selectedMember) return false;
      if (selectedRegion !== 'ALL' && s.region !== selectedRegion) return false;
      if (selectedType !== 'ALL' && s.type !== selectedType) return false;
      if (selectedStatus === 'todo' && s.visited) return false;
      if (selectedStatus === 'visited' && !s.visited) return false;
      if (q && !`${s.name} ${s.member} ${s.region} ${s.type} ${s.area} ${s.station} ${s.note}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const titleParts = [];
    if (selectedMember !== 'ALL') titleParts.push(memberEmoji(selectedMember));
    if (selectedRegion !== 'ALL') titleParts.push(selectedRegion);
    if (selectedType !== 'ALL') titleParts.push(selectedType);
    pListTitle.textContent = titleParts.length ? `📌 ${titleParts.join(' · ')}` : '📌 全部聖地地點';
    pFilteredCount.textContent = `顯示 ${filtered.length} 個`;

    if (!filtered.length) {
      pList.innerHTML = '';
      pEmpty.classList.remove('hidden');
    } else {
      pEmpty.classList.add('hidden');
      pList.innerHTML = filtered.map(s => {
        const searchKw = encodeURIComponent([s.name, s.area].filter(Boolean).join(' '));
        const gBtn = s.googleUrl
          ? `<a href="${esc(s.googleUrl)}" target="_blank" rel="noopener noreferrer" class="p-map-btn p-map-google">Google</a>`
          : `<a href="https://www.google.com/maps/search/?api=1&query=${searchKw}" target="_blank" rel="noopener noreferrer" class="p-map-btn p-map-search">搜 Google</a>`;
        const nBtn = s.naverUrl
          ? `<a href="${esc(s.naverUrl)}" target="_blank" rel="noopener noreferrer" class="p-map-btn p-map-naver">Naver</a>`
          : (s.region === '韓國' ? `<a href="https://map.naver.com/p/search/${searchKw}" target="_blank" rel="noopener noreferrer" class="p-map-btn p-map-search-naver">搜 Naver</a>` : '');
        const mapsHtml = [gBtn, nBtn].filter(Boolean).join('');

        return `
        <article class="rounded-2xl border p-4 transition-all flex flex-col justify-between ${s.visited ? 'bg-slate-50 border-slate-200 opacity-85' : 'bg-white border-teal-100 shadow-sm'}">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="text-base font-bold leading-snug ${s.visited ? 'line-through text-slate-500' : 'text-slate-900'}">${esc(s.name)}</h3>
                <div class="flex items-center gap-1.5 flex-wrap mt-1.5">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-800">${esc(memberEmoji(s.member))}</span>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">${esc(s.region)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(s.type)}</span>
                </div>
              </div>
              <div class="flex items-center gap-0.5 shrink-0">
                <button type="button" data-p-act="edit" data-id="${esc(s.id)}" title="編輯" class="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                <button type="button" data-p-act="delete" data-id="${esc(s.id)}" title="刪除" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
              </div>
            </div>
            ${(s.area || s.station) ? `
              <div class="mt-2.5 space-y-1 text-xs text-slate-600">
                ${s.area ? `<p>📍 ${esc(s.area)}</p>` : ''}
                ${s.station ? `<p>🚇 ${esc(s.station)}</p>` : ''}
              </div>` : ''}
            ${s.note ? `<p class="mt-2 text-xs text-slate-600 bg-slate-100/80 rounded-lg px-2.5 py-1.5 leading-relaxed">${esc(s.note)}</p>` : ''}
          </div>
          <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <button type="button" data-p-act="toggle" data-id="${esc(s.id)}" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${s.visited ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
              ${s.visited ? '✅ 已踩點' : '🚩 想去清單'}
            </button>
            ${mapsHtml ? `<div class="flex items-center gap-1.5">${mapsHtml}</div>` : ''}
          </div>
        </article>`;
      }).join('');
    }
    if (window.lucide) lucide.createIcons();
  }

  function renderAll() {
    renderFilters();
    renderList();
  }

  function openAddModal() {
    editingId = null;
    pForm.reset();
    if (selectedMember !== 'ALL') document.getElementById('p-memberInput').value = selectedMember;
    if (selectedRegion !== 'ALL') document.getElementById('p-regionInput').value = selectedRegion;
    if (selectedType !== 'ALL') document.getElementById('p-typeInput').value = selectedType;
    pModalTitle.textContent = '新增聖地巡遊地點';
    pSubmitBtn.textContent = '儲存地點';
    pModal.classList.remove('hidden');
  }

  function openEditModal(id) {
    const s = spots.find(x => x.id === id);
    if (!s) return;
    editingId = id;
    document.getElementById('p-nameInput').value = s.name;
    document.getElementById('p-memberInput').value = s.member;
    document.getElementById('p-regionInput').value = s.region;
    document.getElementById('p-typeInput').value = s.type;
    document.getElementById('p-areaInput').value = s.area;
    document.getElementById('p-stationInput').value = s.station;
    document.getElementById('p-googleInput').value = s.googleUrl;
    document.getElementById('p-naverInput').value = s.naverUrl;
    document.getElementById('p-noteInput').value = s.note;
    pModalTitle.textContent = '編輯聖地巡遊地點';
    pSubmitBtn.textContent = '儲存修改';
    pModal.classList.remove('hidden');
  }

  // Filter events
  pMemberGrid.addEventListener('click', e => {
    const btn = e.target.closest('[data-p-member]');
    if (!btn) return;
    const m = btn.dataset.pMember;
    selectedMember = selectedMember === m ? 'ALL' : m;
    const copyListBtn = document.getElementById('p-copyListBtn');
  if (copyListBtn) {
    copyListBtn.addEventListener('click', async () => {
      const q = (document.getElementById('p-searchInput').value || '').trim().toLowerCase();
      const filtered = spots.filter(s => {
        if (selectedMember !== 'ALL' && s.member !== selectedMember) return false;
        if (selectedRegion !== 'ALL' && s.region !== selectedRegion) return false;
        if (selectedType !== 'ALL' && s.type !== selectedType) return false;
        if (selectedStatus === 'todo' && s.visited) return false;
        if (selectedStatus === 'visited' && !s.visited) return false;
        if (q && !`${s.name} ${s.member} ${s.region} ${s.type} ${s.area} ${s.station} ${s.note}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (!filtered.length) return;
      const text = ['📍 SHINee 聖地巡遊清單', ...filtered.map((s, i) => {
        const parts = [`${i + 1}. ${s.visited ? '✅' : '🚩'} ${s.name}（${memberEmoji(s.member)}・${s.region}）`];
        if (s.area || s.station) parts.push(`   ${[s.area, s.station].filter(Boolean).join(' / ')}`);
        if (s.note) parts.push(`   備註：${s.note}`);
        if (s.googleUrl) parts.push(`   Google：${s.googleUrl}`);
        if (s.naverUrl) parts.push(`   Naver：${s.naverUrl}`);
        return parts.join('\n');
      })].join('\n');
      try { await navigator.clipboard.writeText(text); } catch {
        const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      const old = copyListBtn.textContent;
      copyListBtn.textContent = '✅ 已複製';
      setTimeout(() => { copyListBtn.textContent = old; }, 1600);
    });
  }

  renderAll();
  });
  pRegionChips.addEventListener('click', e => {
    const btn = e.target.closest('[data-p-region]');
    if (!btn) return;
    selectedRegion = btn.dataset.pRegion;
    renderAll();
  });
  pTypeChips.addEventListener('click', e => {
    const btn = e.target.closest('[data-p-type]');
    if (!btn) return;
    selectedType = btn.dataset.pType;
    renderAll();
  });
  document.querySelectorAll('.p-status-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedStatus = btn.dataset.pStatus;
      renderAll();
    });
  });
  document.getElementById('p-searchInput').addEventListener('input', renderList);

  // Modal events
  document.getElementById('p-openAddBtn').addEventListener('click', openAddModal);
  document.getElementById('p-closeModalBtn').addEventListener('click', () => pModal.classList.add('hidden'));
  document.getElementById('p-cancelBtn').addEventListener('click', () => pModal.classList.add('hidden'));

  pForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('p-nameInput').value.trim();
    if (!name) return;
    const payload = {
      name,
      member: document.getElementById('p-memberInput').value,
      region: document.getElementById('p-regionInput').value,
      type: document.getElementById('p-typeInput').value,
      area: document.getElementById('p-areaInput').value.trim(),
      station: document.getElementById('p-stationInput').value.trim(),
      googleUrl: normalizeUrl(document.getElementById('p-googleInput').value),
      naverUrl: normalizeUrl(document.getElementById('p-naverInput').value),
      note: document.getElementById('p-noteInput').value.trim()
    };

    if (editingId) {
      const idx = spots.findIndex(x => x.id === editingId);
      if (idx >= 0) spots[idx] = { ...spots[idx], ...payload };
    } else {
      spots.unshift({
        id: 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        ...payload,
        visited: false
      });
    }
    save();
    pModal.classList.add('hidden');
    renderAll();
  });

  // Card action events
  pList.addEventListener('click', e => {
    const btn = e.target.closest('button[data-p-act]');
    if (!btn) return;
    const id = btn.dataset.id;
    const act = btn.dataset.pAct;
    if (act === 'toggle') {
      const s = spots.find(x => x.id === id);
      if (s) { s.visited = !s.visited; save(); renderList(); }
    } else if (act === 'edit') {
      openEditModal(id);
    } else if (act === 'delete') {
      spots = spots.filter(x => x.id !== id);
      save();
      renderAll();
    }
  });

  renderAll();
  if (window.ShineeSync) {
    cloudSync = window.ShineeSync.create({
      moduleName: 'pilgrimage',
      mountSelector: 'main, .p-container, section',
      getData: () => spots,
      applyData: (cloud) => {
        if (Array.isArray(cloud)) {
          spots = cloud;
          save(true);
          renderAll();
        }
      }
    });
  }
})();
