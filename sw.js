const CACHE = 'alioth-2027-01-02-7';
const CORE = ['./', 'index.html', 'styles.css?v=20270102-7', 'theme.css?v=20270102-7', 'app.js?v=20270102-7', 'xray.js?v=20270102-7', 'data.js?v=20270102-7', 'manifest.webmanifest', 'assets/icon-192.png', 'assets/fonts/onest-latin-wght-normal.woff2', 'assets/fonts/onest-cyrillic-wght-normal.woff2', 'assets/fonts/unbounded-latin-wght-normal.woff2', 'assets/fonts/unbounded-cyrillic-wght-normal.woff2'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).catch(function () {}));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || /\.mp3$/.test(url.pathname)) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
      return r;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) {
    var net = fetch(e.request).then(function (r) {
      if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
      return r;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
