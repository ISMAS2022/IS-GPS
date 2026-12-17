// Guarda la pantalla de inicio para que la app abra aunque no haya señal (la web app necesita internet).
var CACHE = 'is-gps-v5';
var FILES = ['./', './index.html', './app.css', './app.js', './config.js',
  './admin/', './admin/index.html', './supervisor/', './supervisor/index.html',
  './iconos/icono-192.png', './iconos/icono-512.png', './iconos/logo-horizontal-oscuro.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Primero la red (para recibir cambios), y si no hay conexión, lo guardado.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // cache: 'no-cache' para recibir siempre la última versión (GitHub Pages guarda 10 min en caché).
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) {
    var copy = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true });
  }));
});
