/* JFB Tools by Jason Thomas — offline cache */
const CACHE = 'jfb-finder-v22';
const ASSETS = ['./', 'index.html', 'data.js', 'finder-utils.js', 'manifest.json', 'theme.css', 'theme.js', 'hero-firefighter.webp', 'icon-192.png', 'icon-512.png', 'watch/', 'leave/', 'holidays.js', 'holidays-extra.js', 'holidays-auto.js', 'shift.js', 'towns.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network-first for same-origin pages/data (so updates arrive), cache fallback for offline */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
