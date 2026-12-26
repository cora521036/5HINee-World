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

  const initial = (window.location.hash || '').replace('#', '');
  setActive(PAGES[initial] ? initial : 'home');
})();
