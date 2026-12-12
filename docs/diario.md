## Promo code Muse discreto no rodapé — 11/12/2026 (1.11.6)

Problema/pedido: Gustavo autorizou promo code Muse discreto no rodapé, texto “promo code muse inscreva assim até quarenta e oito horas”, código LIEYSY. Conferência antes: tickets abertos no repo = nenhum; local em 1.11.5, mas remoto/main e live ainda em 1.11.4 (commit 3fd510f) — a 1.11.5 (tutorial de chave grátis do Google) não tinha sido publicada, então esta publicação leva 1.11.5+1.11.6 juntas. Decisão: uma linha só, texto miúdo (`class="meta"`) no fim do rodapé, sem link/banner/pop-up, sem nome/chave; bump 1.11.5→1.11.6 (index/DIAG, SW cache, README pt/en, testes) + CHANGELOG e este diário. Backup pré-mudança em `~/workspace/backups/carrodogolpe-pre-1.11.6-2026-12-11.tar.gz`. Testes: ci-local (com checagem nova do texto exato no rodapé) e ticket-relay na rodada. Limites: Android não validado; validade do código é do programa Muse, não deste site.

## Tutorial chave grátis do Google em todas as páginas do grupo — 10/12/2026 (1.11.5)

Gustavo 23:49: várias chaves gratuitas ao mesmo tempo e o tutorial do Google em todas as outras páginas do grupo. Aqui entrou dentro de “Traduzir esta página”, junto do campo de chave: passo a passo simples, sem cartão, AIza/AQ., mesma chave no Tradutor/Sala onde várias trabalham juntas, limite/termos conferidos, nunca em ticket. Testes na rodada; Android não validado.

## Licença AGPL-3.0 (FSF) conferida em tudo — 10/12/2026

Gustavo 21:22: pôr a licença da Free Software Foundation em tudo. Conferência nos 4 sites/repos (Tradutor, Sala, carrodogolpe, Fix My Code): arquivo `LICENSE` com o texto completo da GNU Affero General Public License v3 (FSF, 2007; 661 linhas, idêntico nos 4), AGPL citada no README e no rodapé/link de licença de cada site. Nada faltando, nenhuma correção necessária. Limites: conferência local dos arquivos; Fix My Code segue sem repo publicado.

## Tickets vistos todo dia — 10/12/2026 (1.11.4)

Problema: aviso visível da hora da verificação diária (~9h44 Brasília), pedido do Gustavo. Decisão: frase simples no rodapé junto do ticket, sem reabrir desenvolvimento. Testes: ci-local na rodada. Limites: Android não validado.

## 10/12/2026 — README diz a versão atual (conferência externa)

Revisão externa (Gemini, 4 partes) leu "1.3.0" no README e achou contradição com o rollback 1.11.1. Conferido: 1.3.0 é entrada histórica (README:44, CHANGELOG), versão atual é 1.11.1 (CHANGELOG topo, index.html NEWSROOM v1.11.1). Correção só de doc: topo do README agora diz a versão atual e que 1.3.0 é histórico. Sem código, sem reabrir desenvolvimento (rollback final segue). Teste: ci-local.

# Diário de desenvolvimento — carrodogolpe.com

## 09/12/2026 — v1.0.0, nascimento do site

**Problema.** Gustavo pediu: "faz um site no GitHub escrito carro do golpe ponto com com agregador de notícias e todas as notícias sobre o carro do golpe e coloca no GitHub".

**Decisão.** Site estático de uma página no GitHub Pages (modalidade jovem: AGPL-3.0, sem servidor, Android primeiro, KISS), repositório `gucras0/carrodogolpe.com`. Título carrodogolpe.com, **sem registrar domínio e sem CNAME** — propriedade do domínio não verificada; endereço real é `gucras0.github.io/carrodogolpe.com/`. Alternativa descartada: registrar/comprar domínio (custo e titularidade não autorizados).

**Conteúdo.** Curadoria só com URL conferida ao vivo na data: Agência SP/SSP-SP (10/09/2025, carro de Itaquera, ~40 mil SMS/hora), TecMundo (set/2025, sem data exata na página conferida — registrado como mês/ano, sem inventar dia), Viva (12/09/2025), Anatel (15/07/2025 e 01/06/2026), Tecnoblog (15/07/2025 e 31/03/2026). Busca por g1/Folha/UOL/Agência Brasil não retornou URL direta conferível nesta rodada — ficaram fora em vez de inventar link; entram quando houver URL verificada. Explicador defensivo: como funciona (ERB fake + queda para 2G sem autenticação), proteção (desligar 2G), conduta ao receber SMS. Nada de instrução para montar antena falsa.

