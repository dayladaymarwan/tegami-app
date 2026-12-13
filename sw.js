/* sw.js - Service Worker PWA TEGAMI (Aset statis di-cache, API GAS selalu langsung ke jaringan) */
const CACHE_NAME = 'tegami-pwa-v1.1.0';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/config.js',
  './js/api.js',
  './js/demo.js',
  './js/templates.js',
  './js/pdf.js',
  './js/app.js',
  './manifest.json',
  './assets/courier-mascot.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  /* Jangan pernah men-cache panggilan ke Google Apps Script atau CDN eksternal dinamis */
  if (url.origin.indexOf('script.google.com') !== -1 || url.origin.indexOf('script.googleusercontent.com') !== -1) {
    event.respondWith(fetch(req));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        var fetchNet = fetch(req).then(function (res) {
          if (res && res.status === 200) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        }).catch(function () { return cached; });
        return cached || fetchNet;
      })
    );
  }
});
