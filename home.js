(function () {
  const FIREBASE_BASE_URL = 'https://fanchant-80108-default-rtdb.firebaseio.com';
  const CAL_KEY = 'shinee_calendar';
  const USER_KEY = 'shinee_current_user';
  const RECORDS_KEY = 'shinee_records';
  const EX_KEY = 'shinee_exchange_cover_v4';
  const PIL_KEY = 'shinee_pilgrimage_v1';
  const CHECK_TRIPS_KEY = 'shinee_checklist_trips_v2';
  const PASSPORT_KEY = 'shinee_passport_v1';
  const TICKETING_KEY = 'shinee_ticketing_events_v1';
  const DRESSCODE_KEY = 'shinee_dresscode_v1';
  const SHIPPING_KEY = 'shinee_shipping_v2';

  const MEMBERS = [
    { name: 'SHINee', emoji: '💎', quotes: ['只要我們在一起，SHINee World 就會一直閃耀。', '五道光芒聚在一起，才是完整的珍珠湖水綠。'] },
    { name: '溫流', emoji: '🐰', quotes: ['慢慢走也沒關係，溫柔的歌聲會一直陪著你。', '今天也要像豆腐一樣軟綿綿又治癒地度過！'] },
    { name: '鐘鉉', emoji: '🐶', quotes: ['你的每一份努力都閃閃發光，今天也辛苦了。', '打開這片湖水綠，心裡就會響起最溫暖的旋律。'] },
    { name: 'KEY', emoji: '🐹', quotes: ['今天也要時尚又自信地度過閃亮亮的一天！', '萬能鑰匙在手，今天的待辦事項一定都能順利解決。'] },
    { name: '珉豪', emoji: '🐿️', quotes: ['充滿熱情的火花！今天也要全力以赴！', '保持微笑與好心情，好運自然會跟著來。'] },
    { name: '泰民', emoji: '🐥', quotes: ['今天的應援與收藏，都是以後最亮晶晶的回憶。', '一步一步往前走，屬於你的舞台正閃閃發亮。'] }
  ];

  const PRESET_TAG_COLORS = {
    '💎 SHINee': '#0d9488',
    '🐰 溫流': '#10b981',
    '🐶 鐘鉉': '#0ea5e9',
    '🐹 KEY': '#a855f7',
    '🐿️ 珉豪': '#f97316',
    '🐥 泰民': '#eab308',
    '🛍️ 代購進度': '#6366f1'
  };
  const CUSTOM_TAG_COLORS = ['#e11d48', '#2563eb', '#059669', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#4f46e5'];

  const ANNIVERSARIES = [
    { title: 'SHINee 出道紀念日', emoji: '💎', month: 5, day: 25 },
    { title: '鐘鉉 生日', emoji: '🐶', month: 4, day: 8 },
    { title: '泰民 生日', emoji: '🐥', month: 7, day: 18 },
    { title: 'KEY 生日', emoji: '🐹', month: 9, day: 23 },
    { title: '珉豪 生日', emoji: '🐿️', month: 12, day: 9 },
    { title: '溫流 生日', emoji: '🐰', month: 12, day: 14 },
    { title: '鐘鉉 忌日', emoji: '🕊️', month: 12, day: 18 }
  ];

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getTagColor(name) {
    if (PRESET_TAG_COLORS[name]) return PRESET_TAG_COLORS[name];
    let hash = 0;
    const str = String(name || '');
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    return CUSTOM_TAG_COLORS[hash % CUSTOM_TAG_COLORS.length];
  }

  function getTodayInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    document.getElementById('h-todayLabel').textContent = `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')} (週${weekdays[now.getDay()]})`;
    return new Date(y, m - 1, d);
  }

  // 1. 幸運成員抽卡
  let lastMemberIdx = -1;
  function drawFortune() {
    let idx = Math.floor(Math.random() * MEMBERS.length);
    if (MEMBERS.length > 1 && idx === lastMemberIdx) idx = (idx + 1) % MEMBERS.length;
    lastMemberIdx = idx;
    const m = MEMBERS[idx];
    const q = m.quotes[Math.floor(Math.random() * m.quotes.length)];
    document.getElementById('h-luckEmoji').textContent = m.emoji;
    document.getElementById('h-luckMember').textContent = m.name;
    document.getElementById('h-luckQuote').textContent = q;
  }
  document.getElementById('h-drawBtn').addEventListener('click', drawFortune);

  // 手燈應援彩蛋 (0: 關閉, 1: 常亮, 2: 閃爍)
  let lightMode = 0;
  const heroCard = document.getElementById('h-heroCard');
  const lightBtn = document.getElementById('h-lightstickBtn');
  lightBtn.addEventListener('click', () => {
    lightMode = (lightMode + 1) % 3;
    heroCard.classList.remove('glow-on', 'glow-pulse');
    if (lightMode === 0) {
      lightBtn.textContent = '💎 手燈模式：關閉';
    } else if (lightMode === 1) {
      heroCard.classList.add('glow-on');
      lightBtn.textContent = '💎 手燈模式：湖水綠常亮';
    } else {
      heroCard.classList.add('glow-pulse');
      lightBtn.textContent = '✨ 手燈模式：應援閃爍';
    }
  });

  // 2. 紀念日倒數
  function renderCountdowns(todayDate) {
    const y = todayDate.getFullYear();
    const list = ANNIVERSARIES.map(item => {
      let target = new Date(y, item.month - 1, item.day);
      if (target < todayDate) target = new Date(y + 1, item.month - 1, item.day);
      const diff = Math.round((target - todayDate) / 86400000);
      return { ...item, diff, dateStr: `${item.month}/${item.day}` };
    }).sort((a, b) => a.diff - b.diff);

    document.getElementById('h-countdownList').innerHTML = list.map(item => `
      <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl ${item.diff === 0 ? 'bg-teal-100/90 border border-teal-300' : 'bg-slate-50 border border-slate-100'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-xl shrink-0">${item.emoji}</span>
          <div class="min-w-0">
            <div class="text-sm font-bold text-slate-800 truncate">${esc(item.title)}</div>
            <div class="text-xs text-slate-500">${item.dateStr}</div>
          </div>
        </div>
        <span class="shrink-0 text-sm font-extrabold ${item.diff === 0 ? 'text-teal-800' : 'text-teal-700'}">
          ${item.diff === 0 ? (item.title.includes('忌日') ? '🤍 永遠想念' : '🎉 就是今天！') : `還有 ${item.diff} 天`}
        </span>
      </div>
    `).join('');
  }

  // 3. 八合一即時數據摘要
  function renderSummaryCards() {
    try {
      const user = localStorage.getItem(USER_KEY) || '';
      document.getElementById('h-userHint').textContent = user ? `👤 ${user}` : '尚未登入記帳暱稱';
      if (user) {
        const rawR = localStorage.getItem(`${RECORDS_KEY}_${user}`);
        const recs = rawR ? JSON.parse(rawR) : [];
        const total = recs.reduce((s, r) => s + (Number(r.price) || 0) + (Number(r.extra) || 0), 0);
        const unsettled = recs.filter(r => r.settled !== '✅ 已結清').length;
        document.getElementById('h-budgetTotal').textContent = `NT$ ${total.toLocaleString()}`;
        document.getElementById('h-budgetSub').textContent = `${recs.length} 筆紀錄 · ${unsettled} 筆未結清`;
      }
    } catch (e) {}

    try {
      const rawPs = localStorage.getItem(PASSPORT_KEY);
      const shows = rawPs ? JSON.parse(rawPs) : [];
      const arr = Array.isArray(shows) ? shows : [];
      const regions = new Set(arr.map(s => s.region).filter(Boolean)).size;
      document.getElementById('h-passportTotal').textContent = `共見面 ${arr.length} 次`;
      document.getElementById('h-passportSub').textContent = `去過 ${regions} 個地區`;
    } catch (e) {}

    try {
      const rawTk = localStorage.getItem(TICKETING_KEY);
      const tkEvents = rawTk ? JSON.parse(rawTk) : [];
      const arr = Array.isArray(tkEvents) ? tkEvents : [];
      const ongoing = arr.filter(ev => ev.status === 'ongoing').length;
      const upcoming = arr.filter(ev => ev.status === 'upcoming').length;
      if (ongoing > 0) {
        document.getElementById('h-ticketingTotal').textContent = `${ongoing} 場正在進行`;
        document.getElementById('h-ticketingSub').textContent = `${upcoming} 場即將開搶 · 共 ${arr.length} 場`;
      } else {
        document.getElementById('h-ticketingTotal').textContent = `${upcoming} 場即將開搶`;
        document.getElementById('h-ticketingSub').textContent = arr.length ? `共 ${arr.length} 場搶票紀錄` : '點擊準備搶票';
      }
    } catch (e) {}

    try {
      const rawEx = localStorage.getItem(EX_KEY);
      const exData = rawEx ? JSON.parse(rawEx) : null;
      const tabs = (exData && Array.isArray(exData.tabs)) ? exData.tabs : [];
      const pending = tabs.reduce((s, t) => s + (Array.isArray(t.items) ? t.items.filter(i => !i.exchanged).length : 0), 0);
      document.getElementById('h-exTotal').textContent = `${pending} 筆待換／待領`;
      document.getElementById('h-exSub').textContent = `${tabs.length} 個應援專案`;
    } catch (e) {}

    try {
      const rawDc = localStorage.getItem(DRESSCODE_KEY);
      const outfits = rawDc ? JSON.parse(rawDc) : [];
      const arr = Array.isArray(outfits) ? outfits : [];
      const upcoming = arr.filter(o => o.status !== 'done').length;
      document.getElementById('h-dcTotal').textContent = `${upcoming} 場即將出發`;
      document.getElementById('h-dcSub').textContent = `共記錄 ${arr.length} 套穿搭`;
    } catch (e) {}

    try {
      const rawPil = localStorage.getItem(PIL_KEY);
      const spots = rawPil ? JSON.parse(rawPil) : [];
      const visited = spots.filter(s => s.visited).length;
      document.getElementById('h-pilTotal').textContent = `${visited} / ${spots.length} 踩點`;
    } catch (e) {}

    try {
      const rawCheck = localStorage.getItem(CHECK_TRIPS_KEY);
      const trips = rawCheck ? JSON.parse(rawCheck) : [];
      const arr = Array.isArray(trips) ? trips : [];
      document.getElementById('h-checkTotal').textContent = `${arr.length} 趟行程`;
      const subEl = document.getElementById('h-checkSub');
      if (arr.length > 0 && arr[0].title) {
        const done = Array.isArray(arr[0].items) ? arr[0].items.filter(i => i.checked).length : 0;
        const total = Array.isArray(arr[0].items) ? arr[0].items.length : 0;
        subEl.textContent = `${arr[0].title} (${done}/${total})`;
      } else {
        subEl.textContent = '點擊建立與勾選';
      }
    } catch (e) {}
    try {
      const rawSh = localStorage.getItem(SHIPPING_KEY);
      const shData = rawSh ? JSON.parse(rawSh) : null;
      const parcels = (shData && Array.isArray(shData.parcels)) ? shData.parcels : [];
      const activeP = parcels.filter(p => p.status !== 'done').length;
      const badgeEl = document.getElementById('h-shippingBadge');
      const subShEl = document.getElementById('h-shippingSub');
      if (badgeEl) badgeEl.textContent = `${activeP} 件進行中`;
      if (subShEl) {
        const siteCount = (shData && Array.isArray(shData.sites)) ? shData.sites.length : 20;
        subShEl.textContent = `已收藏 ${siteCount} 個網站 · 共 ${parcels.length} 筆包裹紀錄`;
      }
    } catch (e) {}
  }

  // 4. 近期待辦提醒 (讀取本地 + Firebase)
  let calEvents = [];
  function renderTodos(todayDate) {
    const todoEl = document.getElementById('h-todoList');

    const pending = calEvents
      .filter(ev => ev.status !== '✅ 已完成')
      .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));

    if (!pending.length) {
      todoEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">目前沒有未完成的追星待辦 ✨<br/>可以到「日常工具 → 行事曆」新增提醒！</div>';
      return;
    }

    todoEl.innerHTML = pending.slice(0, 5).map(ev => {
      let badge = ev.date || '';
      if (ev.date) {
        const diff = Math.round((new Date(ev.date + 'T00:00:00') - todayDate) / 86400000);
        if (diff === 0) badge = '今天！';
        else if (diff > 0) badge = `${ev.date}（${diff} 天後）`;
        else badge = `${ev.date}（已過期）`;
      }
      const tags = Array.isArray(ev.tags) ? ev.tags.filter(Boolean) : [];
      const tagHtml = tags.map(t =>
        `<span class="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white leading-tight" style="background:${getTagColor(t)}">${esc(t)}</span>`
      ).join('');
      return `
        <div class="flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-xl bg-teal-50/60 border border-teal-100">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold text-teal-800 mb-1">
              <span>${esc(ev.type || '📌')}</span>
              ${tagHtml}
            </div>
            <div class="text-sm font-extrabold text-slate-800 truncate">${esc(ev.title)}</div>
            <div class="text-xs text-teal-700 mt-0.5">${esc(badge)}</div>
          </div>
          <span class="shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-teal-800">${esc(ev.status || '⏳ 未開始')}</span>
        </div>
      `;
    }).join('');
  }

  async function loadCalendar(todayDate) {
    try {
      const raw = localStorage.getItem(CAL_KEY);
      if (raw) calEvents = JSON.parse(raw) || [];
    } catch (e) {}
    renderTodos(todayDate);

    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/wallet/calendar.json`);
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        calEvents = data;
        try { localStorage.setItem(CAL_KEY, JSON.stringify(calEvents)); } catch (e) {}
        renderTodos(todayDate);
      }
    } catch (e) {}
  }

  // 點擊捷徑切換主頁分頁
  document.querySelectorAll('[data-go-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.goTab;
      const sub = btn.dataset.goSub || '';
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'hub-navigate', tab, sub }, '*');
      } else {
        window.location.href = sub ? `${tab}.html#${sub}` : `${tab}.html`;
      }
    });
  });


  async function syncPersonalSummary() {
    let user = '';
    try { user = (localStorage.getItem(USER_KEY) || '').trim(); } catch (e) {}
    if (!user) return;
    const safe = encodeURIComponent(user.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_'));
    try {
      const [wRes, hRes] = await Promise.all([
        fetch(`${FIREBASE_BASE_URL}/wallet/users/${safe}.json`),
        fetch(`${FIREBASE_BASE_URL}/hub/users/${safe}.json`)
      ]);
      const wData = await wRes.json();
      if (Array.isArray(wData)) {
        try { localStorage.setItem(`${RECORDS_KEY}_${user}`, JSON.stringify(wData)); } catch (e) {}
      }
      const hData = await hRes.json();
      if (hData && typeof hData === 'object') {
        if (Array.isArray(hData.passport)) { try { localStorage.setItem(PASSPORT_KEY, JSON.stringify(hData.passport)); } catch (e) {} }
        if (hData.ticketing && Array.isArray(hData.ticketing.events)) { try { localStorage.setItem(TICKETING_KEY, JSON.stringify(hData.ticketing.events)); } catch (e) {} }
        if (Array.isArray(hData.dresscode)) { try { localStorage.setItem(DRESSCODE_KEY, JSON.stringify(hData.dresscode)); } catch (e) {} }
        if (Array.isArray(hData.pilgrimage)) { try { localStorage.setItem(PIL_KEY, JSON.stringify(hData.pilgrimage)); } catch (e) {} }
        if (hData.checklist && Array.isArray(hData.checklist.trips)) { try { localStorage.setItem(CHECK_TRIPS_KEY, JSON.stringify(hData.checklist.trips)); } catch (e) {} }
        if (hData.shipping && typeof hData.shipping === 'object') { try { localStorage.setItem(SHIPPING_KEY, JSON.stringify(hData.shipping)); } catch (e) {} }
      }
      renderSummaryCards();
    } catch (e) {}
  }

  const today = getTodayInfo();
  drawFortune();
  renderCountdowns(today);
  renderSummaryCards();
  loadCalendar(today);
  syncPersonalSummary();
})();
