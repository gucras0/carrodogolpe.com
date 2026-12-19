// Service worker: guarda a página pra abrir offline. Versão no nome
// do cache. Sem skipWaiting: versão nova espera fechar/reabrir,
// nunca ativa por cima de quem está usando agora.
const C = "carrodogolpe-1.11.10";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon.svg",
  "hero.svg", "thumb-fallback.svg", "contrato-feed.html",
  "ticket-relay.js", "visitas.js", "noticia-doadores-2026.html",
  "imagens-noticia/congresso.svg", "imagens-noticia/urna.svg",
  "imagens-noticia/paulista.svg", "imagens-noticia/ampola.svg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)));
});
self.addEventListener("activate", e => {
  // Só cache deste site sai: a origem é dividida com os outros
  // sites do grupo e o cache deles não é nosso pra apagar.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks
      .filter(k => k.startsWith("carrodogolpe-") && k !== C)
      .map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    // Erro (404/500) não entra no cache: offline não serve erro.
    if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    .then(m => m || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
