import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let fail = 0;
const ok = (cond, msg) => { console.log((cond ? "ok  " : "FAIL") + " " + msg); if (!cond) fail++; };
for (const f of ["index.html","README.md","README.en.md","LICENSE","CHANGELOG.md","docs/diario.md",".nojekyll"])
  ok(existsSync(join(root,f)), "existe " + f);
ok(!existsSync(join(root,"CNAME")), "sem CNAME (domínio não verificado)");
const html = readFileSync(join(root,"index.html"),"utf8");
ok(html.includes("<title>carrodogolpe.com"), "título carrodogolpe.com");
ok(html.includes("GNU AGPL-3.0") || html.includes("AGPL-3.0"), "AGPL citada");
ok(readFileSync(join(root,"LICENSE"),"utf8").includes("GNU AFFERO GENERAL PUBLIC LICENSE"), "LICENSE AGPL integral");
const urls = [...html.matchAll(/u:"(https:\/\/[^"]+)"/g)].map(m=>m[1]);
ok(urls.length >= 7, "curadoria com >=7 notícias ("+urls.length+")");
ok(urls.every(u=>u.startsWith("https://")), "todas as URLs https");
for (const host of ["agenciasp.sp.gov.br","apostas.tecmundo.com.br","viva.com.br","gov.br/anatel","tecnoblog.net"])
  ok(urls.some(u=>u.includes(host)), "fonte presente: "+host);
ok((html.match(/d:"20\d\d-\d\d/g)||[]).length === urls.length, "toda notícia tem data");
ok(html.includes('id="musicOn" checked'), "música ligada por padrão com ON/OFF (como Tradutor)");
for (const tema of ["Carro do golpe","IMSI catcher","Defcon","Terrorismo","Cibersegurança","Golpes SMS/banco digital","Rauls / Tropa do Raul","São Paulo golpes/central móvel","SP crime eletrônico/cibernético"]) ok(html.includes(tema), "tema RSS: "+tema);
ok(html.includes("dedupe") && html.includes("15*60*1000"), "dedupe + auto-refresh 15min");
ok(html.includes("OLAK5uy_"), "CDs da banda (playlists Carnaval 2027)");
ok(html.includes("sem fingir") || html.includes("Sem fingir"), "aviso honesto de falha da busca ao vivo");
ok(html.includes("news.google.com/rss/search"), "busca ao vivo Google News RSS");
ok(!/openbts|osmocom|hackrf|limesdr/i.test(html), "sem instrução de montar ERB falsa");
for (const f of ["robots.txt","sitemap.xml"]) ok(existsSync(join(root,f)), "SEO existe "+f);
for (const x of ["canonical","og:title","twitter:card","application/ld+json","cibersegurança"]) ok(html.includes(x), "SEO: "+x);
for (const x of ["7.000 línguas","linguas.js","ISO 639-3","tradutor embutido","Voltar ao português"]) ok(html.includes(x), "tradução: "+x);
ok(existsSync(join(root,"linguas.js")), "catálogo linguas.js existe");
const ling=readFileSync(join(root,"linguas.js"),"utf8");
ok(ling.includes("pt-BR|português") && ling.indexOf("gn|guarani")<ling.indexOf("en|inglês"), "37 do projeto pt>gn>en primeiro");
ok((ling.match(/\|/g)||[]).length>=700, "catálogo 386 línguas");
for (const x of ["Histórico — linha do tempo",'id="timeline"',"Comentários na internet","reddit.com/search","youtube.com/results","sem raspar comentário privado","UOL Splash"]) ok(html.includes(x), "histórico/comentários: "+x);
for (const x of ["hero.svg","thumb-fallback.svg","media:content","media:thumbnail","enclosure","og:image","Foto: ","loading=\"lazy\"","width=\"640\""]) ok(html.includes(x), "imagens: "+x);
ok((html.match(/img:"https/g)||[]).length>=8, "curadoria com thumbs da fonte");
ok(existsSync(join(root,"contrato-feed.html")), "contrato-feed.html existe");
const cf = readFileSync(join(root,"contrato-feed.html"),"utf8");
for (const x of ["Contrato do feed","schema fechado","tools/feed-contract.mjs","feed-caps.json","Validador ao vivo","Critério de pronto","Limites honestos","v1.15.0","Aquisição: build, não runtime","hipótese: sem ACAO","Publicação","pubCount","copySnippet","dlPage"]) ok(cf.includes(x), "contrato-feed: "+x);
ok(!cf.includes("cdn.jsdelivr.net"), "contrato-feed sem fonte CDN (CSP)");
ok(html.includes('href="contrato-feed.html"'), "rodapé linka contrato-feed");
ok(existsSync(join(root,"fixtures/feed-caps.json")), "feed-caps.json existe");
for (const x of ["secnav",'class="front"','class="side"',"Em alta","Mais lidas","newsletter","sem cadastro, sem servidor","footgrid",'id="copySite"','id="historico"','id="cd"']) ok(html.includes(x), "NEWSROOM completo: "+x);
for (const x of ["Escolhas da IA",'id="picks"','id="pickMode"','id="pickAiBtn"',"selecao.js","por quê","sem servidor e sem chave"]) ok(html.includes(x), "seleção IA: "+x);
ok(existsSync(join(root,"selecao.js")), "selecao.js existe");
const sel=readFileSync(join(root,"selecao.js"),"utf8");
for (const x of ["scoreItem","diversidade","curadoria verificada","fonte oficial"]) ok(sel.includes(x), "selecao.js: "+x);
for (const f of ["feeds.json","tools/build-feed.mjs","tests/feed-gate.test.mjs"]) ok(existsSync(join(root,f)), "feed committed: "+f);
// workflow: push via integração é 403 no GitHub (conhecido); arquivo
// local pronto p/ subir pela interface — se existir, gate antes do commit
if (existsSync(join(root,".github/workflows/feed.yml"))) { const wf=readFileSync(join(root,".github/workflows/feed.yml"),"utf8");
  ok(wf.includes("cron:") && wf.indexOf("build-feed") < wf.indexOf("git commit"), "cron com gate antes do commit"); }
ok(existsSync(join(root,"lote-0.html")), "lote-0.html existe");
const l0 = readFileSync(join(root,"lote-0.html"),"utf8");
for (const x of ["Lote 0","quatro contratos","cron gate","hedging","AGPL-13","corpus-v2","rodador ao vivo","os 4 testes","critério de pronto","Limites honestos","v1.15.0"]) ok(l0.includes(x), "lote-0: "+x);
ok(!l0.includes("cdn.jsdelivr.net"), "lote-0 sem fonte CDN (CSP)");
ok(html.includes('href="lote-0.html"'), "rodapé linka lote-0");
console.log(fail ? "\n"+fail+" falha(s)" : "\nci-local verde");
process.exit(fail ? 1 : 0);
