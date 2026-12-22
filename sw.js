const CACHE_NAME = 'shinee-hub-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './hub.css',
  './hub.js',
  './sync.js',
  './home.html',
  './home.css',
  './home.js',
  './phrases.html',
  './phrases.css',
  './phrases.js',
  './checklist.html',
  './checklist.css',
  './checklist.js',
  './shipping.html',
  './shipping.css',
  './shipping.js',
  './exchange.html',
  './exchange.css',
  './exchange.js'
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
