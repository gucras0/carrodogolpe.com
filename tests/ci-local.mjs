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
for (const x of ["Contrato do feed","schema fechado","tools/feed-contract.mjs","feed-caps.json","Validador ao vivo","Critério de pronto","Limites honestos","v1.10.0"]) ok(cf.includes(x), "contrato-feed: "+x);
ok(!cf.includes("cdn.jsdelivr.net"), "contrato-feed sem fonte CDN (CSP)");
ok(html.includes('href="contrato-feed.html"'), "rodapé linka contrato-feed");
ok(existsSync(join(root,"fixtures/feed-caps.json")), "feed-caps.json existe");
for (const x of ["secnav",'class="front"','class="side"',"Em alta","Mais lidas","newsletter","sem cadastro, sem servidor","footgrid",'id="copySite"','id="historico"','id="cd"']) ok(html.includes(x), "NEWSROOM completo: "+x);
// 1.11.20: ticket direto pro GitHub (sem relay/reserva/status/preview/copiar)
ok(existsSync(join(root,"ticket-relay.js")), "ticket-relay.js existe (só saneamento+URL)");
const relay = readFileSync(join(root,"ticket-relay.js"),"utf8");
ok(relay.includes("ticketGithubUrl") && relay.includes("sanitizeTicketText"), "módulo saneia e monta URL da issue");
ok(relay.includes("verifyTicketIntegrity") && relay.includes("crypto.subtle.digest('SHA-256'") && relay.includes("integridade: sha256:"), "integridade SHA-256 truncado no corpo");
ok(!html.includes("integridade: sha256:"), "hash invisível na página (só no corpo da issue)");
ok(existsSync(join(root,"tools/verificar-ticket.mjs")), "script de verificação do ticket existe");
for (const x of ["sendTicketRelay","TICKET_RELAY_URL","workers.dev","fetch("])
  ok(!relay.includes(x), "sem relay no módulo: "+x);
for (const x of ['id="ticket-btn"','class="ticket-direto-btn"',"Não funcionou? Clique aqui","Nada sai sem o toque","await ticketGithubUrl(montarTicket())","location.href=",'"v=1.11.20"',"issues/new?title="])
  ok(html.includes(x), "ticket direto: "+x);
for (const x of ['id="ticket-status"','id="ticket-reserva"','id="ticket-preview"','id="ticket-copiar"',"ticket-abrir","sendTicketRelay","relay_not_configured","workers.dev/v1/ticket","Abrir no GitHub","Copiar ticket"])
  ok(!html.includes(x), "sem reserva/status/copiar/relay: "+x);
