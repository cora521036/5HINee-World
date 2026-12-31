// ==================== 獨立共用行事曆 (Firebase 版 + 各自標籤) ====================
(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const CAL_KEY = 'shinee_calendar';
  const USER_KEY = 'shinee_current_user';
  const CUSTOM_TAGS_KEY = 'shinee_cal_custom_tags_v1';

  const calTypes = ['🎤 演唱會', '🎪 拼盤', '🎂 生日', '🎫 搶票', '🎟️ 領票／取票', '📝 代購開團', '✈️ 韓國發貨', '💰 二補下單', '📦 抵台／到貨'];
  const calStatuses = ['⏳ 未開始', '🔥 進行中', '🏁 已結束'];

  const PRESET_TAGS = [
    { name: '💎 SHINee', color: '#0d9488' },
    { name: '🐰 溫流', color: '#10b981' },
    { name: '🐶 鐘鉉', color: '#0ea5e9' },
    { name: '🐹 KEY', color: '#a855f7' },
    { name: '🐿️ 珉豪', color: '#f97316' },
    { name: '🐥 泰民', color: '#eab308' },
    { name: '🛍️ 代購進度', color: '#6366f1' }
  ];

  const CUSTOM_COLORS = ['#e11d48', '#2563eb', '#059669', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#4f46e5'];

  let currentUser = '';
  let calendarEvents = [];
  let customTags = loadCustomTags();
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let selectedCalDate = getTodayStr();
  let activeTagFilter = 'all';
  let addSelectedTags = [];
  let editSelectedTags = [];
  let editingCalId = null;
  let editingCalScope = '';

  function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function getTodayStr() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadCustomTags() {
    try {
      const raw = localStorage.getItem(CUSTOM_TAGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter(t => t && typeof t === 'string');
      }
    } catch (e) {}
    return [];
  }

  function customTagsEndpoint() { return `${FIREBASE_BASE_URL}/wallet/calendar_custom_tags.json`; }
  function saveCustomTags(skipCloud = false) {
    try { localStorage.setItem(CUSTOM_TAGS_KEY, JSON.stringify(customTags)); } catch (e) {}
    if (!skipCloud) pushCustomTags();
  }
  async function pushCustomTags() {
    try {
      await fetch(customTagsEndpoint(), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customTags)
      });
    } catch (e) {}
  }

  function getAllKnownTags() {
    const names = new Set(PRESET_TAGS.map(t => t.name));
    customTags.forEach(t => names.add(t));
    calendarEvents.forEach(ev => {
      if (Array.isArray(ev.tags)) ev.tags.forEach(t => { if (t) names.add(t); });
    });
    return Array.from(names);
  }

  function getTagColor(name) {
    const preset = PRESET_TAGS.find(t => t.name === name);
    if (preset) return preset.color;
    let hash = 0;
    const str = String(name || '');
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return CUSTOM_COLORS[hash % CUSTOM_COLORS.length];
  }

  function normalizeCal(ev) {
    return {
      id: ev.id ? String(ev.id) : generateId(),
      date: ev.date || getTodayStr(),
      endDate: String(ev.endDate || '').trim(),
      type: ev.type || '🎫 搶票',
      title: ev.title || '',
      status: (ev.status === '✅ 已完成' ? '🏁 已結束' : (ev.status || '⏳ 未開始')),
      author: ev.author || currentUser || '訪客',
      startTime: String(ev.startTime || '').trim(),
      endTime: String(ev.endTime || '').trim(),
      tags: Array.isArray(ev.tags) ? ev.tags.map(t => String(t).trim()).filter(Boolean) : [],
      manualStatus: Boolean(ev.manualStatus)
    };
  }


  function autoFormatHHMM(raw) {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}:${digits.slice(2)}`;
  }

  function normalizeTime24(raw) {
    const s = String(raw || '').trim();
    if (!s) return { valid: true, value: '' };
    const digits = s.replace(/\D/g, '');
    let h, m;
    if (digits.length === 4) {
      h = Number(digits.slice(0, 2));
      m = Number(digits.slice(2, 4));
    } else if (digits.length === 3) {
      h = Number(digits.slice(0, 1));
      m = Number(digits.slice(1, 3));
    } else if (s.includes(':')) {
      const parts = s.split(':');
      h = Number(parts[0]);
      m = parts[1] === '' ? 0 : Number(parts[1]);
    } else if (digits.length === 1 || digits.length === 2) {
      h = Number(digits);
      m = 0;
    } else {
      return { valid: false, value: '' };
    }
    if (Number.isNaN(h) || Number.isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
      return { valid: false, value: '' };
    }
    return { valid: true, value: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
  }

  function formatDateTimeRange(ev) {
    if (!ev) return '';
    const sd = String(ev.date || '').trim();
    const edRaw = String(ev.endDate || '').trim();
    const st = String(ev.startTime || '').trim();
    const et = String(ev.endTime || '').trim();
    const isMulti = edRaw && sd && edRaw > sd;
    if (isMulti) {
      const sPart = st ? `${sd} ${st}` : sd;
      const ePart = et ? `${edRaw} ${et}` : edRaw;
      return `${sPart} → ${ePart}`;
    }
    if (st && et) return `${sd} ${st}–${et}`;
    if (st) return `${sd} ${st}`;
    if (et) return `${sd} 至 ${et}`;
    return sd;
  }

  function eventCoversDate(ev, ds) {
    const dNum = toDateNum(ds);
    const sNum = toDateNum(ev && ev.date);
    if (!dNum || !sNum) return false;
    const eRaw = toDateNum(ev && ev.endDate);
    const eNum = (eRaw && eRaw >= sNum) ? eRaw : sNum;
    return dNum >= sNum && dNum <= eNum;
  }

  function eventCoversMonth(ev, prefix) {
    const s = String((ev && ev.date) || '');
    const e = String((ev && ev.endDate) || '') || s;
    const mStart = `${prefix}-01`;
    const mEnd = `${prefix}-31`;
    if (!s) return false;
    return s <= mEnd && (e >= s ? e : s) >= mStart;
  }

  function sortByDateTime(a, b) {
    const dCmp = String(a.date || '').localeCompare(String(b.date || ''));
    if (dCmp !== 0) return dCmp;
    const at = String(a.startTime || a.endTime || '');
    const bt = String(b.startTime || b.endTime || '');
    if (at && !bt) return -1;
    if (!at && bt) return 1;
    return at.localeCompare(bt);
  }

  function toDateNum(d) {
    return Number(String(d || '').replace(/[^0-9]/g, '').slice(0, 8)) || 0;
  }
  function getEffectiveStatus(ev) {
    if (ev && ev.manualStatus) return (ev.status === '✅ 已完成') ? '🏁 已結束' : (ev.status || '⏳ 未開始');
    const sNum = toDateNum(ev && ev.date);
    const eRaw = toDateNum(ev && ev.endDate);
    const eNum = (eRaw && eRaw >= sNum) ? eRaw : sNum;
    const tNum = toDateNum(getTodayStr());
    if (sNum && tNum) {
      if (sNum <= tNum && tNum <= eNum) return '🔥 進行中';
      if (eNum < tNum) return '🏁 已結束';
    }
    return (ev && ev.status === '✅ 已完成') ? '🏁 已結束' : ((ev && ev.status) || '⏳ 未開始');
  }

  function calEndpoint() { return `${FIREBASE_BASE_URL}/wallet/calendar.json`; }
  function setSyncStatus(t) {
    const el = document.getElementById('c-syncStatus');
    if (el) el.textContent = t;
  }
  function showMsg(t) {
    const el = document.getElementById('c-calMsg');
    if (!el) return;
    el.textContent = t;
    setTimeout(() => { el.textContent = ''; }, 2500);
  }
  function updateUserBadge() {
    const el = document.getElementById('c-userBadge');
    if (el) el.textContent = `👤 ${currentUser || '訪客（點此設暱稱）'}`;
  }
  function saveLocalCache() {
    try { localStorage.setItem(CAL_KEY, JSON.stringify(calendarEvents)); } catch (e) {}
  }
  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(CAL_KEY);
      calendarEvents = raw ? JSON.parse(raw).map(normalizeCal) : [];
    } catch (e) { calendarEvents = []; }
  }

  async function fetchCloudSync(showToast = false) {
    setSyncStatus('🔄 同步中...');
    try {
      const [res, tRes] = await Promise.all([
        fetch(calEndpoint()),
        fetch(customTagsEndpoint()).catch(() => null)
      ]);
      const cData = await res.json();
      if (Array.isArray(cData) && cData.length) calendarEvents = cData.map(normalizeCal);
      else if (cData && Array.isArray(cData.events) && cData.events.length) calendarEvents = cData.events.map(normalizeCal);
      if (tRes && tRes.ok) {
        const tData = await tRes.json();
        if (Array.isArray(tData)) {
          customTags = Array.from(new Set(tData.filter(t => t && typeof t === 'string')));
          saveCustomTags(true);
        } else if (customTags.length) {
          pushCustomTags();
        }
      }
      saveLocalCache();
      renderAll();
      const now = new Date();
      setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
      if (showToast) showMsg('已完成 Firebase 雲端同步！');
    } catch (e) {
      setSyncStatus('⚠️ 離線中（暫用快取）');
    }
  }

  async function pushCalendar() {
    setSyncStatus('🔄 同步中...');
    try {
      await fetch(calEndpoint(), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(calendarEvents)
      });
      const now = new Date();
      setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
    } catch (e) {
      setSyncStatus('⚠️ 連線失敗，暫存本機');
    }
  }

  function renderTagFilterBar() {
    const bar = document.getElementById('c-tagFilterBar');
    if (!bar) return;
    const tags = getAllKnownTags();
    const btns = [
      `<button type="button" class="c-tag-chip ${activeTagFilter === 'all' ? 'active' : ''}" data-filter-tag="all" style="--tag-bg:#0d5c50;">全部 (${calendarEvents.length})</button>`,
      ...tags.map(t => {
        const color = getTagColor(t);
        const count = calendarEvents.filter(ev => ev.tags.includes(t)).length;
        return `<button type="button" class="c-tag-chip ${activeTagFilter === t ? 'active' : ''}" data-filter-tag="${escapeHtml(t)}" style="--tag-bg:${color};"><span class="c-tag-dot"></span><span>${escapeHtml(t)}${count ? ` (${count})` : ''}</span></button>`;
      })
    ];
    bar.innerHTML = btns.join('');
  }

  function renderAddTagPicker() {
    const wrap = document.getElementById('c-addTagPicker');
    if (!wrap) return;
    const tags = getAllKnownTags();
    wrap.innerHTML = tags.map(t => {
      const selected = addSelectedTags.includes(t);
      const isCustom = !PRESET_TAGS.some(p => p.name === t) && customTags.includes(t);
      return `<button type="button" class="c-tag-chip ${selected ? 'active' : ''}" data-add-tag="${escapeHtml(t)}" style="--tag-bg:${getTagColor(t)};">
        <span class="c-tag-dot"></span>
        <span>${escapeHtml(t)}</span>
        ${isCustom ? `<span class="c-tag-remove-x" data-del-custom-tag="${escapeHtml(t)}" title="移除常用自訂標籤">×</span>` : ''}
      </button>`;
    }).join('');
  }

  function renderEditTagPicker(tagsSelected) {
    const tags = getAllKnownTags();
    return `<div class="c-tag-picker" style="margin-bottom:4px;">${tags.map(t => {
      const selected = tagsSelected.includes(t);
      return `<button type="button" class="c-tag-chip ${selected ? 'active' : ''}" data-edit-tag="${escapeHtml(t)}" style="--tag-bg:${getTagColor(t)};">
        <span class="c-tag-dot"></span>
        <span>${escapeHtml(t)}</span>
      </button>`;
    }).join('')}</div>`;
  }

  function getFilteredEvents() {
    if (activeTagFilter === 'all') return calendarEvents;
    return calendarEvents.filter(ev => ev.tags.includes(activeTagFilter));
  }


  function renderCalItem(ev, scope = 'month') {
    const isEdit = editingCalId === ev.id && editingCalScope === scope;
    const typeOpts = calTypes.includes(ev.type) ? calTypes : [ev.type, ...calTypes];
    const tagBadges = (ev.tags || []).map(t =>
      `<span class="c-event-tag" style="--tag-bg:${getTagColor(t)};">${escapeHtml(t)}</span>`
    ).join('');

    const editHtml = isEdit ? `
      <div class="c-edit-box">
        <div style="font-size:11px;font-weight:700;color:#0b463d;">開始日期／時間（24h）</div>
        <div class="c-dt-row">
          <input type="date" class="c-cal-edit-date" value="${escapeHtml(ev.date)}">
          <input type="text" class="c-cal-edit-start c-time-input" inputmode="numeric" maxlength="5" placeholder="HH:MM" value="${escapeHtml(ev.startTime || '')}" aria-label="開始時間">
        </div>
        <div style="font-size:11px;font-weight:700;color:#0b463d;">結束日期／時間（選填，可跨日）</div>
        <div class="c-dt-row">
          <input type="date" class="c-cal-edit-enddate" value="${escapeHtml(ev.endDate || '')}">
          <input type="text" class="c-cal-edit-end c-time-input" inputmode="numeric" maxlength="5" placeholder="HH:MM" value="${escapeHtml(ev.endTime || '')}" aria-label="結束時間">
        </div>
        <div class="c-form-row">
          <select class="c-cal-edit-type">${typeOpts.map(t => `<option value="${escapeHtml(t)}" ${t === ev.type ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}</select>
          <select class="c-cal-edit-status">${calStatuses.map(st => `<option value="${escapeHtml(st)}" ${st === getEffectiveStatus(ev) ? 'selected' : ''}>${escapeHtml(st)}</option>`).join('')}</select>
        </div>
        <input type="text" class="c-cal-edit-title" value="${escapeHtml(ev.title)}" placeholder="事項內容">
        <div style="font-size:12px;font-weight:700;color:#0b463d;margin-top:2px;">🏷️ 標籤</div>
        ${renderEditTagPicker(editSelectedTags)}
        <div class="c-edit-actions">
          <button class="c-small-btn" type="button" data-cal-act="cancel-edit" data-id="${ev.id}" data-scope="${scope}">取消</button>
          <button class="c-small-btn" type="button" style="background:#79e5cb;color:#083d35;" data-cal-act="save-edit" data-id="${ev.id}" data-scope="${scope}">儲存修改</button>
        </div>
      </div>` : '';

    return `
      <div class="c-record-item">
        <div class="c-record-top">
          <div class="c-record-title"><span class="c-record-title-head">${escapeHtml(ev.type)}${tagBadges ? ` ${tagBadges}` : ''}</span><span class="c-record-title-text">${escapeHtml(ev.title)}</span></div>
          <div style="display:flex;gap:5px;flex-shrink:0;">
            <button class="c-small-btn" type="button" data-cal-act="toggle-edit" data-id="${ev.id}" data-scope="${scope}">編輯</button>
            <button class="c-small-btn c-del-btn" type="button" data-cal-act="delete" data-id="${ev.id}" data-scope="${scope}">刪除</button>
          </div>
        </div>
        <div class="c-record-meta">${escapeHtml(formatDateTimeRange(ev))} · 發布人：${escapeHtml(ev.author)}</div>
        <div class="c-record-badges" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <button class="c-badge c-badge-btn" type="button" data-cal-act="status" data-id="${ev.id}" data-scope="${scope}">${escapeHtml(getEffectiveStatus(ev))}</button>
          ${/搶票|領票|取票/.test(ev.type || '') ? `<button class="c-small-btn" type="button" data-cal-act="to-ticketing" data-id="${ev.id}" style="background:#e6faf5;color:#0d5c50;border:1px solid #99e2d2;">🎫 建入搶票</button>` : ''}
          ${/演唱會|拼盤/.test(ev.type || '') ? `<button class="c-small-btn" type="button" data-cal-act="to-setlist" data-id="${ev.id}" style="background:#e6faf5;color:#0d5c50;border:1px solid #99e2d2;">📋 看歌單</button>` : ''}
        </div>
        ${editHtml}
      </div>`;
  }

  function renderCalendar() {
    document.getElementById('c-calMonthLabel').textContent = `${calYear} 年 ${calMonth + 1} 月`;
    const grid = document.getElementById('c-calGrid');
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const todayStr = getTodayStr();
    const prefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
    const sourceEvents = getFilteredEvents();

    let html = '';
    for (let i = 0; i < firstDay; i++) html += '<div class="c-cal-cell empty"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${prefix}-${String(d).padStart(2, '0')}`;
      const evs = sourceEvents.filter(ev => eventCoversDate(ev, ds));
      const dots = evs.slice(0, 4).map(ev => {
        const dotColor = ev.tags && ev.tags.length ? getTagColor(ev.tags[0]) : '#0d5c50';
        const tip = ev.tags && ev.tags.length ? `${ev.tags[0]} · ${ev.title}` : ev.title;
        return `<span class="c-cal-dot" style="background:${dotColor};" title="${escapeHtml(tip)}"></span>`;
      }).join('');
      html += `<div class="c-cal-cell ${ds === todayStr ? 'today' : ''} ${ds === selectedCalDate ? 'selected' : ''}" data-cal-date="${ds}"><div class="c-cal-day-num">${d}</div><div class="c-cal-dot-row">${dots}</div></div>`;
    }
    grid.innerHTML = html;

    const filterSuffix = activeTagFilter === 'all' ? '' : ` · ${activeTagFilter}`;
    document.getElementById('c-calSelectedDateLabel').textContent = `📌 ${selectedCalDate} 進度${filterSuffix}`;
    const dayEvs = sourceEvents.filter(ev => eventCoversDate(ev, selectedCalDate)).sort(sortByDateTime);
    document.getElementById('c-calDayList').innerHTML = dayEvs.length
      ? dayEvs.map(ev => renderCalItem(ev, 'day')).join('')
      : `<div class="c-empty-state">${activeTagFilter === 'all' ? '這天還沒有安排進度' : `這天沒有「${escapeHtml(activeTagFilter)}」的行程`}</div>`;

    document.getElementById('c-calMonthListTitle').textContent = `🗓️ 本月進度總覽${filterSuffix}`;
    const monthEvs = sourceEvents.filter(ev => eventCoversMonth(ev, prefix)).sort(sortByDateTime);
    document.getElementById('c-calMonthList').innerHTML = monthEvs.length
      ? monthEvs.map(ev => renderCalItem(ev, 'month')).join('')
      : `<div class="c-empty-state">${activeTagFilter === 'all' ? '本月還沒有共用進度' : `本月沒有「${escapeHtml(activeTagFilter)}」的行程`}</div>`;
  }

  function renderAll() {
    renderTagFilterBar();
    renderAddTagPicker();
    renderCalendar();
  }

  document.getElementById('c-userBadge').addEventListener('click', () => {
    const name = window.prompt('請輸入你的暱稱（會與記帳本共用身分）：', currentUser || '');
    if (name !== null) {
      currentUser = name.trim();
      try {
        if (currentUser) localStorage.setItem(USER_KEY, currentUser);
        else localStorage.removeItem(USER_KEY);
      } catch (e) {}
      updateUserBadge();
    }
  });

  document.getElementById('c-syncNowBtn').addEventListener('click', () => fetchCloudSync(true));
  document.getElementById('c-calPrevBtn').addEventListener('click', () => {
    calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCalendar();
  });
  document.getElementById('c-calNextBtn').addEventListener('click', () => {
    calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCalendar();
  });

  document.getElementById('c-tagFilterBar').addEventListener('click', e => {
    const btn = e.target.closest('[data-filter-tag]');
    if (!btn) return;
    activeTagFilter = btn.dataset.filterTag;
    renderAll();
  });

  document.getElementById('c-addTagPicker').addEventListener('click', e => {
    const delBtn = e.target.closest('[data-del-custom-tag]');
    if (delBtn) {
      e.stopPropagation();
      const name = delBtn.dataset.delCustomTag;
      customTags = customTags.filter(t => t !== name);
      addSelectedTags = addSelectedTags.filter(t => t !== name);
      if (activeTagFilter === name) activeTagFilter = 'all';
      saveCustomTags();
      renderAll();
      return;
    }
    const btn = e.target.closest('[data-add-tag]');
    if (!btn) return;
    const tag = btn.dataset.addTag;
    if (addSelectedTags.includes(tag)) addSelectedTags = addSelectedTags.filter(t => t !== tag);
    else addSelectedTags.push(tag);
    renderAddTagPicker();
  });

  function handleAddCustomTag() {
    const input = document.getElementById('c-customTagInput');
    const name = input.value.trim();
    if (!name) return;
    if (!PRESET_TAGS.some(p => p.name === name) && !customTags.includes(name)) {
      customTags.push(name);
      saveCustomTags();
    }
    if (!addSelectedTags.includes(name)) addSelectedTags.push(name);
    input.value = '';
    renderAll();
    showMsg(`已加入標籤「${name}」`);
  }

  document.getElementById('c-addCustomTagBtn').addEventListener('click', handleAddCustomTag);
  document.getElementById('c-customTagInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustomTag();
    }
  });

  document.getElementById('c-calGrid').addEventListener('click', e => {
    const cell = e.target.closest('[data-cal-date]'); if (!cell) return;
    selectedCalDate = cell.dataset.calDate;
    document.getElementById('c-calDate').value = selectedCalDate;
  document.addEventListener('input', e => {
    const inp = e.target;
    if (inp && inp.classList && inp.classList.contains('c-time-input')) {
      const formatted = autoFormatHHMM(inp.value);
      if (inp.value !== formatted) inp.value = formatted;
    }
  });
    renderCalendar();
  });

  ['c-calDayList', 'c-calMonthList'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      const editTagBtn = e.target.closest('[data-edit-tag]');
      if (editTagBtn) {
        const tag = editTagBtn.dataset.editTag;
        if (editSelectedTags.includes(tag)) editSelectedTags = editSelectedTags.filter(t => t !== tag);
        else editSelectedTags.push(tag);
        renderCalendar();
        return;
      }

      const btn = e.target.closest('button[data-cal-act]'); if (!btn) return;
      const evId = btn.dataset.id;
      const act = btn.dataset.calAct;
      const scope = btn.dataset.scope || (id === 'c-calDayList' ? 'day' : 'month');
      if (act === 'status') {
        const ev = calendarEvents.find(c => c.id === evId); if (!ev) return;
        const curSt = getEffectiveStatus(ev);
        ev.status = calStatuses[(calStatuses.indexOf(curSt) + 1) % calStatuses.length];
        ev.manualStatus = true;
        saveLocalCache(); renderAll(); pushCalendar();
      } else if (act === 'toggle-edit') {
        if (editingCalId === evId && editingCalScope === scope) {
          editingCalId = null; editingCalScope = ''; editSelectedTags = [];
        } else {
          const ev = calendarEvents.find(c => c.id === evId);
          editingCalId = evId; editingCalScope = scope;
          editSelectedTags = ev && Array.isArray(ev.tags) ? [...ev.tags] : [];
        }
        renderCalendar();
      } else if (act === 'cancel-edit') {
        editingCalId = null; editingCalScope = ''; editSelectedTags = [];
        renderCalendar();
      } else if (act === 'save-edit') {
        const ev = calendarEvents.find(c => c.id === evId); if (!ev) return;
        const card = btn.closest('.c-record-item');
        const newDate = card.querySelector('.c-cal-edit-date').value.trim();
        const newEndDate = card.querySelector('.c-cal-edit-enddate').value.trim();
        const stRes = normalizeTime24(card.querySelector('.c-cal-edit-start').value);
        const etRes = normalizeTime24(card.querySelector('.c-cal-edit-end').value);
        if (!stRes.valid || !etRes.valid) { showMsg('時間格式請輸入 00:00～23:59！'); return; }
        const newStart = stRes.value;
        const newEnd = etRes.value;
        const newType = card.querySelector('.c-cal-edit-type').value;
        const newTitle = card.querySelector('.c-cal-edit-title').value.trim();
        const newStatus = card.querySelector('.c-cal-edit-status').value;
        if (!newDate || !newTitle) return;
        if (newEndDate && newEndDate < newDate) { showMsg('結束日期不能早於開始日期！'); return; }
        const isSameDay = !newEndDate || newEndDate === newDate;
        if (isSameDay && newStart && newEnd && newEnd < newStart) { showMsg('結束時間不能早於開始時間！'); return; }
        const dateChanged = (ev.date !== newDate || (ev.endDate || '') !== newEndDate);
        const statusChanged = (getEffectiveStatus(ev) !== newStatus);
        ev.date = newDate; ev.endDate = newEndDate; ev.startTime = newStart; ev.endTime = newEnd; ev.type = newType; ev.title = newTitle; ev.status = newStatus;
        if (statusChanged) ev.manualStatus = true;
        else if (dateChanged) ev.manualStatus = false;
        ev.tags = [...editSelectedTags];
        editingCalId = null; editingCalScope = ''; editSelectedTags = [];
        saveLocalCache(); renderAll(); pushCalendar();
      }
      if (act === 'to-ticketing') {
      const ev = calendarEvents.find(x => x.id === id);
      if (!ev) return;
      const joinedTags = Array.isArray(ev.tags) ? ev.tags.join(' ') : '';
      let member = 'SHINee';
      const hint = joinedTags + ' ' + (ev.title || '');
      if (/溫流|ONEW/i.test(hint)) member = '溫流';
      else if (/鐘鉉|JONGHYUN/i.test(hint)) member = '鐘鉉';
      else if (/KEY|起範/i.test(hint)) member = 'KEY';
      else if (/珉豪|MINHO/i.test(hint)) member = '珉豪';
      else if (/泰民|TAEMIN/i.test(hint)) member = '泰民';
      const draft = { title: ev.title || '', date: ev.date || '', startTime: ev.startTime || '', member };
      try { localStorage.setItem('shinee_ticketing_draft', JSON.stringify(draft)); } catch (err) {}
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'hub-navigate', tab: 'ticketing' }, '*');
      } else {
        window.location.href = 'ticketing.html';
      }
      return;
    }
    if (act === 'to-setlist') {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'hub-navigate', tab: 'setlist' }, '*');
      } else {
        window.location.href = 'setlist.html';
      }
      return;
    }
        if (act === 'delete') {
        const targetEv = calendarEvents.find(c => c.id === evId);
        if (!confirm(`確定要刪除共用行事曆的「${targetEv ? targetEv.title : '此項目'}」嗎？`)) return;
        calendarEvents = calendarEvents.filter(c => c.id !== evId);
        if (editingCalId === evId) { editingCalId = null; editingCalScope = ''; editSelectedTags = []; }
        saveLocalCache(); renderAll(); pushCalendar();
      }
    });
  });

  document.getElementById('c-addCalBtn').addEventListener('click', () => {
    const title = document.getElementById('c-calTitle').value.trim();
    if (!title) { showMsg('請輸入事項內容！'); return; }
    const date = document.getElementById('c-calDate').value || selectedCalDate;
    const endDate = document.getElementById('c-calEndDate').value.trim();
    const stRes = normalizeTime24(document.getElementById('c-calStartTime').value);
    const etRes = normalizeTime24(document.getElementById('c-calEndTime').value);
    if (!stRes.valid || !etRes.valid) { showMsg('時間格式請輸入 00:00～23:59！'); return; }
    const startTime = stRes.value;
    const endTime = etRes.value;
    if (endDate && endDate < date) { showMsg('結束日期不能早於開始日期！'); return; }
    const isSameDay = !endDate || endDate === date;
    if (isSameDay && startTime && endTime && endTime < startTime) { showMsg('結束時間不能早於開始時間！'); return; }
    calendarEvents.push(normalizeCal({
      id: generateId(),
      date,
      endDate,
      startTime,
      endTime,
      type: document.getElementById('c-calType').value,
      title,
      status: document.getElementById('c-calStatus').value,
      author: currentUser || '訪客',
      tags: [...addSelectedTags]
    }));
    selectedCalDate = date;
    addSelectedTags = [];
    saveLocalCache();
    renderAll();
    document.getElementById('c-calTitle').value = '';
    document.getElementById('c-calEndDate').value = '';
    document.getElementById('c-calStartTime').value = '';
    document.getElementById('c-calEndTime').value = '';
    showMsg('已發布到共用行事曆！');
    pushCalendar();
  });

  try { currentUser = localStorage.getItem(USER_KEY) || ''; } catch (e) {}
  updateUserBadge();
  document.getElementById('c-calDate').value = selectedCalDate;
  loadLocalCache();
  renderAll();
  fetchCloudSync(false);
})();