**Implementação.** `index.html` único (CSS/JS embutidos, CSP restritiva, sem fonte externa), filtro busca/fonte/ano sobre a curadoria, busca ao vivo via RSS do Google News com proxy CORS público (allorigins) e estado honesto de falha + botões Google News/Bing. Música da Rubik's Cube Human Rights opcional, desligada por padrão, embed do Spotify só carrega ao ligar (padrão dos outros sites, sem quebrar a página). README pt/en, LICENSE AGPL-3.0 integral, CHANGELOG, teste local.

**Testes.** `node tests/ci-local.mjs`: presença dos arquivos, título, URLs da curadoria com https e fonte/data, ausência de CNAME, música desligada por padrão, aviso honesto de falha da busca ao vivo.

**Limites.** Busca ao vivo depende de proxy CORS de terceiro e da rede do aparelho — pode falhar, e a página diz isso. Curadoria é manual e datada; "todas as notícias" é meta, não fato: a busca ao vivo cobre o resto. Reteste no Android do Gustavo pendente.

**Próximo.** Conferir no Android; adicionar notícias g1/UOL/Folha quando houver URL verificada; ticket de sugestão de notícia via Issues.

## 09/12/2026 19:09 — música dos CDs + agregador multi-tema

**Pedido.** Música de fundo = CDs dele como no Tradutor (um CD por vez, player visível, ON/OFF, texto legível); agregador sempre atualizando: carro do golpe, IMSI catcher, Defcon, terrorismo ligado a IMSI catcher/antena falsa (defensivo); esquema RSS reutilizável como template para outros sites com a música dele.

**Implementação.** Reaproveitado o padrão de `assets/musica.js` do Tradutor: playlists Carnaval 2027 (3 CDs, um sorteado por visita), YouTube nocookie, player visível 200×200 no canto, autoplay mudo, primeiro toque desmuta, shuffle/loop, faixa <2min pulada, ON/OFF. Agregador: `TOPICS` com 4 consultas Google News RSS, fetch paralelo via proxy CORS, dedupe por título normalizado, chips por tema, botão Atualizar, auto-refresh 15 min, carimbo "atualizado às HH:MM", falha honesta com curadoria de reserva. Template documentado no README pt/en.

**Limites.** Proxy CORS de terceiro pode falhar; temas Defcon/terrorismo dependem do que o Google News indexar — sem notícia, a página diz que não há, não inventa.

## 09/12/2026 19:11 — cibersegurança + SEO + leveza

**Pedido.** Mais notícias de cibersegurança, aparecer no Google (cibersegurança/Defcon), tudo GitHub, processado no aparelho, leve ~3 KB.

**Implementação.** 2 temas RSS novos (cibersegurança; golpes SMS/banco digital); SEO completo pt-BR; robots/sitemap; JSON-LD WebSite honesto (sem fingir veículo de imprensa). **Medido:** index.html 20.162 bytes, ~8.248 gzip — acima dos 3 KB sonhados porque curadoria verificada, explicador e música estão embutidos; shell de 3 KB exigiria carregar conteúdo depois e prejudicaria SEO/leitura sem JS. Decisão: manter honesto e leve o bastante, sem servidor.

**Limites.** Aparecer no Google depende de publicar, indexação e tempo — SEO prepara, não garante posição. Repo ainda não criado pelo Gustavo.

## 09/12/2026 19:16 — 7.000 línguas no aparelho

**Pedido.** Não símbolo ISO 7000: pegar as sete mil línguas e traduzir o site hospedado/processado no computador da pessoa, como no Tradutor.

**Implementação.** Catálogo reaproveitado do Tradutor (`multilingue.js`): 37 do projeto primeiro (pt, gn, en), 386 buscáveis em `linguas.js` preguiçoso (10.371 bytes, só ao abrir o painel — abertura não pesa), campo livre aceita qualquer nome/código ISO 639-3 (~7.000 línguas; lista inteira embutida pesaria sem uso, mesmo desenho do Tradutor). Tradução dos textos visíveis no aparelho: tradutor embutido do navegador quando existe, ou chave Gemini/OpenAI da pessoa direto ao provedor (chave só na aba, nunca guardada/enviada a servidor nosso — não há servidor). Cache local por língua, restaurar português, `dir=rtl` para he/ar/fa. Corrigido carimbo 4→6 temas RSS.