// No trecho do ticket (rodapé) é um link só: sem button/details/textarea.
const trecho = html.slice(html.indexOf('<p><a id="ticket-btn"'), html.indexOf("</footer>"));
ok((trecho.match(/<a /g)||[]).length===1 && !/<button|<details|<textarea/.test(trecho), "ticket é um link-botão só");
ok(/\.ticket-direto-btn\{[^}]*min-height:52px/.test(html), "alvo do polegar >=52px");
ok(html.includes(".ticket-direto-btn:focus-visible"), "foco visível do ticket");
// IDs únicos na página inteira.
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
ok(new Set(ids).size===ids.length, "sem IDs duplicados ("+ids.length+" ids)");
ok(!html.includes("carrodogolpe-sem-gravar"), "sem flag sem-gravar morta (nada gravado, declarado)");
const sw = readFileSync(join(root,"sw.js"),"utf8");
ok(sw.includes('"carrodogolpe-1.11.20"'), "SW cache 1.11.20");
ok(sw.includes('"ticket-relay.js"'), "SW precache ticket-relay.js");
ok(html.includes("v1.11.20") && !html.includes("1.11.19"), "versão 1.11.20 no index");
// 1.11.20: promo code Muse discreto no rodapé (texto exato, sem link)
ok(html.includes('<p class="meta">promo code muse inscreva assim até quarenta e oito horas: LIEYSY</p>'), "promo code muse discreto no rodapé");
ok(sw.includes('"visitas.js"'), "SW precache visitas.js (módulo offline)");
ok(html.includes('updateViaCache:"none"'), "SW registro sem cache HTTP velho");
ok(!sw.includes("skipWaiting()"), "SW novo não ativa por cima do uso");
ok(html.includes("mesmo navegador ou o mesmo atalho"), "aviso simples do atalho separado");
try { const { execFileSync } = await import("node:child_process");
  execFileSync(process.execPath, [join(root,"tests/auditoria.test.mjs")], { stdio: "inherit" });
  execFileSync(process.execPath, [join(root,"tests/ticket-relay.test.mjs")], { stdio: "inherit" });
} catch { fail++; console.log("FAIL auditoria/ticket"); }
ok(html.includes('id="noticia-principal"') && html.includes('noticia-doadores-2026.html'), "notícia principal na primeira página");
ok(existsSync(join(root,"noticia-doadores-2026.html")), "matéria doadores existe");
const mat = readFileSync(join(root,"noticia-doadores-2026.html"),"utf8");
ok(mat.includes("União Química") && mat.includes("Wikimedia Commons") && (mat.match(/<figure>/g)||[]).length>=4, "matéria com imagens creditadas");
for (const tema of ["Doadores de campanha","Financiamento eleitoral / TSE","União Química / Haldol / contratos saúde","Licitações e atas de saúde","EC 143 / doação de empresas","PF / financiamento estrangeiro","Direitos humanos e transparência"]) ok(html.includes(tema), "tema RSS reportagem: "+tema);
for (const tema of ["Garantia da Lei e da Ordem (GLO)","Forças Armadas","Operações GLO"]) ok(html.includes(tema), "tema RSS GLO: "+tema);
for (const tema of ["Lava Jato","Corrupção","Odebrecht / Novonor","Petrobras","Justiça Federal","Guerra do Brasil (monitorar notícias)","Invasão americana (monitorar notícias)"]) ok(html.includes(tema), "tema RSS soberania: "+tema);
for (const tema of ["CIA / EIT / tortura","Medicação involuntária / haloperidol"]) ok(html.includes(tema), "tema RSS CIA: "+tema);
ok(mat.includes("C06541536") && mat.includes("Bureau of Prisons") && mat.includes("Não há prova"), "seção CIA OMS verificada sem ligar União Química");
ok(html.includes('id="noticia-cia-haldol"') && html.includes('noticia-cia-haldol.html'), "reportagem CIA/Haldol na primeira página");
ok(existsSync(join(root,"noticia-cia-haldol.html")), "reportagem CIA/Haldol existe");
const cia = readFileSync(join(root,"noticia-cia-haldol.html"),"utf8");
for (const x of ["C06541536","página 25","Bureau of Prisons","Guantánamo","LIDO","NÃO LIDO","Wikimedia Commons"]) ok(cia.includes(x), "CIA/Haldol: "+x);
ok((cia.match(/<figure>/g)||[]).length>=3, "CIA/Haldol com imagens creditadas");
for (const tema of ["Guantánamo / direitos humanos","Bureau of Prisons / medicação psiquiátrica"]) ok(html.includes(tema), "tema RSS CIA completo: "+tema);
for (const x of ["tabela-mestra de 26 termos","VERDE — provado","AMARELO — provado parcialmente","LARANJA — alegação","VERMELHO — não provado","mais de 50 documentos","Assessment of EITs Effectiveness","electroshock 1955","succinylcholine","Gul Rahman","rough takedown","BLUEBIRD","ARTICHOKE","C06541718","C06541713"]) ok(cia.includes(x), "matriz CIA 26 termos: "+x);
ok((cia.match(/<tr>/g)||[]).length>=27, "matriz CIA com cabecalho + 26 linhas");
for (const x of ["Variações do Haldol","Circuito completo dos grupos de termos","Resposta da CIA ao estudo do Senado em 2013","Categorias documentadas de tortura e maus-tratos","Conclusão provisória verde, amarelo e vermelho","Haldol Decanoate","sem descrição gráfica instrucional","VERMELHO — não provado"]) ok(cia.includes(x), "expansao CIA: "+x);
for (const x of ["Foco Haldol: emergência","Relação com interrogatório: comprovada, possível ou não demonstrada","Etapas da página 25 e imobilização","BOP use-of-force separado","Precedente histórico de drogas na CIA","antipsychotic","neuroleptic","Fernando doando","não há prova de ligação de Fernando","Não se acusa o doador"]) ok(cia.includes(x), "foco Haldol/transparencia: "+x);
console.log(fail ? "\n"+fail+" falha(s)" : "\nci-local verde");
process.exit(fail ? 1 : 0);
