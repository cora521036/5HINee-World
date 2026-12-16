(function () {
  const PAGES = {
    exchange: 'exchange.html',
    fanchant: 'fanchant.html',
    budget: 'budget.html',
    pilgrimage: 'pilgrimage.html'
  };

  const frame = document.getElementById('moduleFrame');
  const btns = document.querySelectorAll('.hub-nav-btn');

  function setActive(tab) {
    if (!PAGES[tab]) tab = 'exchange';
    frame.src = PAGES[tab];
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

  const initial = (window.location.hash || '').replace('#', '');
  if (PAGES[initial]) setActive(initial);
})();
