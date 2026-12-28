(function () {
  const PAGES = {
    home: 'pages/home.html',
    calendar: 'pages/calendar.html',
    budget: 'pages/budget.html',
    exchange: 'pages/exchange.html',
    ticketing: 'pages/ticketing.html',
    dresscode: 'pages/dresscode.html',
    fanchant: 'pages/fanchant.html',
    passport: 'pages/passport.html',
    pilgrimage: 'pages/pilgrimage.html',
    checklist: 'pages/checklist.html',
    phrases: 'pages/phrases.html',
    shipping: 'pages/shipping.html',
    setlist: 'pages/setlist.html',
    lottery: 'pages/lottery.html',
    collection: 'pages/collection.html'
  };

  const PAGE_LABELS = {
    home: '首頁',
    calendar: '行事曆',
    budget: '記帳本',
    exchange: '應援交換',
    ticketing: '搶票面板',
    dresscode: 'Dress Code',
    fanchant: '應援法',
    passport: '觀演護照',
    pilgrimage: '聖地巡遊',
    checklist: '行前清單',
    phrases: '追星急救卡',
    shipping: '集運＆代購',
    setlist: '歷年歌單',
    lottery: '簽售／抽選',
    collection: '收藏圖鑑'
  };

  const frame = document.getElementById('moduleFrame');
  const homeBtn = document.querySelector('.hub-home-btn');
  const drawerItems = document.querySelectorAll('.hub-drawer-item');
  const tabTriggers = document.querySelectorAll('[data-hub-tab]');
  const drawer = document.getElementById('hubDrawer');
  const backdrop = document.getElementById('hubDrawerBackdrop');
  const openBtn = document.getElementById('hubMenuOpenBtn');
  const closeBtn = document.getElementById('hubMenuCloseBtn');
  const currentLabel = document.getElementById('hubCurrentLabel');

  function openDrawer() {
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      drawer.classList.add('open');
    });
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    setTimeout(() => {
      if (!drawer.classList.contains('open')) {
        backdrop.classList.add('hidden');
      }
    }, 220);
  }

  function setActive(tab, sub) {
    if (!PAGES[tab]) tab = 'home';
    frame.src = `${PAGES[tab]}?t=${Date.now()}${sub ? '#' + sub : ''}`;

    const isHome = tab === 'home';
    if (homeBtn) {
      homeBtn.classList.toggle('bg-teal-600', isHome);
      homeBtn.classList.toggle('text-white', isHome);
      homeBtn.classList.toggle('shadow-xs', isHome);
      homeBtn.classList.toggle('text-teal-800', !isHome);
      homeBtn.classList.toggle('bg-teal-50/60', !isHome);
      homeBtn.classList.toggle('border', !isHome);
      homeBtn.classList.toggle('border-teal-200', !isHome);
      homeBtn.classList.toggle('hover:bg-teal-100', !isHome);
    }

    drawerItems.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.hubTab === tab);
    });

    if (currentLabel) {
      currentLabel.textContent = `目前：${PAGE_LABELS[tab] || tab}`;
    }

    if (window.location.hash !== '#' + tab) {
      history.replaceState(null, '', '#' + tab);
    }
    closeDrawer();
  }

  tabTriggers.forEach(btn => {
    btn.addEventListener('click', () => setActive(btn.dataset.hubTab));
  });

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'hub-navigate' && PAGES[e.data.tab]) {
      setActive(e.data.tab, e.data.sub || '');
    }
  });

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }


  // 全站一鍵備份（匯出本機所有 SHINee Hub 資料為 JSON）
  const fullBackupBtn = document.getElementById('hubFullBackupBtn');
  if (fullBackupBtn) {
    fullBackupBtn.addEventListener('click', () => {
      try {
        const dump = { exportedAt: new Date().toISOString(), app: '5HINee World Hub', data: {} };
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('shinee_')) {
            const raw = localStorage.getItem(k);
            try { dump.data[k] = JSON.parse(raw); } catch (err) { dump.data[k] = raw; }
          }
        }
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `5HINee_World_全站備份_${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (err) {}
    });
  }


  // 全站備份匯入還原（JSON）
  const importBackupInput = document.getElementById('hubImportBackupInput');
  if (importBackupInput) {
    importBackupInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const dataMap = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : null;
          if (!dataMap) {
            alert('這不是 5HINee World Hub 匯出的有效備份檔喔！');
            return;
          }
          const keys = Object.keys(dataMap).filter(k => k.startsWith('shinee_'));
          if (!keys.length) {
            alert('備份檔裡面沒有找到可還原的資料。');
            return;
          }
          const when = parsed.exportedAt ? String(parsed.exportedAt).slice(0, 10) : '未知日期';
          if (!confirm(`確定要從 ${when} 的備份檔還原嗎？\n共 ${keys.length} 項本機資料將被覆寫。`)) return;
          keys.forEach(k => {
            const val = dataMap[k];
            localStorage.setItem(k, typeof val === 'string' ? val : JSON.stringify(val));
          });
          alert(`已完成還原（共 ${keys.length} 項）！頁面將自動重新載入。`);
          window.location.reload();
        } catch (err) {
          alert('JSON 備份檔格式錯誤，無法讀取。');
        } finally {
          importBackupInput.value = '';
        }
      };
      reader.readAsText(file, 'UTF-8');
    });
  }

  // 註冊離線快取 Service Worker（弱網時急救卡／行前清單可秒開）
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }


  // 🔔 站內統一重要提醒中心（今天～3 天內）
  const hubBellBtn = document.getElementById('hubBellBtn');
  const hubBellBadge = document.getElementById('hubBellBadge');
  const hubBellModal = document.getElementById('hubBellModal');
  const hubBellCloseBtn = document.getElementById('hubBellCloseBtn');
  const hubBellList = document.getElementById('hubBellList');

  function escHub(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function daysFromToday(dateStr) {
    const m = String(dateStr || '').trim().match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
    if (!m) return null;
    const target = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.round((target - now) / 86400000);
  }

  function collectAlerts() {
    const alerts = [];
    // 1. 行事曆
    try {
      const cal = JSON.parse(localStorage.getItem('shinee_calendar') || '[]');
      if (Array.isArray(cal)) {
        cal.forEach(ev => {
          if (!ev || !ev.date) return;
          if (ev.status === '🏁 已結束' || ev.status === '✅ 已完成') return;
          const d = daysFromToday(ev.date);
          const ed = ev.endDate ? daysFromToday(ev.endDate) : d;
          const isOngoing = d !== null && ed !== null && d <= 0 && ed >= 0;
          if (isOngoing || (d !== null && d >= 0 && d <= 3)) {
            const label = isOngoing ? '進行中' : (d === 0 ? '今天！' : `${d} 天後`);
            alerts.push({ tab: 'calendar', sort: isOngoing ? 0 : d, icon: '📅', source: '行事曆', title: ev.title || ev.type || '行程提醒', date: ev.date, time: ev.startTime || '', badge: label, urgent: isOngoing || d === 0 });
          }
        });
      }
    } catch (e) {}

    // 2. 搶票面板
    try {
      const tks = JSON.parse(localStorage.getItem('shinee_ticketing_events_v1') || '[]');
      if (Array.isArray(tks)) {
        tks.forEach(ev => {
          if (!ev || ev.status === 'won' || ev.status === 'ended') return;
          const phases = Array.isArray(ev.phases) && ev.phases.length ? ev.phases : (ev.saleTime ? [{ name: '開搶', saleTime: ev.saleTime }] : []);
          phases.forEach(ph => {
            const dStr = String(ph.saleTime || '').slice(0, 10);
            const d = daysFromToday(dStr);
            if (d !== null && d >= 0 && d <= 3) {
              const t = String(ph.saleTime || '').slice(11, 16);
              alerts.push({ tab: 'ticketing', sort: d, icon: '⚡', source: '搶票面板', title: `${ev.title || ''}${ph.name ? ' · ' + ph.name : ''}`, date: dStr, time: t, badge: d === 0 ? '今天開搶！' : `${d} 天後`, urgent: d === 0 });
            }
          });
        });
      }
    } catch (e) {}

    // 3. 簽售／抽選
    try {
      const lots = JSON.parse(localStorage.getItem('shinee_lottery_v1') || '[]');
      if (Array.isArray(lots)) {
        lots.forEach(it => {
          if (!it || it.status === 'won' || it.status === 'lost') return;
          if (it.deadline) {
            const d = daysFromToday(it.deadline);
            if (d !== null && d >= 0 && d <= 3) {
              alerts.push({ tab: 'lottery', sort: d, icon: '📝', source: '抽選截止', title: it.title || '抽選活動', date: it.deadline, time: '', badge: d === 0 ? '今天截止！' : `${d} 天後`, urgent: d === 0 });
            }
          }
          if (it.announce) {
            const d = daysFromToday(it.announce);
            if (d !== null && d >= 0 && d <= 3) {
              alerts.push({ tab: 'lottery', sort: d, icon: '📣', source: '抽選公布', title: it.title || '抽選活動', date: it.announce, time: '', badge: d === 0 ? '今天公布！' : `${d} 天後`, urgent: d === 0 });
            }
          }
        });
      }
    } catch (e) {}

    // 4. Dress Code
    try {
      const dcs = JSON.parse(localStorage.getItem('shinee_dresscode_v1') || '[]');
      if (Array.isArray(dcs)) {
        dcs.forEach(o => {
          if (!o || o.status === 'done' || !o.date) return;
          const d = daysFromToday(o.date);
          if (d !== null && d >= 0 && d <= 3) {
            alerts.push({ tab: 'dresscode', sort: d, icon: '👗', source: 'Dress Code', title: o.title || '穿搭活動', date: o.date, time: '', badge: d === 0 ? '今天出發！' : `${d} 天後`, urgent: d === 0 });
          }
        });
      }
    } catch (e) {}

    // 5. 記帳本未結清／待二補彙總
    try {
      const user = localStorage.getItem('shinee_current_user') || '';
      if (user) {
        const recs = JSON.parse(localStorage.getItem(`shinee_records_${user}`) || '[]');
        if (Array.isArray(recs)) {
          const unpaid = recs.filter(r => r && r.settled !== '✅ 已結清');
          if (unpaid.length > 0) {
            const sum = unpaid.reduce((s, r) => s + (Number(r.price) || 0) + (Number(r.extra) || 0), 0);
            alerts.push({
              tab: 'budget',
              sort: 99,
              icon: '💰',
              source: '記帳本待付款',
              title: `${unpaid.length} 筆未結清／待二補項目`,
              date: `合計約 NT$ ${sum.toLocaleString()}`,
              time: '',
              badge: '去查看',
              urgent: false,
              isBudget: true
            });
          }
        }
      }
    } catch (e) {}

    return alerts.sort((a, b) => a.sort - b.sort || (a.urgent ? -1 : 1));
  }

  const BELL_READ_DATE_KEY = 'shinee_bell_read_date';
  function getTodayKey() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
  }

  function refreshBell() {
    if (!hubBellBadge || !hubBellList) return;
    const alerts = collectAlerts();
    let readToday = false;
    try { readToday = localStorage.getItem(BELL_READ_DATE_KEY) === getTodayKey(); } catch (e) {}
    if (alerts.length > 0 && !readToday) {
      hubBellBadge.textContent = alerts.length > 9 ? '9+' : String(alerts.length);
      hubBellBadge.classList.remove('hidden');
    } else {
      hubBellBadge.classList.add('hidden');
    }
    if (!alerts.length) {
      hubBellList.innerHTML = '<div class="text-center py-8 text-xs font-semibold text-slate-400">未來 3 天內沒有緊急提醒，好好享受追星時光 ✨</div>';
      return;
    }
    hubBellList.innerHTML = alerts.map(a => `
      <button type="button" data-alert-tab="${escHub(a.tab)}" class="w-full text-left flex items-center justify-between gap-2.5 p-3 rounded-2xl border transition-all cursor-pointer ${a.isBudget ? 'bg-amber-50/80 border-amber-200 hover:bg-amber-50' : a.urgent ? 'bg-rose-50/70 border-rose-200 hover:bg-rose-50' : 'bg-teal-50/50 border-teal-100 hover:bg-teal-50'}">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 text-[10px] font-bold text-teal-700">
            <span>${a.icon}</span>
            <span>${escHub(a.source)}</span>
            <span class="text-slate-400">· ${escHub(a.date)}${a.time ? ' ' + escHub(a.time) : ''}</span>
          </div>
          <div class="text-xs sm:text-sm font-extrabold text-slate-900 truncate mt-0.5">${escHub(a.title)}</div>
        </div>
        <span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${a.isBudget ? 'bg-amber-500 text-white' : a.urgent ? 'bg-rose-500 text-white' : 'bg-teal-600 text-white'}">${escHub(a.badge)}</span>
      </button>
    `).join('');
  }

  if (hubBellBtn && hubBellModal) {
    hubBellBtn.addEventListener('click', () => {
      try { localStorage.setItem(BELL_READ_DATE_KEY, getTodayKey()); } catch (e) {}
      refreshBell();
      hubBellModal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    });
    hubBellCloseBtn?.addEventListener('click', () => hubBellModal.classList.add('hidden'));
    hubBellModal.addEventListener('click', e => {
      if (e.target === hubBellModal) hubBellModal.classList.add('hidden');
      const row = e.target.closest('[data-alert-tab]');
      if (row) {
        hubBellModal.classList.add('hidden');
        setActive(row.dataset.alertTab);
      }
    });
    refreshBell();
    window.addEventListener('storage', refreshBell);
  }

  const initial = (window.location.hash || '').replace('#', '');
  setActive(PAGES[initial] ? initial : 'home');
})();
