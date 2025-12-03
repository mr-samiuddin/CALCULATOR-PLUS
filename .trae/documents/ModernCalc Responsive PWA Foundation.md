## Goals
- Deliver a responsive, installable PWA that works offline and loads fast.
- Keep the current vanilla stack (static HTML + Tailwind CDN + JS) and layer PWA features with minimal complexity.
- Implement core features first; leave room for incremental enhancements.

## Tech Stack
- HTML pages: `index.html`, `scientific.html`, `history.html`.
- Styling: Tailwind via CDN and small custom CSS.
- JavaScript: `main.js` plus a small PWA bootstrap.
- PWA: Manifest + service worker with simple caching strategies, no bundler required.

## File Additions
- `manifest.webmanifest` with icons, theme color, and shortcuts.
- `sw.js` service worker: pre-cache app shell, runtime caching for fonts/images, offline fallback.
- `offline.html` minimal offline page.
- `icons/` with at least `icon-192.png`, `icon-512.png`, `maskable-icon-512.png`.

## HTML Updates
- Add manifest and PWA meta tags to all pages:
```
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#1a1a1a">
<link rel="apple-touch-icon" href="/icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```
- Register the service worker in `main.js`:
```
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
```

## Responsive Design
- Layouts: adjust container widths and grids using Tailwind breakpoints.
  - Standard: `max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl`.
  - Scientific grids: `grid-cols-4 sm:grid-cols-6 md:grid-cols-8` with tighter gaps on mobile.
- Typography: use fluid sizing for displays and headers.
```
#display { font-size: clamp(1.5rem, 6vw, 3rem); }
```
- Touch targets: ensure `min-height: 44px; min-width: 44px;` and `touch-action: manipulation` on interactive elements.
- Media queries: refine spacing and footer/header fixed positioning for small screens; account for safe areas with `padding-bottom: env(safe-area-inset-bottom)`.
- Adaptive images: add `srcset`/`sizes` and `loading="lazy"` where images are used.

## Service Worker
- `sw.js` minimal implementation:
```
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
```

## Manifest
- `manifest.webmanifest`:
```
{
  "name": "ModernCalc",
  "short_name": "ModernCalc",
  "id": "moderncalc",
  "start_url": "/index.html",
  "scope": "/",
  "display": "standalone",
  "background_color": "#1a1a1a",
  "theme_color": "#1a1a1a",
  "lang": "en",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/maskable-icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "shortcuts": [
    { "name": "Scientific", "url": "/scientific.html" },
    { "name": "History", "url": "/history.html" }
  ]
}
```

## Offline Fallback
- `offline.html` basic page:
```
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offline</title>
<link href="https://cdn.tailwindcss.com" rel="stylesheet">
</head>
<body class="min-h-screen flex items-center justify-center bg-black text-white">
<div class="text-center p-6">
<h1 class="text-2xl font-semibold">You are offline</h1>
<p class="mt-2 text-gray-400">Recent pages and assets are available. Some features may be limited.</p>
<a href="/index.html" class="mt-4 inline-block px-4 py-2 rounded bg-teal-500 text-black">Try Home</a>
</div>
</body>
</html>
```

## Performance
- Defer non-critical scripts and keep `main.js` at the end of body or `defer`.
- Preconnect to Google Fonts; `display=swap` is already set.
- Lazy-load images and reduce motion for users with `prefers-reduced-motion`.
- Cache-first for static assets; network-first with offline fallback for pages.

## Backward Compatibility
- Feature-detect service workers; site remains fully functional without PWA.
- Fallback to basic fonts if CDN unavailable; fonts and images cached at runtime when available.

## Implementation Steps
- Add `manifest.webmanifest` and `icons/`.
- Add `offline.html`.
- Add `sw.js` and register it in `main.js`.
- Update `<head>` of all pages with manifest, theme color, preconnect tags.
- Apply responsive grid and typography adjustments.
- Validate tap target sizes and accessibility focus states.

## Validation
- Run Lighthouse (PWA + Performance + Accessibility) and address any flagged items.
- Test offline: navigate across pages with network disabled.
- Test installability: add to Home Screen (Android), install on desktop (Chrome/Edge).
- Verify responsiveness across small phones, tablets, and large desktops.

## Future Enhancements
- Switch to Workbox for advanced strategies and precache manifest.
- Background sync for history export; smarter cache versioning.
- Asset optimization: WebP images, icon generator, code splitting if needed.