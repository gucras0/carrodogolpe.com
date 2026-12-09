// tools/feed-contract.mjs — Node, sem navegador, sem rede, sem token.
// Contrato do feed (Qwen, 09/12/2026): schema fechado + tetos + primeiro
// paint sem script/iframe. Tetos = orçamento escolhido, não medição.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_CAPS = { items: 60, sources: 24, title: 160, summary: 240, url: 300, bytes: 96000, fold: 12, nodesPerItem: 6 };
const CAPS_FILE = join(ROOT, 'fixtures', 'feed-caps.json');
const CAPS = existsSync(CAPS_FILE) ? { ...DEFAULT_CAPS, ...JSON.parse(readFileSync(CAPS_FILE, 'utf8')) } : DEFAULT_CAPS;
const STRICT = CAPS.strictOrder !== false;
const TOP = ['v','edition','sources','items'];
const SRC = ['id','title','url','lang'];
const ITEM = ['id','source','title','url','published','summary','thumb','topic','lang'];

let fails = 0;
const ok = (n, c) => { console.log((c ? 'ok    ' : 'FALHA ') + n); if (!c) fails++; };
const closed = (o, keys) => !!o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).every(k => keys.includes(k));
const https = u => typeof u === 'string' && u.startsWith('https://') && !/\s/.test(u);
const plain = s => typeof s === 'string' && !/[<>]/.test(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

function validateFeed(f) {
  const bad = [];
  if (!closed(f, TOP)) return ['topo fora do schema fechado'];
  if (f.v !== 1) bad.push('v != 1');
  if (!Number.isFinite(Date.parse(f.edition))) bad.push('edition invalida');
  if (!Array.isArray(f.sources) || f.sources.length > CAPS.sources) bad.push('sources acima do teto');
  if (!Array.isArray(f.items) || f.items.length > CAPS.items) bad.push('items acima do teto');
  (f.sources || []).forEach((s, i) => {
    if (!closed(s, SRC)) bad.push('source ' + i + ': chave fora do schema');
    if (!https(s.url)) bad.push('source ' + i + ': url nao https');
  });
  const seen = new Set();
  (f.items || []).forEach((it, i) => {
    if (!closed(it, ITEM)) bad.push('item ' + i + ': chave fora do schema');
    if (!plain(it.title) || !it.title || it.title.length > CAPS.title) bad.push('item ' + i + ': title');
    if (!plain(it.summary) || it.summary.length > CAPS.summary) bad.push('item ' + i + ': summary');
    if (!https(it.url) || it.url.length > CAPS.url) bad.push('item ' + i + ': url');
    if (it.thumb && (!https(it.thumb) || it.thumb.length > CAPS.url)) bad.push('item ' + i + ': thumb');
    if (!Number.isFinite(Date.parse(it.published))) bad.push('item ' + i + ': published');
    if (seen.has(it.url)) bad.push('item ' + i + ': url duplicada');
    seen.add(it.url);
  });
  if (STRICT) {
    const want = [...(f.items || [])].sort((a, b) => Date.parse(b.published) - Date.parse(a.published) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    if (want.map(x => x.url).join('|') !== (f.items || []).map(x => x.url).join('|')) bad.push('ordem nao deterministica');
  }
  return bad;
}

function firstPaint(f) {
  return (f.items || []).slice(0, CAPS.fold).map(it =>
    '<article class="card"><a href="' + esc(it.url) + '" rel="noopener">' +
    (it.thumb ? '<img src="' + esc(it.thumb) + '" alt="" width="320" height="180" loading="lazy" decoding="async">' : '') +
    '<h3>' + esc(it.title) + '</h3><p>' + esc(it.summary) + '</p></a></article>'
  ).join('');
}

const FIXTURE = process.argv[2] ? resolve(process.argv[2]) : join(ROOT, 'fixtures', 'feeds.sample.json');
if (!existsSync(FIXTURE)) { console.log('FALHA fixture ausente: ' + FIXTURE); process.exit(1); }
const feed = JSON.parse(readFileSync(FIXTURE, 'utf8'));

const issues = validateFeed(feed);
ok('edicao nao vazia', Array.isArray(feed.items) && feed.items.length > 0);
ok('schema fechado + tetos + dedupe + ordem', issues.length === 0);
if (issues.length) console.log(issues.slice(0, 12).join('\n'));

const bytes = Buffer.byteLength(JSON.stringify(feed), 'utf8');
ok('JSON dentro do orcamento de ' + CAPS.bytes + ' bytes', bytes <= CAPS.bytes);

const a = firstPaint(feed), b = firstPaint(feed);
ok('primeiro paint deterministico', a === b);
ok('sem script no primeiro paint', !/<script/i.test(a));
ok('sem iframe/player no primeiro paint', !/<iframe/i.test(a));
ok('sem handler inline', !/\son[a-z]+\s*=/i.test(a));
ok('sem src vazio', !/src=""/.test(a));
const imgs = a.match(/<img\b[^>]*>/gi) || [];
ok('toda img tem lazy + async + width + height', imgs.every(t => /loading="lazy"/.test(t) && /decoding="async"/.test(t) && /width="/.test(t) && /height="/.test(t)));
const cards = (a.match(/<article/g) || []).length;
ok('dobra limitada a ' + CAPS.fold + ' cartoes', cards <= CAPS.fold);
const nodes = (a.match(/<[a-z]/gi) || []).length;
ok('nos do primeiro paint dentro do teto', nodes <= CAPS.fold * CAPS.nodesPerItem);

console.log('bytes(json)=' + bytes + ' cartoes=' + cards + ' nos=' + nodes);
console.log('sha256(primeiro paint)=' + createHash('sha256').update(a).digest('hex'));
console.log(fails ? 'FALHOU: ' + fails + ' invariante(s)' : 'contrato do feed ok');
process.exit(fails ? 1 : 0);
