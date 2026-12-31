const CACHE_NAME = 'shinee-hub-v42';
const CORE_ASSETS = [
  './',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './index.html',
  './manifest.json',
  './pages/budget.html',
  './pages/calendar.html',
  './pages/checklist.html',
  './pages/collection.html',
  './pages/dresscode.html',
  './pages/exchange.html',
  './pages/fanchant.html',
  './pages/home.html',
  './pages/lottery.html',
  './pages/passport.html',
  './pages/phrases.html',
  './pages/pilgrimage.html',
  './pages/setlist.html',
  './pages/shipping.html',
  './pages/ticketing.html',
  './css/budget.css',
  './css/calendar.css',
  './css/checklist.css',
  './css/collection.css',
  './css/dresscode.css',
  './css/exchange.css',
  './css/fanchant.css',
  './css/home.css',
  './css/hub.css',
  './css/lottery.css',
  './css/passport.css',
  './css/phrases.css',
  './css/pilgrimage.css',
  './css/setlist.css',
  './css/shipping.css',
  './css/ticketing.css',
  './js/budget.js',
  './js/calendar.js',
  './js/checklist.js',
  './js/collection.js',
  './js/collection_data.js',
  './js/dresscode.js',
  './js/exchange.js',
  './js/fanchant_data.js',
  './js/fanchant.js',
  './js/home.js',
  './js/hub.js',
  './js/lottery.js',
  './js/passport.js',
  './js/phrases.js',
  './js/pilgrimage.js',
  './js/setlist.js',
  './js/shipping.js',
  './js/sync.js',
  './js/ticketing.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(CORE_ASSETS).catch(() => {})
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 跳過 Firebase 即時資料請求，避免快取到舊的雲端資料
  if (url.hostname.includes('firebaseio.com')) return;
  if (url.origin !== self.location.origin) return;

  // 網路優先，離線或弱網失敗時退回快取（確保 GitHub 更新後線上都能拿到最新版）
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
