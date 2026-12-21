(function () {
  const PAGES = {
    home: 'home.html',
    calendar: 'calendar.html',
    budget: 'budget.html',
    exchange: 'exchange.html',
    ticketing: 'ticketing.html',
    dresscode: 'dresscode.html',
    fanchant: 'fanchant.html',
    passport: 'passport.html',
    pilgrimage: 'pilgrimage.html',
    checklist: 'checklist.html',
    phrases: 'phrases.html'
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
    phrases: '追星急救卡'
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

  const initial = (window.location.hash || '').replace('#', '');
  setActive(PAGES[initial] ? initial : 'home');
})();