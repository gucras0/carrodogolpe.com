/* Seleção de notícias no aparelho — sem servidor, sem chave.
   Pontuação transparente: relevância (palavras-chave da pauta),
   recência (decaimento), fonte oficial/curadoria, imagem,
   e penalidade de diversidade (mesma fonte/tema repetidos).
   A IA da pessoa (chave própria) pode reordenar/resumir depois. */
(function (root) {
  "use strict";
  var KEYWORDS = [
    ["carro do golpe", 30], ["erb fake", 28], ["antena falsa", 26],
    ["imsi", 26], ["stingray", 24], ["golpe do sms", 24],
    ["central móvel", 20], ["central movel", 20], ["sms falso", 18],
    ["anatel", 16], ["defcon", 14], ["2g", 12], ["banco", 8],
    ["são paulo", 8], ["sao paulo", 8], ["rauls", 8], ["cibersegurança", 8],
    ["crime eletrônico", 8], ["estelionato", 8], ["golpe", 6], ["fraude", 5]
  ];
  var OFFICIAL = /(gov\.br|anatel|agenciasp|ssp|polícia|policia)/i;
  function norm(s) { return String(s || "").toLowerCase(); }
  function dateOf(x) {
    if (!x) return null;
    if (x.d instanceof Date) return x.d;
    if (typeof x.d === "string" && x.d) { var t = Date.parse(x.d.length === 7 ? x.d + "-01" : x.d); return isNaN(t) ? null : new Date(t); }
    return null;
  }
  function scoreItem(x, now) {
    now = now || Date.now();
    var text = norm(x.t) + " " + norm(x.r) + " " + norm(x.topicNome);
    var parts = [], total = 0;
    KEYWORDS.forEach(function (k) {
      if (text.indexOf(k[0]) >= 0) { total += k[1]; parts.push({ label: "“" + k[0] + "”", points: k[1] }); }
    });
    var d = dateOf(x);
    if (d) {
      var days = Math.max(0, (now - d.getTime()) / 86400000);
      var rec = Math.round(30 * Math.exp(-days / 45));
      if (rec > 0) { total += rec; parts.push({ label: days < 1 ? "hoje" : "há " + Math.round(days) + "d", points: rec }); }
    }
    if (x.curated) { total += 10; parts.push({ label: "curadoria verificada", points: 10 }); }
    if (OFFICIAL.test(norm(x.s))) { total += 10; parts.push({ label: "fonte oficial", points: 10 }); }
    if (x.img) { total += 4; parts.push({ label: "tem imagem", points: 4 }); }
    return { score: total, parts: parts };
  }
  function dedupeKey(x) {
    return norm(x.t).replace(/[^a-z0-9à-ÿ]+/g, " ").trim().slice(0, 90);
  }
  /* mode: "relevancia" | "recentes" | "diversidade" */
  function rank(items, opts) {
    opts = opts || {};
    var now = opts.now || Date.now(), limit = opts.limit || 6, mode = opts.mode || "relevancia";
    var seen = {}, pool = [];
    (items || []).forEach(function (x) {
      var k = dedupeKey(x);
      if (!k || seen[k]) return;
      seen[k] = 1;
      var s = scoreItem(x, now);
      pool.push({ item: x, score: s.score, parts: s.parts, why: [] });
    });
    if (mode === "recentes") {
      pool.sort(function (a, b) { return ((dateOf(b.item) || 0) - (dateOf(a.item) || 0)) || b.score - a.score; });
      return pool.slice(0, limit).map(function (p) {
        p.why = ["mais recente"].concat(p.parts.slice(0, 3).map(function (q) { return q.label + " +" + q.points; }));
        return p;
      });
    }
    var divPenalty = mode === "diversidade" ? 18 : 9;
    var chosen = [], srcCount = {}, topicCount = {};
    while (pool.length && chosen.length < limit) {
      var best = null, bestAdj = -Infinity;
      pool.forEach(function (p) {
        var adj = p.score
          - divPenalty * (srcCount[norm(p.item.s)] || 0)
          - (norm(p.item.topicNome || p.item.topic) ? Math.round(divPenalty * 0.7) * (topicCount[norm(p.item.topicNome || p.item.topic)] || 0) : 0);
        if (adj > bestAdj) { bestAdj = adj; best = p; }
      });
      pool.splice(pool.indexOf(best), 1);
      var pen = best.score - bestAdj;
      best.why = best.parts.slice(0, 4).map(function (q) { return q.label + " +" + q.points; });
      if (pen > 0) best.why.push("diversidade −" + pen);
      best.adjusted = bestAdj;
      chosen.push(best);
      srcCount[norm(best.item.s)] = (srcCount[norm(best.item.s)] || 0) + 1;
      var tk = norm(best.item.topicNome || best.item.topic);
      if (tk) topicCount[tk] = (topicCount[tk] || 0) + 1;
    }
    return chosen;
  }
  var api = { scoreItem: scoreItem, rank: rank, KEYWORDS: KEYWORDS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SelecaoIA = api;
})(typeof window !== "undefined" ? window : globalThis);