**Limites honestos.** Não são 7.000 traduções prontas: é alcance por código livre + IA/navegador da pessoa; língua rara pode traduzir mal ou o provedor recusar — página diz experimental, sem revisão de falante. Sem chave e sem tradutor embutido, não traduz e avisa. Notícias ao vivo que chegarem depois não são retraduzidas automaticamente. Reteste Android pendente; repo ainda não criado.

## 09/12/2026 19:17 — histórico, Rauls, São Paulo, comentários

**Pedido.** Agregador com histórico de todas as notícias do carro do golpe, dos Rauls/tropa do Raul e de tudo em São Paulo; região SP, todos os crimes eletrônicos/cibernéticos no RSS automático; seção de comentários da internet.

**Implementação.** Linha do tempo gerada da curadoria verificada; entradas novas só com URL conferida (UOL Splash RAULS estreia 09/12/2026 — série Netflix, Tropa dos 7, periferia SP, contexto educacional sem glorificar; Anatel Vila Mariana 24/02/2026; Anatel Paraíso 23/05/2025). Chips RSS: Rauls/Tropa do Raul, São Paulo golpes/central móvel, SP crime eletrônico/cibernético — 9 temas, dedupe/auto-refresh mantidos. Comentários: links de busca pública Reddit/YouTube/Google News, sem scraping privado nem spam, aviso boato≠notícia. Mantidos 7.000 línguas e música.

**Limites.** Histórico completo é meta (curadoria datada + RSS cobre o novo); comentários são links de busca, não conteúdo raspado; reteste Android e criação do repo pendentes.

## 09/12/2026 19:44 — visual millennial de site de notícia (1.4.0)

**Pedido.** Melhorar com play e cara de site de notícia millennial.
**Implementação.** Ticker vermelho URGENTE (respeita reduced-motion), masthead com manchete gigante, dek forte, botão Play verde em destaque ligando a música da banda, notícias em cards com primeira manchete maior, títulos de seção com barra vermelha. Mantidos KISS/leve/RSS 9 temas/7.000 línguas/AGPL/Android primeiro. Corrigida vírgula faltante no array NEWS que quebrava o JS.
**Testes.** JS node --check, ci-local.
**Limites.** Reteste visual no Android pendente.

## 09/12/2026 19:45 — tipo CNN, mais rápido no Android (1.5.0)

**Pedido.** CNN-like, melhor/mais rápido, RSS, template Android eficiente de verdade.
**Implementação.** Template móvel: bottom nav fixa no alcance do polegar (Últimas/Temas/Play/Traduzir/Proteger, safe-area), chips de tema sticky com rolagem horizontal, content-visibility para pintura rápida, música preguiçosa (YouTube só carrega no Play — economia de dados/bateria), RSS preguiçoso por IntersectionObserver e desligado automático com Save-Data, PWA manifest+ícone+service worker (cache do shell, rede primeiro, offline de reserva). Mantidos ticker/masthead/cards/RSS/7.000 línguas/AGPL.
**Limites.** SW/PWA só em HTTPS; reteste Android pendente; RSS depende de proxy.

## 09/12/2026 — template livre uiuxlabz (1.6.0)
Problema: Gustavo pediu procurar template software livre de notícias. Avaliação: uiuxlabz MIT, 120 templates; notícias MERIDIAN 3 páginas, NEWS24/NEWSROOM/NEWSMAG/NEWSERS 4. Decisão: MERIDIAN mais leve; adaptar padrões (briefs/mais lidas numeradas) reescritos, sem copiar arquivos/imagens/fontes (peso). Atribuição rodapé + THIRD-PARTY.md. Testes: ci-local verde. Limites: reteste Android pendente.

## 09/12/2026 — NEWSROOM escolhido (1.7.0)
Gustavo escolheu news-portal/NEWSROOM uiuxlabz MIT. Padrões leves adaptados, atribuição THIRD-PARTY, ci-local.

