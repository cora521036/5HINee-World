(function () {
  const PAGES = {
    home: 'home.html',
    calendar: 'calendar.html',
    budget: 'budget.html',
    exchange: 'exchange.html',
    fanchant: 'fanchant.html',
    pilgrimage: 'pilgrimage.html',
    checklist: 'checklist.html'
  };

  const frame = document.getElementById('moduleFrame');
  const btns = document.querySelectorAll('.hub-nav-btn');

  function setActive(tab, sub) {
    if (!PAGES[tab]) tab = 'home';
    frame.src = `${PAGES[tab]}?t=${Date.now()}${sub ? '#' + sub : ''}`;
    btns.forEach(btn => {
      const isActive = btn.dataset.hubTab === tab;
      btn.classList.toggle('bg-teal-600', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('shadow-xs', isActive);
      btn.classList.toggle('text-teal-800', !isActive);
      btn.classList.toggle('hover:bg-teal-50', !isActive);
    });
    if (window.location.hash !== '#' + tab) {
      history.replaceState(null, '', '#' + tab);
    }
  }

  btns.forEach(btn => {
    btn.addEventListener('click', () => setActive(btn.dataset.hubTab));
  });

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'hub-navigate' && PAGES[e.data.tab]) {
      setActive(e.data.tab, e.data.sub || '');
    }
  });

  const initial = (window.location.hash || '').replace('#', '');
  setActive(PAGES[initial] ? initial : 'home');
})();