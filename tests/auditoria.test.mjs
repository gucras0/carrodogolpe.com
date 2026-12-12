// Auditoria 1.11.8: defeitos provados com mock, sem rede de verdade.
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const setTimeoutReal = setTimeout;
async function cenarioVisitas({ desligado = false, dnt = null, postOk = true }) {
  const chamadas = [];
  const guardado = new Map(desligado ? [['carrodogolpe-sem-estatisticas', '1']] : []);
  const sessao = new Map();
  globalThis.localStorage = { getItem: k => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, v) };
  globalThis.sessionStorage = { getItem: k => sessao.get(k) ?? null, setItem: (k, v) => sessao.set(k, v) };
  Object.defineProperty(globalThis, 'navigator',
    { value: { doNotTrack: dnt, globalPrivacyControl: false }, configurable: true });
  globalThis.document = { hidden: false };
  globalThis.innerWidth = 400;
  const timers = [];
  globalThis.setInterval = (...a) => { timers.push(a); return 1; };
  globalThis.setTimeout = () => 1;
  globalThis.fetch = async (url, opts) => {
    chamadas.push([url, opts?.method || 'GET']);
    return { ok: opts?.method === 'POST' ? postOk : true,
             json: async () => ({ porSite: { carrodogolpe: { visitas: 7 } } }) };
  };
  const { contadorVisitas } = await import('../visitas.js?c=' + Math.random());
  const el = { textContent: '', title: '' };
  contadorVisitas('carrodogolpe', el);
  await new Promise(r => setTimeoutReal(r, 10));
  return { chamadas, el, sessao, timers };
}
let c = await cenarioVisitas({ desligado: true });
assert.equal(c.chamadas.length, 0, 'desligado: nem leitura do total sai');
assert.equal(c.timers.length, 0);
c = await cenarioVisitas({ dnt: 'yes' });
assert.equal(c.chamadas.length, 0, 'DNT yes respeitado');
c = await cenarioVisitas({});
assert.equal(c.chamadas.filter(x => x[1] === 'POST').length, 1);
assert.ok(c.el.textContent.includes('7 visitas'));
c = await cenarioVisitas({ postOk: false });
assert.equal(c.sessao.get('carrodogolpe-visita-contada'), undefined,
  'POST falhou: sessão não marcada como contada');

// SW com mock: erro não cacheia, ok cacheia, cache alheio fica,
// sem skipWaiting (versão nova espera fechar/reabrir)
async function cenarioSw(respostaFetch) {
  const ouvintes = {}; const guardados = new Map();
  const cache = { addAll: async () => {}, put: async (req, r) => guardados.set(req.url || req, r) };
  const ctx = {
    self: { addEventListener: (n, f) => { ouvintes[n] = f; },
            skipWaiting: async () => { guardados.set('skipWaiting', true); },
            clients: { claim: async () => {} } },
    caches: { open: async () => cache,
              keys: async () => ['carrodogolpe-1.11.7', 'tradutor-1', 'carrodogolpe-1.11.8'],
              delete: async k => guardados.set('apagou:' + k, true),
              match: async (req) => (req === 'index.html' ? 'INDEX' : undefined) },
    location: { origin: 'https://exemplo.test' },
    fetch: async () => respostaFetch,
    URL, Response,
  };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), ctx);
  let prometido;
  ouvintes.fetch({ request: { method: 'GET', url: 'https://exemplo.test/pagina', mode: 'navigate' },
                   respondWith: p => { prometido = p; } });
  const r = await prometido;
  let instalacao, ativacao;
  ouvintes.install({ waitUntil: p => { instalacao = p; } });
  await instalacao;
  ouvintes.activate({ waitUntil: p => { ativacao = p; } });
  await ativacao;
  return { r, guardados };
}
let sw = await cenarioSw({ ok: false, status: 500, clone() { return this; } });
assert.ok(![...sw.guardados.keys()].some(k => String(k).includes('/pagina')), '500 não cacheado');
assert.ok(sw.guardados.has('apagou:carrodogolpe-1.11.7'), 'cache velho deste site sai');
assert.ok(!sw.guardados.has('apagou:tradutor-1'), 'cache de outro site fica');
assert.ok(!sw.guardados.has('skipWaiting'), 'SW novo não ativa por cima do uso');
sw = await cenarioSw({ ok: true, status: 200, clone() { return this; } });
assert.ok([...sw.guardados.keys()].some(k => String(k).includes('/pagina')), '200 cacheado');

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes('updateViaCache:"none"'), 'registro sem cache HTTP velho');
assert.ok(html.includes('mesmo navegador ou o mesmo atalho'), 'aviso simples do atalho');
console.log('auditoria.test.mjs ok');
