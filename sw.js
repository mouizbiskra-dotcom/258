const CACHE = 'mydoc-v8';
const urlsToCache = [
  '/',
  'style.css?v=4',
  'stitch-theme.css?v=3',
  'app.js?v=6',
  'manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.allSettled(urlsToCache.map(url => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.map(k => { if (k !== CACHE) return caches.delete(k); }))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/uploads/')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