## 09/12/2026 — contrato do feed (Qwen)
Problema: template rápido depende do artefato feed, não só do layout. Decisão: `tools/feed-contract.mjs` Node sem rede — schema fechado, tetos (60 itens, JSON 96 KB, dobra 12), dedupe, ordem determinística, primeiro paint sem script/iframe/handler, imagem lazy/async/medida. Fixture real `fixtures/feeds.sample.json` gerada da curadoria verificada do index (10 notícias, 6 fontes, 4.737 bytes; TecMundo mês/ano virou dia 01 declarado). Testes: exit 0 duas vezes, sha256 primeiro paint 677d4fa4…486d, 40 nós. Limites: não prova Android/fps/CORS; aquisição RSS em runtime segue como está, feed committed é próximo passo.


## 09/12/2026 — imagens das notícias (1.8.0)
Pedido: falta imagens; imagens dos itens, thumb RSS/media/enclosure/og:image, lazy, atribuição, fallback arte própria, sem copiar galeria.
Implementação: hero.svg/thumb-fallback.svg arte própria AGPL; curadoria og:image extraído das matérias (Anatel/Agência SP/Viva/Tecnoblog 8/10; TecMundo/UOL sem acesso ao og:image → fallback, sem inventar); RSS ao vivo extrai media:content/media:thumbnail/enclosure/img da descrição, só https; img lazy/decoding async/640×360/referrerpolicy no-referrer/onerror fallback, legenda Foto: fonte; CSP img-src https; og:image próprio. Fixture feed thumbs atualizada, contrato ok 2x. Limites: thumb hotlink da fonte pode quebrar/bloquear (fallback cobre); direitos da foto são da fonte, uso só miniatura com crédito/link.

## 09/12/2026 — mosaico + CD (1.9.0)

Problema: Gustavo pediu muitas imagens dos RSS para as pessoas olharem e entenderem o carro do golpe, e a ligação com o CD. Decisão: mosaico 2/3 colunas reaproveitando thumbs og/media já extraídas, agora todas as imagens por item do RSS; teto 24, lazy, crédito/link, fallback. Sem copiar galeria de imprensa. Seção nova explica Defcon Stingray no Carnaval 2027 e a música de fundo. Template exato segue pendente de aprovação — nenhum arquivo do repo do template copiado.

## 09/12/2026 — página do contrato do feed (1.10.0)

**Pedido.** Gustavo mandou a página completa do contrato do feed (19:54) para publicar no carrodogolpe, coordenando com o mosaico de imagens (1.9.0, já no ar).

**Implementação.** contrato-feed.html com o conteúdo dele: hero/pipeline, invariantes, validador ao vivo (tetos com slider+number, presets válido/defeitos, métricas, regras, primeiro paint em papel, markup gerado), teste, conferência de stdout, critério de pronto 0/8, arquitetura Android sem servidor e limites/não-li. Adaptações registradas: fontes externas jsdelivr removidas (CSP do site barraria) → fontes do sistema + CSP restritiva própria (connect-src só mesma origem); o código do teste não é cópia embutida — a página busca tools/feed-contract.mjs da mesma origem para exibir/copiar/baixar, então nunca diverge do repo; versão v1.10.0 no selo. Link no rodapé do index, sitemap e shell do service worker (cache 1.10.0). tools/feed-contract.mjs passou a ler fixtures/feed-caps.json + strictOrder, que a página exporta.

**Testes.** JS inline compilado, contrato do feed exit 0, ci-local com checagens da página nova.

**Limites.** Não prova Android/fps/CORS; feed committed em runtime segue próximo passo; reteste no aparelho pendente.

## 09/12/2026 — NEWSROOM completo (1.11.0)

**Pedido.** Gustavo: completar o template com o carrodogolpe.com. Limite registrado: ele não aprovou explicitamente copiar arquivos do repo uiuxlabz/news-portal-html-template após o aviso de segurança — então nada foi copiado; o layout de portal foi completado com código próprio nosso.
**Problema.** Faltavam peças do portal: hero sem sidebar, notícias em lista de 1 coluna, sem trending, sem newsletter, rodapé simples, sem barra de seções.
**Implementação.** Barra de seções rolável (Últimas/Temas/Imagens/Histórico/Proteger/O CD/7.000 línguas/Contrato); grade front hero+sidebar ≥920px (sidebar sticky com alerta de SMS, Em alta com hashtags para os temas, Mais lidas numerada da curadoria), empilhado no Android; cards curated/live em 2 colunas ≥760px com a primeira manchete ocupando a largura toda; newsletter honesta sem cadastro e sem servidor (não fingimos assinatura: alerta Google News + copiar link com clipboard e fallback mostrando a URL); rodapé em 4 colunas. IDs e JS existentes preservados (briefs, chips, mosaico, música, tradução). Cache SW 1.11.0.
**Testes.** ci-local com checagens NEWSROOM, contrato do feed exit 0, JS inline compilado.
**Limites.** Não é o arquivo do template — é o visual completo reescrito; reteste Android pendente.

