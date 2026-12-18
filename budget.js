const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
// ==================== 3. 記帳本 (5HINeeWorld Wallet -> Firebase 版) ====================
    (function () {
      const RECORDS_KEY = 'shinee_records';
      const CAL_KEY = 'shinee_calendar';
      const USER_KEY = 'shinee_current_user';
      const quotes = [
        '💎 只要我們在一起，SHINee World 就會一直閃耀。',
        '💎 五道光芒聚在一起，才是完整的湖水綠。',
        '💎 今天的應援與收藏，都是以後最亮晶晶的回憶。',
        '💎 慢慢走也沒關係，我們會一直陪著彼此走下去。',
        '💎 每次打開這片湖水綠，心情就會瞬間被治癒。',
        '💎 錢包雖然變薄了，但心靈的幸福感滿出來了！'
      ];
      const progressStages = ['📝 已跟團', '✈️ 韓國已發', '🇹🇼 抵台待寄', '📦 已到貨'];
      const calStatuses = ['⏳ 未開始', '🔥 進行中', '✅ 已完成'];
      const defaultRates = { KRW: 0.024, JPY: 0.215, USD: 32.5, CNY: 4.5 };

      let currentUser = '';
      let records = [];
      let calendarEvents = [];
      let currentFilter = 'all';
      let editingId = null;
      let quoteIndex = Math.floor(Math.random() * quotes.length);
      let liveRates = { ...defaultRates };
      let calYear = new Date().getFullYear();
      let calMonth = new Date().getMonth();
      let selectedCalDate = getTodayStr();

      function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
      function getTodayStr() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      }
      function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
      function normalizeRecord(r) {
        return {
          id: r.id ? String(r.id) : generateId(), owner: r.owner || currentUser || '', date: r.date || getTodayStr(),
          member: r.member || '💎 SHINee', category: r.category || '💿 專輯', source: r.source || '',
          payMethod: r.payMethod || '💰 匯款', settled: r.settled || '🔸 未結清', progress: r.progress || '📝 已跟團',
          item: r.item || '', price: Number(r.price) || 0, extra: Number(r.extra) || 0
        };
      }
      function normalizeCal(ev) {
        return { id: ev.id ? String(ev.id) : generateId(), date: ev.date || getTodayStr(), type: ev.type || '🎫 搶票', title: ev.title || '', status: ev.status || '⏳ 未開始', author: ev.author || currentUser || '' };
      }
      function saveLocalCache() {
        try {
          if (currentUser) localStorage.setItem(`${RECORDS_KEY}_${currentUser}`, JSON.stringify(records));
          localStorage.setItem(CAL_KEY, JSON.stringify(calendarEvents));
        } catch (e) {}
      }
      function loadLocalCache() {
        try {
          if (currentUser) {
            const rawR = localStorage.getItem(`${RECORDS_KEY}_${currentUser}`);
            records = rawR ? JSON.parse(rawR).map(normalizeRecord) : [];
          }
          const rawC = localStorage.getItem(CAL_KEY);
          calendarEvents = rawC ? JSON.parse(rawC).map(normalizeCal) : [];
        } catch (e) { records = []; calendarEvents = []; }
      }
      function setSyncStatus(t) { const el = document.getElementById('b-syncStatus'); if (el) el.textContent = t; }
      function showMsg(id, t) { const el = document.getElementById(id); if (el) { el.textContent = t; setTimeout(() => { el.textContent = ''; }, 2500); } }

      function userEndpoint() { return `${FIREBASE_BASE_URL}/wallet/users/${encodeURIComponent(currentUser.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'))}.json`; }
      function calEndpoint() { return `${FIREBASE_BASE_URL}/wallet/calendar.json`; }

      async function fetchCloudSync(showToast = false) {
        if (!currentUser) return;
        setSyncStatus('🔄 同步中...');
        try {
          const [uRes, cRes] = await Promise.all([fetch(userEndpoint()), fetch(calEndpoint())]);
          const uData = await uRes.json();
          const cData = await cRes.json();
          if (Array.isArray(uData) && uData.length) records = uData.map(normalizeRecord);
          else if (uData && Array.isArray(uData.records) && uData.records.length) records = uData.records.map(normalizeRecord);
          if (Array.isArray(cData) && cData.length) calendarEvents = cData.map(normalizeCal);
          else if (cData && Array.isArray(cData.events) && cData.events.length) calendarEvents = cData.events.map(normalizeCal);
          saveLocalCache(); renderList(); renderStats(); renderCalendar();
          const now = new Date();
          setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
          if (showToast) showMsg('b-msg', '已完成 Firebase 雲端同步！');
        } catch (e) { setSyncStatus('⚠️ 離線中（暫用快取）'); }
      }

      async function pushUserRecords() {
        if (!currentUser) return;
        setSyncStatus('🔄 同步中...');
        try {
          await fetch(userEndpoint(), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(records) });
          const now = new Date();
          setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
        } catch (e) { setSyncStatus('⚠️ 連線失敗，暫存本機'); }
      }

      async function pushCalendar() {
        setSyncStatus('🔄 同步中...');
        try {
          await fetch(calEndpoint(), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(calendarEvents) });
          const now = new Date();
          setSyncStatus(`☁️ Firebase 已同步 (${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')})`);
        } catch (e) { setSyncStatus('⚠️ 連線失敗，暫存本機'); }
      }

      function enterWithUsername() {
        const username = document.getElementById('b-authUsername').value.trim();
        if (!username) { showMsg('b-authMsg', '請輸入你的暱稱！'); return; }
        currentUser = username;
        try { localStorage.setItem(USER_KEY, currentUser); } catch (e) {}
        loadLocalCache(); enterApp();
      }

      function enterApp() {
        document.getElementById('b-authView').style.display = 'none';
        document.getElementById('b-appView').style.display = 'block';
        document.getElementById('b-userBadge').textContent = `👤 ${currentUser}`;
        document.getElementById('b-date').value = getTodayStr();
        document.getElementById('b-calDate').value = selectedCalDate;
        renderList(); renderStats(); renderCalendar(); fetchCloudSync(false);
        const hSub = (window.location.hash || '').replace('#', '');
        if (['input', 'list', 'cal', 'stats', 'fx'].includes(hSub)) switchTab(hSub);
      }
      window.addEventListener('hashchange', () => {
        const hSub = (window.location.hash || '').replace('#', '');
        if (['input', 'list', 'cal', 'stats', 'fx'].includes(hSub)) switchTab(hSub);
      });

      function addRecord() {
        const item = document.getElementById('b-item').value.trim();
        const price = Number(document.getElementById('b-price').value);
        if (!item || !price || price <= 0) { showMsg('b-msg', '請輸入品項名稱與正確金額！'); return; }
        records.unshift(normalizeRecord({
          id: generateId(), owner: currentUser, date: document.getElementById('b-date').value || getTodayStr(),
          member: document.getElementById('b-member').value, category: document.getElementById('b-category').value,
          source: document.getElementById('b-source').value.trim(), payMethod: document.getElementById('b-payMethod').value,
          settled: document.getElementById('b-settled').value, progress: '📝 已跟團', item, price, extra: 0
        }));
        saveLocalCache(); renderList(); renderStats();
        document.getElementById('b-item').value = ''; document.getElementById('b-price').value = '';
        showMsg('b-msg', '已加入我的紀錄！'); pushUserRecords();
      }

      function renderList() {
        const listEl = document.getElementById('b-list');
        const keyword = (document.getElementById('b-searchInput').value || '').trim().toLowerCase();
        const filtered = records.filter(r => {
          if (currentFilter === 'unarrived' && r.progress === '📦 已到貨') return false;
          if (currentFilter === 'unsettled' && r.settled === '✅ 已結清') return false;
          if (keyword && !`${r.item} ${r.source} ${r.member} ${r.category}`.toLowerCase().includes(keyword)) return false;
          return true;
        }).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.id || '').localeCompare(String(a.id || '')));
        if (!filtered.length) { listEl.innerHTML = '<div class="b-empty-state">目前沒有符合條件的紀錄 💎</div>'; return; }
        listEl.innerHTML = filtered.map(r => {
          const sum = (Number(r.price) || 0) + (Number(r.extra) || 0);
          const metaText = `${[r.member, r.category, r.source].filter(Boolean).join(' · ')} (${r.date})`;
          const isEdit = editingId === r.id;
          return `<div class="b-record-item"><div class="b-record-top"><div class="b-record-title">${escapeHtml(r.item)}</div><div class="b-record-price">NT$ ${sum.toLocaleString()}</div></div><div class="b-record-meta">${escapeHtml(metaText)}</div><div class="b-record-badges"><span class="b-badge">${escapeHtml(r.payMethod)}</span><button class="b-badge b-badge-btn" type="button" data-b-act="progress" data-id="${r.id}">${escapeHtml(r.progress)}</button><button class="b-badge b-badge-btn" type="button" data-b-act="settled" data-id="${r.id}">${escapeHtml(r.settled)}</button></div><div class="b-extra-row"><input type="number" id="b-extra-${r.id}" value="${r.extra || 0}" placeholder="二補金額"><button class="b-small-btn" type="button" data-b-act="extra" data-id="${r.id}">更新二補</button><button class="b-small-btn" type="button" data-b-act="toggle-edit" data-id="${r.id}">✏️ 編輯</button><button class="b-small-btn b-del-btn" type="button" data-b-act="delete" data-id="${r.id}">刪除</button></div>${isEdit ? `<div class="b-edit-box"><input type="text" id="b-edit-item-${r.id}" value="${escapeHtml(r.item)}" placeholder="品項名稱"><input type="text" id="b-edit-source-${r.id}" value="${escapeHtml(r.source)}" placeholder="購買來源"><input type="number" id="b-edit-price-${r.id}" value="${r.price}" placeholder="本體金額"><div class="b-edit-actions"><button class="b-small-btn" type="button" data-b-act="cancel-edit" data-id="${r.id}">取消</button><button class="b-small-btn" type="button" data-b-act="save-edit" data-id="${r.id}">儲存修改</button></div></div>` : ''}</div>`;
        }).join('');
      }

      document.getElementById('b-list').addEventListener('click', e => {
        const btn = e.target.closest('button[data-b-act]'); if (!btn) return;
        const id = btn.dataset.id; const act = btn.dataset.bAct; const rec = records.find(r => r.id === id); if (!rec) return;
        if (act === 'progress') { rec.progress = progressStages[(progressStages.indexOf(rec.progress) + 1) % progressStages.length]; saveLocalCache(); renderList(); pushUserRecords(); }
        else if (act === 'settled') { rec.settled = rec.settled === '✅ 已結清' ? '🔸 未結清' : '✅ 已結清'; saveLocalCache(); renderList(); pushUserRecords(); }
        else if (act === 'extra') { rec.extra = Number(document.getElementById(`b-extra-${id}`).value) || 0; saveLocalCache(); renderList(); renderStats(); pushUserRecords(); }
        else if (act === 'toggle-edit') { editingId = editingId === id ? null : id; renderList(); }
        else if (act === 'cancel-edit') { editingId = null; renderList(); }
        else if (act === 'save-edit') {
          const ni = document.getElementById(`b-edit-item-${id}`).value.trim(); const np = Number(document.getElementById(`b-edit-price-${id}`).value);
          if (!ni || !np || np <= 0) return;
          rec.item = ni; rec.source = document.getElementById(`b-edit-source-${id}`).value.trim(); rec.price = np;
          editingId = null; saveLocalCache(); renderList(); renderStats(); pushUserRecords();
        } else if (act === 'delete') { records = records.filter(r => r.id !== id); editingId = null; saveLocalCache(); renderList(); renderStats(); pushUserRecords(); }
      });

      const calTypes = ['🎤 演唱會', '🎂 生日', '🎫 搶票', '📝 代購開團', '✈️ 韓國發貨', '🇹🇼 抵台', '💰 二補', '📦 到貨'];
      let editingCalId = null;
      let editingCalScope = '';

      function renderCalItem(ev, scope = 'month') {
        const isEdit = editingCalId === ev.id && editingCalScope === scope;
        const typeOpts = calTypes.includes(ev.type) ? calTypes : [ev.type, ...calTypes];
        const editHtml = isEdit ? `
          <div class="b-edit-box">
            <div class="b-form-row">
              <input type="date" class="b-cal-edit-date" value="${escapeHtml(ev.date)}">
              <select class="b-cal-edit-type">${typeOpts.map(t => `<option value="${escapeHtml(t)}" ${t === ev.type ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}</select>
            </div>
            <input type="text" class="b-cal-edit-title" value="${escapeHtml(ev.title)}" placeholder="事項內容">
            <select class="b-cal-edit-status">${calStatuses.map(st => `<option value="${escapeHtml(st)}" ${st === ev.status ? 'selected' : ''}>${escapeHtml(st)}</option>`).join('')}</select>
            <div class="b-edit-actions">
              <button class="b-small-btn" type="button" data-cal-act="cancel-edit" data-id="${ev.id}" data-scope="${scope}">取消</button>
              <button class="b-small-btn" type="button" style="background:#79e5cb;color:#083d35;" data-cal-act="save-edit" data-id="${ev.id}" data-scope="${scope}">儲存修改</button>
            </div>
          </div>` : '';
        return `<div class="b-record-item"><div class="b-record-top"><div class="b-record-title">${escapeHtml(ev.type)} · ${escapeHtml(ev.title)}</div><div style="display:flex;gap:5px;flex-shrink:0;"><button class="b-small-btn" type="button" data-cal-act="toggle-edit" data-id="${ev.id}" data-scope="${scope}">編輯</button><button class="b-small-btn b-del-btn" type="button" data-cal-act="delete" data-id="${ev.id}" data-scope="${scope}">刪除</button></div></div><div class="b-record-meta">${escapeHtml(ev.date)} · 發布人：${escapeHtml(ev.author)}</div><div class="b-record-badges"><button class="b-badge b-badge-btn" type="button" data-cal-act="status" data-id="${ev.id}" data-scope="${scope}">${escapeHtml(ev.status)}</button></div>${editHtml}</div>`;
      }

      function renderCalendar() {
        document.getElementById('b-calMonthLabel').textContent = `${calYear} 年 ${calMonth + 1} 月`;
        const grid = document.getElementById('b-calGrid');
        const firstDay = new Date(calYear, calMonth, 1).getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const todayStr = getTodayStr();
        const prefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
        let html = '';
        for (let i = 0; i < firstDay; i++) html += '<div class="b-cal-cell empty"></div>';
        for (let d = 1; d <= daysInMonth; d++) {
          const ds = `${prefix}-${String(d).padStart(2, '0')}`;
          const evs = calendarEvents.filter(ev => ev.date === ds);
          html += `<div class="b-cal-cell ${ds === todayStr ? 'today' : ''} ${ds === selectedCalDate ? 'selected' : ''}" data-cal-date="${ds}"><div class="b-cal-day-num">${d}</div><div class="b-cal-dot-row">${evs.slice(0, 4).map(() => '<span class="b-cal-dot"></span>').join('')}</div></div>`;
        }
        grid.innerHTML = html;
        document.getElementById('b-calSelectedDateLabel').textContent = `📌 ${selectedCalDate} 進度`;
        const dayEvs = calendarEvents.filter(ev => ev.date === selectedCalDate);
        document.getElementById('b-calDayList').innerHTML = dayEvs.length ? dayEvs.map(ev => renderCalItem(ev, 'day')).join('') : '<div class="b-empty-state">這天還沒有安排進度</div>';
        const monthEvs = calendarEvents.filter(ev => (ev.date || '').startsWith(prefix)).sort((a, b) => a.date.localeCompare(b.date));
        document.getElementById('b-calMonthList').innerHTML = monthEvs.length ? monthEvs.map(ev => renderCalItem(ev, 'month')).join('') : '<div class="b-empty-state">本月還沒有共用進度</div>';
      }

      document.getElementById('b-calGrid').addEventListener('click', e => {
        const cell = e.target.closest('[data-cal-date]'); if (!cell) return;
        selectedCalDate = cell.dataset.calDate; document.getElementById('b-calDate').value = selectedCalDate; renderCalendar();
      });

      ['b-calDayList', 'b-calMonthList'].forEach(id => {
        document.getElementById(id).addEventListener('click', e => {
          const btn = e.target.closest('button[data-cal-act]'); if (!btn) return;
          const evId = btn.dataset.id;
          const act = btn.dataset.calAct;
          const scope = btn.dataset.scope || (id === 'b-calDayList' ? 'day' : 'month');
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
            const card = btn.closest('.b-record-item');
            const newDate = card.querySelector('.b-cal-edit-date').value.trim();
            const newType = card.querySelector('.b-cal-edit-type').value;
            const newTitle = card.querySelector('.b-cal-edit-title').value.trim();
            const newStatus = card.querySelector('.b-cal-edit-status').value;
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

      function renderStats() {
        let grandTotal = 0; let count2026 = 0; let total2026 = 0;
        const yearTotals = { '2023年': 0, '2024年': 0, '2025年': 0, '2026年': 0 };
        const memberTotals = { '💎 SHINee': 0, '🐰 溫流': 0, '🐶 鐘鉉': 0, '🐹 KEY': 0, '🐿️ 珉豪': 0, '🐥 泰民': 0 };
        const categoryTotals = { '💿 專輯': 0, '🎁 周邊': 0, '🎬 電影': 0, '📣 應援': 0, '📖 年曆': 0, '🎫 會員': 0, '💬 泡泡': 0, '🏨 飯店': 0, '🚆 交通': 0, '🎶 演唱會': 0, '⭐ 代言商品': 0 };
        records.forEach(r => {
          const sum = (Number(r.price) || 0) + (Number(r.extra) || 0);
          grandTotal += sum;
          const yr = (r.date || '').slice(0, 4) + '年';
          if (yearTotals[yr] !== undefined) yearTotals[yr] += sum;
          if (memberTotals[r.member] !== undefined) memberTotals[r.member] += sum;
          if (categoryTotals[r.category] !== undefined) categoryTotals[r.category] += sum;
          if ((r.date || '').startsWith('2026')) { count2026++; total2026 += sum; }
        });
        document.getElementById('b-total').textContent = `NT$ ${grandTotal.toLocaleString()}`;
        document.getElementById('b-yearWrapped').innerHTML = `<div class="b-wrapped-title">✨ 2026 SHINee 年度追星回顧</div><div class="b-wrapped-line">今年共留下 ${count2026} 筆應援紀錄，累積投入 NT$ ${total2026.toLocaleString()}</div>`;
        const mkCards = obj => Object.entries(obj).map(([k, v]) => `<div class="b-stat-card"><div class="b-stat-label">${k}</div><div class="b-stat-value">NT$ ${v.toLocaleString()}</div></div>`).join('');
        document.getElementById('b-yearStats').innerHTML = mkCards(yearTotals);
        document.getElementById('b-memberStats').innerHTML = mkCards(memberTotals);
        document.getElementById('b-categoryStats').innerHTML = mkCards(categoryTotals);
      }

      function switchTab(tabName) {
        document.querySelectorAll('.b-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.bTab === tabName));
        document.querySelectorAll('.b-tab-content').forEach(c => c.classList.toggle('active', c.id === `b-tab-${tabName}`));
      }

      async function fetchRates() {
        const statusEl = document.getElementById('b-fxStatus');
        try {
          const res = await fetch('https://open.er-api.com/v6/latest/TWD');
          const data = await res.json();
          if (data && data.result === 'success' && data.rates) {
            ['KRW', 'JPY', 'USD', 'CNY'].forEach(c => { if (data.rates[c]) liveRates[c] = Number((1 / data.rates[c]).toFixed(4)); });
            statusEl.textContent = '✅ 已更新即時匯率（來源：ExchangeRate-API）';
          } else statusEl.textContent = '⚠️ 使用預設參考匯率';
        } catch (e) { statusEl.textContent = '⚠️ 無法連線匯率 API，使用預設參考匯率'; }
        updateFxRateInput();
      }
      function updateFxRateInput() {
        const code = document.getElementById('b-fxCurrency').value;
        document.getElementById('b-fxRate').value = liveRates[code] || defaultRates[code];
        calcFx();
      }
      function calcFx() {
        const rate = Number(document.getElementById('b-fxRate').value) || 0;
        const amount = Number(document.getElementById('b-fxAmount').value) || 0;
        document.getElementById('b-fxResult').textContent = `NT$ ${Math.round(rate * amount).toLocaleString()}`;
      }

      document.getElementById('b-dailyQuote').textContent = quotes[quoteIndex];
      document.getElementById('b-dailyQuote').addEventListener('click', () => { quoteIndex = (quoteIndex + 1) % quotes.length; document.getElementById('b-dailyQuote').textContent = quotes[quoteIndex]; });
      document.getElementById('b-enterBtn').addEventListener('click', enterWithUsername);
      document.getElementById('b-authUsername').addEventListener('keydown', e => { if (e.key === 'Enter') enterWithUsername(); });
      document.getElementById('b-logoutBtn').addEventListener('click', () => { currentUser = ''; records = []; try { localStorage.removeItem(USER_KEY); } catch (e) {} document.getElementById('b-appView').style.display = 'none'; document.getElementById('b-authView').style.display = 'block'; });
      document.getElementById('b-syncNowBtn').addEventListener('click', () => fetchCloudSync(true));
      document.querySelectorAll('.b-tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.bTab)));
      document.getElementById('b-addBtn').addEventListener('click', addRecord);
      document.getElementById('b-searchInput').addEventListener('input', renderList);
      document.querySelectorAll('.b-filter-btn').forEach(btn => btn.addEventListener('click', () => {
        document.querySelectorAll('.b-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active'); currentFilter = btn.dataset.bFilter; editingId = null; renderList();
      }));
      document.getElementById('b-exportBtn').addEventListener('click', () => {
        const header = '日期,成員,分類,購買來源,品項,付款方式,進度,結清狀態,本體金額,二補金額,合計金額\n';
        const rows = records.map(r => [r.date, r.member, r.category, r.source || '', r.item, r.payMethod, r.progress, r.settled, r.price, r.extra || 0, (Number(r.price) || 0) + (Number(r.extra) || 0)].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `5HINeeWorld_${currentUser}_${getTodayStr()}.csv`; a.click(); URL.revokeObjectURL(url);
      });
      document.getElementById('b-calPrevBtn').addEventListener('click', () => { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCalendar(); });
      document.getElementById('b-calNextBtn').addEventListener('click', () => { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCalendar(); });
      document.getElementById('b-addCalBtn').addEventListener('click', () => {
        const title = document.getElementById('b-calTitle').value.trim(); if (!title) { showMsg('b-calMsg', '請輸入事項內容！'); return; }
        const date = document.getElementById('b-calDate').value || selectedCalDate;
        calendarEvents.push(normalizeCal({ id: generateId(), date, type: document.getElementById('b-calType').value, title, status: document.getElementById('b-calStatus').value, author: currentUser }));
        selectedCalDate = date; saveLocalCache(); renderCalendar(); document.getElementById('b-calTitle').value = ''; showMsg('b-calMsg', '已發布到共用行事曆！'); pushCalendar();
      });
      document.getElementById('b-fxCurrency').addEventListener('change', updateFxRateInput);
      document.getElementById('b-fxRate').addEventListener('input', calcFx);
      document.getElementById('b-fxAmount').addEventListener('input', calcFx);
      document.getElementById('b-useFxBtn').addEventListener('click', () => {
        const twd = Math.round((Number(document.getElementById('b-fxRate').value) || 0) * (Number(document.getElementById('b-fxAmount').value) || 0));
        if (twd > 0) document.getElementById('b-price').value = twd;
        switchTab('input');
      });
      fetchRates();
      try { const savedUser = localStorage.getItem(USER_KEY); if (savedUser) { currentUser = savedUser; loadLocalCache(); enterApp(); } } catch (e) {}
    
      const importCsvInput = document.getElementById('b-importCsvInput');
      if (importCsvInput) {
        importCsvInput.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const text = String(reader.result || '').replace(/^\uFEFF/, '');
              const lines = text.split(/\r?\n/).filter(l => l.trim());
              if (lines.length < 2) { showMsg('b-msg', 'CSV 沒有資料列'); return; }
              const parseCsvLine = (line) => {
                const res = []; let cur = ''; let inQ = false;
                for (let i = 0; i < line.length; i++) {
                  const ch = line[i];
                  if (ch === '"') {
                    if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
                    else inQ = !inQ;
                  } else if (ch === ',' && !inQ) { res.push(cur.trim()); cur = ''; }
                  else cur += ch;
                }
                res.push(cur.trim());
                return res;
              };
              const headers = parseCsvLine(lines[0]);
              const idxOf = (keys) => headers.findIndex(h => keys.some(k => h.includes(k)));
              const iDate = idxOf(['日期', 'date']);
              const iMember = idxOf(['成員', 'member']);
              const iCat = idxOf(['分類', '類別', 'category']);
              const iItem = idxOf(['品項', '項目', '名稱', 'item']);
              const iSource = idxOf(['購買處', '來源', 'source']);
              const iPay = idxOf(['付款', 'pay']);
              const iProg = idxOf(['進度', 'progress']);
              const iSettled = idxOf(['結清', 'settled']);
              const iPrice = idxOf(['金額', '價格', 'price']);
              const iExtra = idxOf(['二補', 'extra']);

              let added = 0;
              for (let r = 1; r < lines.length; r++) {
                const cols = parseCsvLine(lines[r]);
                const itemVal = iItem >= 0 ? cols[iItem] : cols[3];
                if (!itemVal) continue;
                const rec = normalizeRecord({
                  date: (iDate >= 0 ? cols[iDate] : cols[0] || getTodayStr()).replace(/\./g, '-').replace(/\//g, '-'),
                  member: iMember >= 0 ? cols[iMember] : '💎 SHINee',
                  category: iCat >= 0 ? cols[iCat] : '💿 專輯',
                  item: itemVal,
                  source: iSource >= 0 ? cols[iSource] : '',
                  payMethod: iPay >= 0 ? cols[iPay] : '💰 匯款',
                  progress: iProg >= 0 ? cols[iProg] : '📝 已跟團',
                  settled: iSettled >= 0 ? cols[iSettled] : '🔸 未結清',
                  price: iPrice >= 0 ? Number(String(cols[iPrice]).replace(/[^0-9.-]/g, '')) : 0,
                  extra: iExtra >= 0 ? Number(String(cols[iExtra]).replace(/[^0-9.-]/g, '')) : 0
                });
                const dup = records.some(x => x.date === rec.date && x.item === rec.item && x.price === rec.price);
                if (!dup) { records.unshift(rec); added++; }
              }
              saveLocalCache(); renderList(); renderStats(); pushUserRecords();
              showMsg('b-msg', `已匯入 ${added} 筆紀錄並同步到 Firebase！`);
            } catch (err) {
              showMsg('b-msg', 'CSV 格式讀取失敗，請確認檔案格式');
            }
            importCsvInput.value = '';
          };
          reader.readAsText(file, 'UTF-8');
        });
      }
})();

    