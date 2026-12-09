// Build (CI/cron), não runtime: busca RSS no build, monta candidato,
// roda o contrato como GATE e só então substitui feeds.json.
// Candidato inválido/vazio => exit 1 e feeds.json fica intacto
// (o workflow falha antes do commit: nada quebrado é publicado).
import { readFileSync, writeFileSync, existsSync, renameSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'feeds.json');
const TMP = join(ROOT, '.feeds.candidate.json');
const TOPICS = [
  ['carro-do-golpe','"carro do golpe" OR "ERB fake" SMS'],
  ['imsi-catcher','"IMSI catcher" OR "falsa antena" celular'],
  ['defcon','DEF CON cibersegurança'],
  ['ciberseguranca','cibersegurança Brasil golpe'],
  ['golpes-sms','golpe SMS banco Brasil'],
  ['rauls','Rauls Tropa do Raul golpe'],
  ['sao-paulo','São Paulo central móvel golpe SMS'],
];
const strip = s => String(s||'').replace(/<!\[CDATA\[|\]\]>/g,'').replace(/<[^>]+>/g,' ')
  .replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  .replace(/\s+/g,' ').trim();
const tag = (x,t) => { const m = x.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>','i')); return m ? strip(m[1]) : ''; };
export function parseRss(xml, topic) {
  return [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(m => {
    const x = m[1];
    const srcM = x.match(/<source[^>]*url="([^"]+)"[^>]*>([\s\S]*?)<\/source>/i);
    return { title: tag(x,'title').slice(0,160), url: tag(x,'link').slice(0,300),
      published: new Date(tag(x,'pubDate') || Date.now()).toISOString(),
      summary: tag(x,'description').slice(0,240), thumb:'', topic, lang:'pt',
      sourceTitle: srcM ? strip(srcM[2]) : 'Google News', sourceUrl: srcM ? srcM[1] : 'https://news.google.com/' };
  }).filter(i => i.title && i.url.startsWith('https://') && !/[<>]/.test(i.title+i.summary));
}
export function buildEdition(all, now = new Date()) {
  const seen = new Set(), items = [], sources = [], srcId = new Map();
  for (const it of all.sort((a,b)=>Date.parse(b.published)-Date.parse(a.published))) {
    if (seen.has(it.url) || items.length >= 60) continue; seen.add(it.url);
    if (!srcId.has(it.sourceTitle) && sources.length < 24) {
      const id = 's'+(sources.length+1); srcId.set(it.sourceTitle,id);
      sources.push({id, title: it.sourceTitle.slice(0,80), url: it.sourceUrl.startsWith('https://')?it.sourceUrl:'https://news.google.com/', lang:'pt'});
    }
    if (!srcId.has(it.sourceTitle)) continue;
    items.push({id:'i'+(items.length+1), source:srcId.get(it.sourceTitle), title:it.title, url:it.url,
      published:it.published, summary:it.summary, thumb:it.thumb||'', topic:it.topic, lang:'pt'});
  }
  // ids estáveis por ordem final (published desc já garantido)
  return { v:1, edition: now.toISOString(), sources, items };
}
export function gate(candidate) {
  writeFileSync(TMP, JSON.stringify(candidate,null,2)+'\n');
  try { execFileSync(process.execPath, [join(ROOT,'tools/feed-contract.mjs'), '.feeds.candidate.json'], {cwd:ROOT, stdio:'inherit'}); }
  catch { try{unlinkSync(TMP)}catch{} return false; }
  renameSync(TMP, OUT); return true;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--from-fixture')) {
    const cand = JSON.parse(readFileSync(join(ROOT,'fixtures/feeds.sample.json'),'utf8'));
    if (!gate(cand)) { console.error('GATE: candidato inválido, feeds.json intacto'); process.exit(1); }
    console.log('feeds.json publicado da fixture (gate ok)'); process.exit(0);
  }
  const all = [];
  for (const [topic,q] of TOPICS) {
    const url = 'https://news.google.com/rss/search?q='+encodeURIComponent(q)+'&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    try { const r = await fetch(url, {headers:{'user-agent':'carrodogolpe-feed/1.0 (+https://gucras0.github.io/carrodogolpe.com/)'}});
      if (!r.ok) { console.error(topic, r.status); continue; }
      all.push(...parseRss(await r.text(), topic)); } catch(e){ console.error(topic, String(e.message||e)); }
  }
  const cand = buildEdition(all);
  console.log('candidato:', cand.items.length, 'itens,', cand.sources.length, 'fontes');
  if (!gate(cand)) { console.error('GATE: candidato inválido/vazio, feeds.json intacto, sem commit'); process.exit(1); }
  console.log('feeds.json atualizado (gate ok)');
}