## 10/12/2026 — rollback para a 1.11.0 (pedido do Gustavo)

**Pedido.** Gustavo: pôr de volta o site carrodogolpe.com com rollback para a primeira versão que ele estava provando, depois do RSS, com foto e com o template novo pronto, antes de a IA estragar tudo.

**Decisão.** Alvo identificado pela sequência do changelog/diário: **1.11.0** — RSS multi-tema (desde 1.1.0), fotos/mosaico das notícias (1.8.0/1.9.0) e NEWSROOM completo pronto (1.11.0), antes da seleção de notícias por IA (1.13.0), do feed committed/gate Qwen (1.14.0), do lote-0 (1.15.0/1.18.0), da marca nova (1.16.0) e dos 32 chips (1.17.0). Alternativas descartadas: 1.0.0 (sem foto, sem template novo), 1.9.0 (foto e RSS, mas template NEWSROOM ainda não completo), 1.12.0 (só atualiza a página do contrato, não é o template).

**Implementação.** Restaurado integralmente do backup `carrodogolpe-1.11.0-2026-12-09.tar.gz` (index, contrato-feed, linguas.js, sw.js cache 1.11.0, manifest, ícones, fixtures, tools, testes, README pt/en). Estado anterior 1.18.0 preservado em `carrodogolpe-pre-rollback-1.18.0-2026-12-10.tar.gz` e no histórico do GitHub — rollback não apaga história. Arquivos posteriores à 1.11.0 (lote-0.html, selecao.js, feeds.json, tools/build-feed.mjs, tests/feed-gate.test.mjs) removidos do site publicado. Sem CNAME: domínio carrodogolpe.com continua não registrado/verificado; endereço real é o GitHub Pages.

**Testes.** `node tests/ci-local.mjs` verde na cópia restaurada antes da publicação.

**Limites.** Reteste no Android do Gustavo pendente; RSS ao vivo depende de proxy CORS/Google News e pode falhar com aviso honesto na página.

## 1.11.1 — contador de visitas (10/12/2026)

- Pedido do Gustavo, em todos os sites. `visitas.js` na raiz: visita 1x por sessão + total a cada 60 s do Worker de estatísticas do Tradutor, dimensão `carrodogolpe`. Só agregado; sem IP/fingerprint; opt-out/DNT/GPC. Cache do SW subiu para `carrodogolpe-1.11.1` pra página nova chegar. Limite: atraso ~1 min; Android por conferir.

## 1.11.2 — ticket de um toque (10/12/2026)

**Pedido e limite.** Gustavo tinha decretado rollback final (1.11.0, depois 1.11.1 com contador) e “não reabrir sem ele pedir”. Agora ele pediu uma coisa só: aplicar, adaptado e nunca cru, o patch da outra IA (partes 5/9 relay, 6/9 botão, teste da parte 51) para o botão “Não funcionou? Clique aqui” virar ticket de um toque. Escopo respeitado à risca: nada de redesign, conteúdo novo ou reabertura do desenvolvimento — só o ticket.

**Problema.** O botão antigo (index.html, rodapé) era link estático para `issues/new`: exigia conta no GitHub, login, escrever e enviar — exatamente o atrito que a regra dele proíbe (“Ninguém dá feedback, nunca”: um toque, sem pedir texto/login/copiar/colar; escrever é opcional, nunca exigido). Sem relay, ticket de pessoa sem conta simplesmente não existe.

**Decisão.** Reusar a infraestrutura já provada do Tradutor em vez de inventar outra: `ticket-relay.js` na raiz é cópia fiel de `assets/ticket-relay.js` do Tradutor (1.1.130), mudando só o site padrão para `carrodogolpe` e o título padrão. O cliente faz `POST https://tradutor-livros-rpg-api.guca0.workers.dev/v1/ticket` com payload fechado `{site, title, body}` — esquema fechado significa que nenhum campo livre novo entra sem mudar o código dos dois lados. O token do GitHub vive só como segredo do Worker; nunca no navegador, no repo ou no chat. Alternativas descartadas: (a) colar o patch cru da outra IA — ela não leu o repo inteiro, e código externo entra adaptado e conferido; (b) formulário com texto obrigatório — viola a regra de um toque; (c) token no cliente — vazaria para qualquer visitante.

