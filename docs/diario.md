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

## 09/12/2026 — contrato do feed, versão 20:00 (1.12.0)

**Pedido.** Gustavo mandou a versão nova da página do contrato do feed (20:00), com tabela de aquisição e checklist de publicação, coordenando com o agente do template NEWSROOM (1.11.0, publicado antes desta rodada; por isso esta entra como 1.12.0 e o index não foi tocado aqui).

**Problema/decisão.** A seção Arquitetura virou Aquisição: tabela por pauta (carro do golpe, IMSI catcher, Defcon, terrorismo notícia/defesa, cibersegurança, golpes SMS/banco) com onde busca (worker com cron no build), CORS no navegador declarado hipótese por fonte (nenhum feed sondado — não fingir medição), sem CORS no CI e só JSON da mesma origem pro aparelho; 6 cards de arquitetura mantidos. Checklist de Publicação 0/4 com marcadores só no aparelho (arquivo na raiz, link no rodapé, worker com cron commitando feeds.json, Android em modo avião), copiar snippet do rodapé e baixar a página com estado; manchetes e tons por pauta no primeiro paint; localStorage v2; relatório/JSON incluem publicação e CORS-hipótese.

**Adaptações registradas.** Fontes jsdelivr removidas de novo → fontes do sistema + CSP restritiva própria (connect-src só mesma origem); código do teste segue carregado de tools/feed-contract.mjs da mesma origem, sem cópia embutida que diverge; nome real contrato-feed.html (não feed-contract.html) no checklist/snippet/download; rodapé aponta LICENSE e o repo carrodogolpe.com (agpl.html não existe neste site; link era do Tradutor); selo v1.12.0 e cache SW 1.12.0.

**Testes.** JS inline compilado (node --check), ids sem duplicata, contrato do feed exit 0, ci-local com checagens da aquisição/publicação.

**Limites.** Não prova Android/fps/CORS; worker com cron e reteste em modo avião seguem pendentes no checklist; template exato segue sem copiar arquivos do repo.

## 09/12/2026 — seleção de notícias por IA no aparelho (1.13.0)

**Pedido.** Gustavo: pegar um sistema de IA para ir escolhendo as notícias.
**Problema/decisão.** Sem servidor e sem chave obrigatória: `selecao.js` pontua no aparelho relevância (palavras-chave da pauta com peso), recência (decaimento exponencial ~45 dias), fonte oficial, curadoria verificada e imagem; dedupe por título normalizado; seleção gulosa com penalidade de diversidade para fonte/tema repetidos. Modos: relevância+diversidade, mais recentes, máxima diversidade. Transparência: cada card mostra pontos e motivos (“carro do golpe” +30 · fonte oficial +10 · diversidade −9). Alternativa descartada: IA generativa obrigatória (exigiria chave/custo e viraria caixa-preta).
**IA da pessoa (opcional).** Botão “Minha IA reordena e resume”: manda só título/fonte/data dos 12 melhores candidatos para Gemini/OpenAI com a chave da pessoa, direto do aparelho ao provedor, chave só na aba; resposta JSON validada (índices únicos dentro da lista), motivo+resumo de 1 frase por card; falha mantém a seleção do aparelho e avisa, sem fingir.
**Testes.** Módulo testado em Node (topo relevante, dedupe, limite, recentes), JS inline node --check, contrato do feed exit 0, ci-local com checagens da seleção.
**Limites.** Pontuação é heurística transparente, não modelo treinado nem verdade editorial; resumo da IA da pessoa pode errar — conferir na fonte. Reteste Android pendente.

## 09/12/2026 — feed committed + gate do cron (1.14.0, Qwen ordem 1)

**Problema.** Contrato do feed dava exit 0, mas nada impedia um cron futuro de commitar edição quebrada/vazia. **Decisão.** `tools/build-feed.mjs`: busca Google News RSS por pauta no build (sem proxy em runtime, sem IP do leitor), monta candidato schema fechado/tetos/dedupe, roda `tools/feed-contract.mjs` como gate sobre o candidato e só então renomeia para `feeds.json`; inválido/vazio = exit 1 e `feeds.json` intacto. Workflow cron 3h: build+gate → contrato no final → commit só se mudou; falha no gate para antes do commit. Alternativa descartada: proxy CORS em runtime (dependência de terceiro). **Testes.** feed-gate: válido passa, HTML/vazio/teto reprovam, gate recusa sem tocar feeds.json (sha igual); contrato exit 0 em fixture e feeds.json; ci-local. **Limites.** Cron não executado no GitHub ainda (primeiro run é a prova); thumbs do Google News RSS vêm vazias neste caminho (curadoria mantém og:image); site ainda não consome feeds.json em runtime.

