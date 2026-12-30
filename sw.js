// Guarda o jogo no aparelho para abrir sem internet.
// Com internet, busca sempre a versão mais nova; sem internet, usa a guardada.
var CACHE = "sudoku-v1";
var FILES = [
  "./",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        // O domínio github.io é dividido com outros projetos: só apaga caches do Sudoku.
        if (k.indexOf("sudoku-") === 0 && k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function fromNetwork(req, key) {
  // Com sinal ruim, desiste em 4 segundos e abre a versão guardada.
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, 4000);
  return fetch(req.url, { cache: "no-cache", signal: ctrl.signal }).then(function (res) {
    if (!res.ok) { clearTimeout(timer); return res; }
    return res.blob().then(function (body) {
      clearTimeout(timer);
      var full = new Response(body, { status: 200, headers: res.headers });
      return caches.open(CACHE)
        .then(function (c) { return c.put(key, full.clone()); })
        .catch(function () {})
        .then(function () { return full; });
    });
  }).catch(function (err) { clearTimeout(timer); throw err; });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  var url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  var home = new URL("./", self.registration.scope).href;
  var isGame = url.href.split(/[?#]/)[0] === home || url.pathname === new URL("index.html", home).pathname;
  if (req.mode === "navigate" && !isGame) return;
  var key = isGame ? home : req.url;
  e.respondWith(
    fromNetwork(req, key).catch(function () {
      return caches.open(CACHE)
        .then(function (c) { return c.match(key); })
        .then(function (hit) { return hit || Response.error(); });
    })
  );
});