**O bloqueio morto `carrodogolpe-sem-gravar`.** O patch previa uma flag “sem gravar” que ninguém gravava nem lia: bloqueio morto, que fingiria uma escolha de privacidade inexistente. Conferido por grep: a flag não existia no repo. Decisão: não criar a flag nem uma tela de escolha fake. Neste site nada é gravado antes do toque — sem log de sessão, sem heatmap, sem súmula de cliques (diferente do Tradutor, aqui não há o que gravar). O DIAG é montado na hora do clique, só com estado grosso e não pessoal: `v=1.11.2|site=carrodogolpe|aparelho=celular|idioma=…|online=sim|sw=sim`. Isso está declarado na própria página, embaixo do botão (“Nada é gravado antes do toque…”), e o ci-local agora falha se a flag morta voltar. Se um dia houver gravação de sessão aqui, aí sim nasce a escolha gravar/não gravar de verdade.

**Implementação.** (1) `ticket-relay.js` novo: saneamento antes de sair (chave de provedor, `Bearer`, e-mail, nome de arquivo, link, HTML, menção e token longo removidos; hash de 64 hex preservado), tetos de 120/12.000 caracteres, timeout de 20 s, sucesso só se a resposta trouxer URL de issue `github.com/gucras0/<repo>/issues/<n>` válida. (2) `index.html`: link estático do rodapé virou botão `ticket-btn` + `ticket-status` (aria-live) + reserva `ticket-reserva`/`ticket-preview`/`ticket-copiar`/`ticket-abrir`, IDs conferidos sem colisão; o script module que já importava `visitas.js` passou a importar também `sendTicketRelay` — mesmo ponto de entrada, sem script novo solto. Botão desabilita durante o envio (anti clique duplo) e reabilita no `finally`. (3) Reserva honesta: erro `relay_not_configured`/503 (Worker ainda sem o segredo, `configured:false`) mostra “o envio automático ainda não está ligado… Nada foi enviado”; erro de rede/offline mostra o equivalente de rede. Nos dois casos a reserva abre com o ticket pronto para copiar ou abrir no GitHub já preenchido. Nunca se finge envio. (4) `sw.js`: cache `carrodogolpe-1.11.1` → `carrodogolpe-1.11.2` e `ticket-relay.js` entrou no precache do shell, senão o botão novo chegaria sem o módulo offline. (5) Bump completo: comentário NEWSROOM v1.11.2 no index, README (versão, bullet do ticket, testes, roadmap curto), CHANGELOG e este diário. Não há arquivo de roadmap separado neste repo; o roadmap ficou como seção curta no README.

**Contador de visitas: decisão registrada.** O contador (1.11.1) não foi tocado nesta rodada — nem código, nem opt-in. Decisão do Gustavo em 10/12/2026 às 19:31: o contador fica como está — “Ali Malta, eles vão ter que aceitar isso”. Ou seja, a pendência “opt-in Malta” está encerrada por decisão dele, não por esquecimento: segue o desenho atual (agregado e anônimo, opt-out local, DNT e GPC respeitados, uma visita por sessão) e não se reabre sem ele pedir.

**Testes.** `node tests/ticket-relay.test.mjs` (adaptado da parte 51, sem rede real, `fetchImpl` falso): saneamento remove chave/e-mail/arquivo; payload tem exatamente as chaves `body/site/title` com site padrão `carrodogolpe`; ticket curto demais e site inventado são recusados; 503 `relay_not_configured` vira erro com código/status, nunca sucesso; sucesso confere URL, número e o corpo do POST; URL de issue fora do dono esperado é recusada. `node tests/ci-local.mjs` verde com 14 checagens novas da 1.11.2 (arquivo do relay, endpoint, site padrão, IDs do botão/reserva, declaração de não-gravação, ausência da flag morta, cache e precache do SW, versão no index). Sintaxe do module inline e do relay conferida com `node --check`. Backup pré-mudança em `~/workspace/backups/carrodogolpe-pre-1.11.2-2026-12-10.tar.gz`.

**Limites honestos.** Não publicado nesta rodada (aguardando o pai/Gustavo). O relay continua sem o segredo do GitHub no Worker — passo manual do Gustavo, token fino só para issues colado como segredo no Cloudflare; até lá, todo clique cai na reserva honesta, que é o comportamento correto e não um defeito escondido. Reteste no Android dele pendente (botão, reserva, copiar). O DIAG simples não carrega heatmap nem log de sessão: se o ticket não bastar para diagnosticar, a ampliação é decisão futura dele, com a escolha gravar/não gravar nascendo junto.

