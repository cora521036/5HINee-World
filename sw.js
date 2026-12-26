const CACHE_NAME = 'shinee-hub-v11';
const CORE_ASSETS = [
  './',
  './apple-touch-icon.png',
  './budget.css',
  './budget.html',
  './budget.js',
  './calendar.css',
  './calendar.html',
  './calendar.js',
  './checklist.css',
  './checklist.html',
  './checklist.js',
  './dresscode.css',
  './dresscode.html',
  './dresscode.js',
  './exchange.css',
  './exchange.html',
  './exchange.js',
  './fanchant.css',
  './fanchant.html',
  './fanchant.js',
  './home.css',
  './home.html',
  './home.js',
  './hub.css',
  './hub.js',
  './icon-192.png',
  './icon-512.png',
  './icon.svg',
  './index.html',
  './lottery.css',
  './lottery.html',
  './collection.html',
  './collection.css',
  './collection.js',
  './collection_data.js',
  './lottery.js',
  './manifest.json',
  './passport.css',
  './passport.html',
  './passport.js',
  './phrases.css',
  './phrases.html',
  './phrases.js',
  './pilgrimage.css',
  './pilgrimage.html',
  './pilgrimage.js',
  './setlist.css',
  './setlist.html',
  './setlist.js',
  './shipping.css',
  './shipping.html',
  './shipping.js',
  './sync.js',
  './ticketing.css',
  './ticketing.html',
  './ticketing.js'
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