Publicação 1.14.0: commit b5b2232 (9 arquivos). `.github/workflows/feed.yml` NÃO subiu: push de workflow via integração = 403 Resource not accessible (conhecido); arquivo pronto local, subir pela interface do GitHub (Actions → novo workflow colando o arquivo) — até lá cron não roda, gate provado local.

## 09/12/2026 — Lote 0, quatro contratos (1.15.0)

**Pedido.** Gustavo mandou às 20:10 a página "Lote 0 · quatro contratos — cron gate, hedging, AGPL, corpus", truncada no chat no meio dos controles. **Reconstrução.** Estrutura/textos/paleta do trecho preservados (nav ordem/1 cron/2 hedging/3 AGPL/4 corpus/pacote/limites, botão "os 4 testes", cards de ordem, parâmetros, faixas com rodador/teste/stdout/critério, pacote em papel, limites); o restante completado no mesmo desenho, declarado na própria página. **Lógica real no aparelho:** validador do feed (schema/tetos/vazio/ordem), simulação de hedging com stub contador (opt-in, últimos 10%, reserva), teleName com prefixos de chave, validador do corpus (schema fechado/procedência). Testes Node embutidos copiáveis; os 4 baixam num arquivo só. **Adaptações:** fontes jsdelivr removidas → sistema + CSP restritiva; selo v1.15.0; publicada no carrodogolpe (gate do feed mora aqui; hedging/teleName/corpus são do Tradutor 1.1.67, citados). **Testes:** JS inline node --check, sem id duplicado, ci-local com checagens da página, contrato do feed exit 0. **Limites:** não prova Android/CORS/chave/MOBI/cron no GitHub; workflow segue pendente pela interface.

## 09/12/2026 — marca Rubik's Cube Human Rights News (1.16.0)

**Pedido.** Gustavo (20:13): colocar Rubik's Cube Human Rights News no site. **Decisão.** Marca principal vira Rubik's Cube Human Rights News no masthead (sem lowercase que mutilava o nome), título, og:title/og:site_name, Twitter, JSON-LD (name novo, alternateName carrodogolpe.com, publisher a banda), topbar, rodapé e manifest (short_name RCHR News). **Mantido:** tema/editoria carrodogolpe.com em subtítulo e rodapé, canonical/URL/repo/Pages iguais, sem CNAME, RSS/música/7.000 línguas/AGPL intactos. Alternativa descartada: renomear repo/domínio (quebraria link e SEO do tema). **Testes:** ci-local com checagens de marca, contrato do feed, JS inline. **Limites:** reteste Android pendente; Google pode demorar a refletir título novo.

## 09/12/2026 — todos os temas Google News + galeria (1.17.0)

**Pedido.** Gustavo: todos os temas RSS do Google News com foco em cibersegurança, muitas imagens na galeria do template, e reenviar o cartão de publicação (o da 1.16.0 deu ruim/recusado). **Decisão.** 32 chips: 9 centrais core (carregam no refresh) + 9 seções Google News (Principais/Brasil/Mundo/Negócios/Tecnologia/Ciência/Saúde/Esporte/Entretenimento) sempre com consulta ciber/golpe + 14 subtemas de cibersegurança. Busca preguiçosa por chip com cache loadedTopics — alternativa descartada: buscar 32 feeds de uma vez via proxy (pesaria no Android e estouraria rate limit). Galeria até 48 thumbs lazy com crédito/link. **Testes:** ci-local com temas novos, contrato do feed, JS inline. **Limites:** tema não-central só após toque; Google News RSS pode falhar por CORS/proxy — aviso honesto mantido; reteste Android pendente.

## 09/12/2026 — Lote 0, versão completa (1.18.0)

**Pedido.** Gustavo mandou às 20:15 a versão completa da página Lote 0 (a das 20:10 tinha vindo truncada e foi reconstruída na 1.15.0). **Decisão.** Substituir a reconstrução pelo arquivo dele integral: aurora/reveal, parâmetros dos quatro contratos (inclusive corpus pares/chars e hedging EMA/piso/cauda), rodadores ao vivo, testes Node embutidos (feed/hedge/tilename/corpus), conferência de stdout, critério de pronto por faixa, pacote e limites. Alternativa descartada: manter a reconstrução simplificada (perdia detalhes dele, ex. nota keyStats/inflight do hedging e pares água/espada longa/falha crítica do corpus). **Adaptações registradas:** fontes externas jsdelivr (Space Grotesk/JetBrains Mono) removidas → fontes do sistema, porque a CSP do site barra CDN; CSP restritiva própria + icon.svg; selo v1.18.0; typo ".Edition vazia" → ". Edição vazia". Cache SW 1.18.0 e selo do contrato-feed acompanham. **Testes:** JS inline node --check, sem id duplicado, sem referência externa além de exemplos/w3.org, ci-local com checagens da versão completa, contrato do feed exit 0. **Limites:** não prova Android/CORS/chave/MOBI/cron no GitHub; reteste no aparelho pendente.