## 1.11.3 — ticket direto pro GitHub, sem relay/reserva (10/12/2026)

**Pedido e limite.** Gustavo, 19:39: “Esse negócio de abrir no GitHub reserva tem que ser o botão. É só essa opção.” Correção dele às 19:40, sobrepondo a leitura anterior: clica “Não funcionou? Clique aqui” e vai **direto** pro GitHub, issue pré-preenchida saneada, sem detalhes/diálogo/preview/copiar/status e sem reserva separada. DIAG invisível no corpo saneado, relay não fica na página, nada sai sem toque. Escopo: só o carrodogolpe, só o ticket — rollback final/NEWSROOM e contador intactos, sem redesign nem conteúdo novo.

**Problema.** A 1.11.2 tinha duas etapas e atrito: toque → tentativa de relay (Worker ainda sem segredo, `configured:false`) → status de erro → reserva em `<details>` com textarea de preview, botão copiar e link “Abrir no GitHub”. Para a pessoa, o caminho real era o link da reserva escondido atrás de status e preview — exatamente o que ele mandou eliminar. Manter o relay na página também mantinha uma promessa de envio automático que hoje não se cumpre.

**Decisão.** Um toque só, direto: o botão virou link estilizado botão (`ticket-btn`/`ticket-direto-btn`, alvo de 52px, foco visível, `aria-label` dizendo que abre o GitHub com o ticket preenchido). No clique, o JS monta o mesmo DIAG de antes (`v=1.11.3|site=carrodogolpe|aparelho=…|idioma=…|online=…|sw=…`), saneia e navega (`location.href`) para `github.com/gucras0/carrodogolpe.com/issues/new?title=…&body=…`. Nada sai sem o toque: nenhum DIAG é montado nem enviado antes do clique, e ele não aparece na página — só no corpo da issue. Alternativas descartadas: (a) reserva com um botão só (leitura das 19:39) — a correção das 19:40 mandou ir direto, sem reserva; (b) manter relay com fallback — ele disse “NÃO relay ficando na página”; (c) href pré-montado no carregamento — montaria o DIAG antes do toque; o href estático fica só com o título, como reserva sem JS, e o corpo completo nasce no clique.

**Implementação.** (1) `index.html`: botão+status+`<details>` de reserva (preview/copiar/abrir) removidos; entrou o link-botão único e a frase honesta embaixo (“Um toque abre o GitHub com o ticket já preenchido. Nada sai sem o toque…”). O script module segue importando `visitas.js` (contador intacto) e agora importa só `ticketGithubUrl`; handler de clique com `preventDefault` + navegação direta. IDs conferidos sem duplicação. (2) `ticket-relay.js`: relay removido do módulo (`sendTicketRelay`, endpoint do Worker e lista de sites saíram); restou o saneamento idêntico ao da 1.11.2 (chave/`Bearer`/e-mail/arquivo/link/HTML/menção/token longo removidos, hash de 64 hex preservado, tetos 120/12.000) como `sanitizeTicketText`/`sanitizedTicket`, mais `ticketGithubUrl`, que monta a URL só a partir do ticket já saneado. Nome do arquivo mantido para não deixar arquivo velho publicado nem mexer no precache além do necessário. (3) `sw.js`: cache `carrodogolpe-1.11.2` → `carrodogolpe-1.11.3`, precache igual (inclui `ticket-relay.js`). (4) Bump de todas as referências atuais para 1.11.3 (index/DIAG, SW, módulo, testes, README pt/en) + CHANGELOG e este diário; entradas históricas da 1.11.2 ficam como registro do que foi sobreposto. Backup pré-mudança em `~/workspace/backups/carrodogolpe-pre-1.11.3-2026-12-10.tar.gz`.

**Testes.** `node tests/ticket-relay.test.mjs`: módulo sem `sendTicketRelay`/endpoint; saneamento remove chave/e-mail/arquivo; ticket saneado só tem título/corpo e recusa corpo curto; href da issue só leva `title`/`body`, com DIAG preservado no corpo e sem chave/e-mail/link/arquivo mesmo com sujeira na entrada; hash do corpo confere com SHA-256 calculado de forma independente no teste, inalterado confere e DIAG/título/hash/texto alterado não confere; script de verificação provado à mão (íntegro sai 0, alterado sai 1). `node tests/ci-local.mjs` verde: trecho do ticket é um link só (sem button/details/textarea), sem `ticket-status`/`ticket-reserva`/`ticket-preview`/`ticket-copiar`/relay/`workers.dev` na página, alvo ≥52px com foco visível, IDs únicos, cache/precache do SW e versão 1.11.3.

