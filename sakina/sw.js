/* سكينة — service worker: cache the shell, then the Quran text */
const C = 'sakina-v45';
const SHELL = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './quran-map.json',
  './fonts/Reem-400.woff2', './fonts/Plex-400.woff2', './fonts/Plex-600.woff2',
  './fonts/Scheh-400.woff2', './fonts/AmiriQuran-400.woff2', './fonts/KFGQPC-num.woff2'
];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).catch(function () {}));
});
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C && k.indexOf('sakina-pages') !== 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (u.search.indexOf('dl=1') > -1) { e.respondWith(fetch(req)); return; }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var cp = r.clone(); caches.open(C).then(function (c) { c.put('./index.html', cp); }); return r;
    }).catch(function () {
      return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (r) {
      if (r && r.status === 200) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(req, cp); }); }
      return r;
    });
  }));
});
