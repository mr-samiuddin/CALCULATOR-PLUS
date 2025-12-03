const CACHE_NAME = 'moderncalc-v1';
const APP_SHELL = [
  '/',
  '/index.html',
  '/scientific.html',
  '/history.html',
  '/offline.html',
  '/main.js',
  '/resources/bg-texture.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith(
      caches.match(r).then(cached => cached || fetch(r).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(r, copy));
        return resp;
      }).catch(() => caches.match('/offline.html')))
    );
    return;
  }
  if (u.hostname.includes('fonts.googleapis.com') || u.hostname.includes('fonts.gstatic.com')) {
    e.respondWith(
      caches.match(r).then(cached => cached || fetch(r).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(r, copy));
        return resp;
      }).catch(() => cached))
    );
    return;
  }
  if (r.destination === 'image') {
    e.respondWith(
      caches.match(r).then(cached => cached || fetch(r).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(r, copy));
        return resp;
      }).catch(() => caches.match('/resources/bg-texture.jpg')))
    );
    return;
  }
});