**Integridade (Gustavo, 19:41).** “Os únicos tickets que você aceita são os inalterados.” O corpo da issue leva uma última linha invisível pra pessoa, `integridade: sha256:<32 hex>`: SHA-256 truncado a 32 hex (128 bits) do conteúdo canônico `carrodogolpe-ticket-v1\n<título>\n<corpo sem a linha de integridade>`, com título/corpo já saneados e quebras normalizadas para LF, sem nenhum segredo. O hash é calculado no clique (`crypto.subtle`, handler assíncrono que navega direto em seguida) e não aparece na página. Na leitura, a regra é aceitar só o que confere: `verifyTicketIntegrity(título, corpo)` exige a estrutura exata do ticket de um toque (título fixo, linha do botão, DIAG no formato, linha “sem texto”, linha de integridade) e o hash batendo; o script `tools/verificar-ticket.mjs --title "<título da issue>" corpo.md` (ou `-` para stdin) imprime íntegro/inválido e sai 0/1. Alterado — DIAG, título, texto a mais, hash trocado ou removido — é inválido e não prova nada. Limite honesto, sem vender o que não é: sem segredo, hash não prova autoria; quem forjar um texto no formato e recalcular o hash imita um ticket válido. O que ele garante é detectar alteração posterior que mantenha o hash original — ticket que confere é evidência do DIAG como saiu do clique, nunca identidade de quem enviou.

**Limites honestos.** Abrir a issue no GitHub ainda pede conta/login de quem for enviar por lá — é o desenho que ele escolheu (“vai direto pro GitHub”); sem relay, não há envio sem conta. Reteste no Android dele pendente (toque, navegação direta, issue pré-preenchida) — não declarado validado. Se um dia o relay voltar, é decisão nova dele, não resíduo desta versão: hoje não há código de relay na página.

## 11/12/2026 15:58 -03 — Catálogo local publicado, todos os sites estáveis, ticket se der alguma coisa

- **Pedido do Gustavo:** “Publica esse daí e fala que se der alguma coisa tem que submeter o ticket. Aí você coloca um todos os nossos sites vão pra estável”.
- **Decisão:** Sala labs137, Tradutor 1.1.192 e carrodogolpe 1.11.7 publicados como canal estável; Fix My Code 1.1.23 estável local, ainda sem repositório. Catálogo local de 66 modelos por peso entra na Sala e no Tradutor. Rodapés dizem estável e mandam submeter o ticket em “Não funcionou? Clique aqui”.
- **Tickets antes da versão:** Sala #1–#7, Tradutor #50–#66, carrodogolpe 0; nenhum de estranho. #66 segue crash de Retomar sem causa provada.
- **Limite honesto:** estável é decisão/canal do Gustavo, não validação Android completa, não prova de livro ~300 páginas, não prova de modelo local novo no moto g15. Campo continua decidindo; defeito novo vira ticket e conserto.

## 12/12/2026 — Auditoria 1.11.8 (congelado: só defeito provado)

**Achados com mock:** contador desligado/DNT/GPC ainda fazia a leitura do total; SW apagava todos os caches da origem compartilhada com os outros sites do grupo e cacheava erro; `visitas.js` fora do precache quebrava o módulo (contador+ticket) offline. **Conserto:** contador retorna antes de qualquer fetch se desligado e só marca sessão após POST ok; SW só apaga `carrodogolpe-*`, só cacheia `ok`, navegação offline cai no index, `visitas.js` no precache; registro `updateViaCache:'none'` + update, sem `skipWaiting` (versão nova espera fechar/reabrir, não ativa no meio do uso). Aviso simples no rodapé sobre usar sempre o mesmo navegador/atalho (em alguns aparelhos o atalho guarda separado da aba; Chrome Android/computador costuma compartilhar). **Testes:** `tests/auditoria.test.mjs` novo com mock, CI local verde. **Limite:** Android não retestado em campo; backup `backups/carrodogolpe-1.11.7-pre-1.11.8.tar.gz`.
