/* Modo offline do app da Cozinha do Bebê (/app).
   Fica na raiz para poder controlar o endereço /app (sem barra no final).
   Estratégia: busca na rede primeiro e guarda uma cópia; sem internet, usa a cópia. */
var CACHE = "cozinha-app-v1";
var BASE = ["/app/dados.js", "/app/dados2.js", "/app/plano.js", "/app/icon-192.png", "/marca/icone.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || req.headers.has("range") || /\.mp4$/.test(url.pathname)) return;
  if (!(url.pathname === "/app" || url.pathname.indexOf("/app/") === 0 || url.pathname.indexOf("/_ext/") === 0 || url.pathname.indexOf("/marca/") === 0)) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok && !res.redirected && res.type === "basic") {
      var copia = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req.mode === "navigate" ? "/app" : req, copia); });
    }
    return res;
  }).catch(function () {
    return caches.match(req.mode === "navigate" ? "/app" : req, { ignoreSearch: true });
  }));
});
