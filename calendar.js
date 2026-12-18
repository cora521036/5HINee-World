// ==================== 獨立共用行事曆 (Firebase 版) ====================
(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const CAL_KEY = 'shinee_calendar';
  const USER_KEY = 'shinee_current_user';
  const calTypes = ['🎤 演唱會', '🎂 生日', '🎫 搶票', '📝 代購開團', '✈️ 韓國發貨', '🇹🇼 抵台', '💰 二補', '📦 到貨'];
  const calStatuses = ['⏳ 未開始', '🔥 進行中', '✅ 已完成'];

  let currentUser = '';
  let calendarEvents = [];
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let selectedCalDate = getTodayStr();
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
  function normalizeCal(ev) {
    return {
      id: ev.id ? String(ev.id) : generateId(),
      date: ev.date || getTodayStr(),
      type: ev.type || '🎫 搶票',
      title: ev.title || '',
      status: ev.status || '⏳ 未開始',
      author: ev.author || currentUser || '訪客'
    };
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
      const res = await fetch(calEndpoint());
      const cData = await res.json();
      if (Array.isArray(cData) && cData.length) calendarEvents = cData.map(normalizeCal);
      else if (cData && Array.isArray(cData.events) && cData.events.length) calendarEvents = cData.events.map(normalizeCal);
      saveLocalCache();
      renderCalendar();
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

  function renderCalItem(ev, scope = 'month') {
    const isEdit = editingCalId === ev.id && editingCalScope === scope;
    const typeOpts = calTypes.includes(ev.type) ? calTypes : [ev.type, ...calTypes];
    const editHtml = isEdit ? `
      <div class="c-edit-box">
        <div class="c-form-row">
          <input type="date" class="c-cal-edit-date" value="${escapeHtml(ev.date)}">
          <select class="c-cal-edit-type">${typeOpts.map(t => `<option value="${escapeHtml(t)}" ${t === ev.type ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}</select>
        </div>
        <input type="text" class="c-cal-edit-title" value="${escapeHtml(ev.title)}" placeholder="事項內容">
        <select class="c-cal-edit-status">${calStatuses.map(st => `<option value="${escapeHtml(st)}" ${st === ev.status ? 'selected' : ''}>${escapeHtml(st)}</option>`).join('')}</select>
        <div class="c-edit-actions">
          <button class="c-small-btn" type="button" data-cal-act="cancel-edit" data-id="${ev.id}" data-scope="${scope}">取消</button>
          <button class="c-small-btn" type="button" style="background:#79e5cb;color:#083d35;" data-cal-act="save-edit" data-id="${ev.id}" data-scope="${scope}">儲存修改</button>
        </div>
      </div>` : '';
    return `
      <div class="c-record-item">
        <div class="c-record-top">
          <div class="c-record-title">${escapeHtml(ev.type)} · ${escapeHtml(ev.title)}</div>
          <div style="display:flex;gap:5px;flex-shrink:0;">
            <button class="c-small-btn" type="button" data-cal-act="toggle-edit" data-id="${ev.id}" data-scope="${scope}">編輯</button>
            <button class="c-small-btn c-del-btn" type="button" data-cal-act="delete" data-id="${ev.id}" data-scope="${scope}">刪除</button>
          </div>
        </div>
        <div class="c-record-meta">${escapeHtml(ev.date)} · 發布人：${escapeHtml(ev.author)}</div>
        <div class="c-record-badges">
          <button class="c-badge c-badge-btn" type="button" data-cal-act="status" data-id="${ev.id}" data-scope="${scope}">${escapeHtml(ev.status)}</button>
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
    let html = '';
    for (let i = 0; i < firstDay; i++) html += '<div class="c-cal-cell empty"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${prefix}-${String(d).padStart(2, '0')}`;
      const evs = calendarEvents.filter(ev => ev.date === ds);
      html += `<div class="c-cal-cell ${ds === todayStr ? 'today' : ''} ${ds === selectedCalDate ? 'selected' : ''}" data-cal-date="${ds}"><div class="c-cal-day-num">${d}</div><div class="c-cal-dot-row">${evs.slice(0, 4).map(() => '<span class="c-cal-dot"></span>').join('')}</div></div>`;
    }
    grid.innerHTML = html;
    document.getElementById('c-calSelectedDateLabel').textContent = `📌 ${selectedCalDate} 進度`;
    const dayEvs = calendarEvents.filter(ev => ev.date === selectedCalDate);
    document.getElementById('c-calDayList').innerHTML = dayEvs.length
      ? dayEvs.map(ev => renderCalItem(ev, 'day')).join('')
      : '<div class="c-empty-state">這天還沒有安排進度</div>';
    const monthEvs = calendarEvents.filter(ev => (ev.date || '').startsWith(prefix)).sort((a, b) => a.date.localeCompare(b.date));
    document.getElementById('c-calMonthList').innerHTML = monthEvs.length
      ? monthEvs.map(ev => renderCalItem(ev, 'month')).join('')
      : '<div class="c-empty-state">本月還沒有共用進度</div>';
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
  document.getElementById('c-calGrid').addEventListener('click', e => {
    const cell = e.target.closest('[data-cal-date]'); if (!cell) return;
    selectedCalDate = cell.dataset.calDate;
    document.getElementById('c-calDate').value = selectedCalDate;
    renderCalendar();
  });

  ['c-calDayList', 'c-calMonthList'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      const btn = e.target.closest('button[data-cal-act]'); if (!btn) return;
      const evId = btn.dataset.id;
      const act = btn.dataset.calAct;
      const scope = btn.dataset.scope || (id === 'c-calDayList' ? 'day' : 'month');
      if (act === 'status') {
        const ev = calendarEvents.find(c => c.id === evId); if (!ev) return;
        ev.status = calStatuses[(calStatuses.indexOf(ev.status) + 1) % calStatuses.length];
        saveLocalCache(); renderCalendar(); pushCalendar();
      } else if (act === 'toggle-edit') {
        if (editingCalId === evId && editingCalScope === scope) { editingCalId = null; editingCalScope = ''; }
        else { editingCalId = evId; editingCalScope = scope; }
        renderCalendar();
      } else if (act === 'cancel-edit') {
        editingCalId = null; editingCalScope = '';
        renderCalendar();
      } else if (act === 'save-edit') {
        const ev = calendarEvents.find(c => c.id === evId); if (!ev) return;
        const card = btn.closest('.c-record-item');
        const newDate = card.querySelector('.c-cal-edit-date').value.trim();
        const newType = card.querySelector('.c-cal-edit-type').value;
        const newTitle = card.querySelector('.c-cal-edit-title').value.trim();
        const newStatus = card.querySelector('.c-cal-edit-status').value;
        if (!newDate || !newTitle) return;
        ev.date = newDate; ev.type = newType; ev.title = newTitle; ev.status = newStatus;
        editingCalId = null; editingCalScope = '';
        saveLocalCache(); renderCalendar(); pushCalendar();
      } else if (act === 'delete') {
        calendarEvents = calendarEvents.filter(c => c.id !== evId);
        if (editingCalId === evId) { editingCalId = null; editingCalScope = ''; }
        saveLocalCache(); renderCalendar(); pushCalendar();
      }
    });
  });

  document.getElementById('c-addCalBtn').addEventListener('click', () => {
    const title = document.getElementById('c-calTitle').value.trim();
    if (!title) { showMsg('請輸入事項內容！'); return; }
    const date = document.getElementById('c-calDate').value || selectedCalDate;
    calendarEvents.push(normalizeCal({
      id: generateId(),
      date,
      type: document.getElementById('c-calType').value,
      title,
      status: document.getElementById('c-calStatus').value,
      author: currentUser || '訪客'
    }));
    selectedCalDate = date;
    saveLocalCache();
    renderCalendar();
    document.getElementById('c-calTitle').value = '';
    showMsg('已發布到共用行事曆！');
    pushCalendar();
  });

  try { currentUser = localStorage.getItem(USER_KEY) || ''; } catch (e) {}
  updateUserBadge();
  document.getElementById('c-calDate').value = selectedCalDate;
  loadLocalCache();
  renderCalendar();
  fetchCloudSync(false);
})();