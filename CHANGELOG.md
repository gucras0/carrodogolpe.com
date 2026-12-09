## 1.18.0 — 09/12/2026

- lote-0.html substituída pela versão completa do Gustavo (20:15), no lugar da reconstrução da versão truncada das 20:10 (1.15.0): aurora/reveal/scroll progress, parâmetros completos (feed, hedging com multiplicador EMA/piso/cauda, corpus pares/chars), faixas cron/hedging/AGPL-13 (tilename-contract.mjs)/corpus com rodador ao vivo, presets, testes Node copiáveis/baixáveis, conferência de stdout, critério de pronto, pacote .md/.json, limites/não-li e estado local tradutor-lote0-v1. Adaptada: fontes jsdelivr removidas → fontes do sistema, CSP restritiva + ícone, selo v1.18.0, typo ".Edition" corrigido. Cache SW 1.18.0, selo do contrato-feed atualizado.

## 1.17.0 — 09/12/2026

- Todos os temas do Google News com foco em cibersegurança: Principais, Brasil, Mundo, Negócios, Tecnologia, Ciência, Saúde, Esporte e Entretenimento pelo ângulo ciber/golpe + subtemas ransomware, vazamento, phishing, malware, vulnerabilidades, privacidade/LGPD, Pix, WhatsApp, deepfake/IA, nuvem, IoT, 5G/telecom, criptomoedas e desinformação (32 chips). Os 9 centrais carregam sozinhos; os demais ao tocar no chip (cache por tema), para não pesar no Android. Galeria/mosaico ampliada para até 48 imagens lazy com crédito.

## 1.16.0 — 09/12/2026

- Marca do site: **Rubik's Cube Human Rights News** (pedido do Gustavo, 20:13) — masthead, título, OG/Twitter, JSON-LD (alternateName carrodogolpe.com), topbar, rodapé e manifest/PWA. Tema e endereço mantidos: editoria carrodogolpe.com, carro do golpe/IMSI/Defcon, mesmo repo/Pages, sem CNAME. Cache SW 1.16.0, selos das páginas internas atualizados.

## 1.15.0 — 09/12/2026

- Página lote-0.html (Gustavo, 20:10, truncada no chat — reconstruída fiel ao trecho): quatro contratos na ordem (feed committed/gate do cron, hedging opt-in com stub, teleName AGPL-13, corpus-v2), rodadores ao vivo com presets de defeito, testes Node copiáveis/baixáveis (os 4 num arquivo), conferência de stdout colado, critério de pronto por faixa, pacote .md/.json e limites honestos. Adaptada: CSP restritiva, fontes do sistema (sem jsdelivr), link no rodapé/secnav, sitemap e shell offline (cache 1.15.0).

## 1.14.0 — 09/12/2026

- Feed committed com gate (Qwen ordem 1): `feeds.json` na raiz (edição da curadoria verificada), `tools/build-feed.mjs` busca RSS no build/CI e só substitui `feeds.json` se `tools/feed-contract.mjs` passar no candidato (inválido/vazio/teto = exit 1, arquivo intacto, sem commit); workflow `.github/workflows/feed.yml` cron 3h + manual, gate antes do commit. Contrato aceita caminho e reprova edição vazia. Teste `tests/feed-gate.test.mjs`. Limite: cron ainda não executado no GitHub nesta rodada; runtime segue RSS ao vivo + curadoria.

## 1.13.0 — 09/12/2026

- Escolhas da IA: sistema de seleção de notícias no aparelho (`selecao.js`, sem servidor/sem chave) — relevância por palavras-chave da pauta, recência com decaimento, fonte oficial/curadoria verificada, imagem, dedupe e penalidade de diversidade (fonte/tema repetidos); modos relevância/recentes/máxima diversidade; cada card mostra pontos e por que foi escolhido. Opcional: chave Gemini/OpenAI da pessoa reordena e resume os 12 melhores candidatos (direto aparelho→provedor, chave só na aba, índices validados, motivo em cada card). Recalcula quando o RSS ao vivo chega.

## 1.12.0 — 09/12/2026

- contrato-feed.html atualizado com a versão do Gustavo das 20:00: seção Aquisição (tabela pauta × onde busca × CORS hipótese por fonte × build CI × JSON mesma origem, no lugar de Arquitetura), checklist de Publicação 0/4 com marcadores locais (arquivo na raiz, link no rodapé, worker com cron, Android modo avião), copiar snippet do rodapé, baixar esta página, manchetes/tons por pauta no primeiro paint, estado v2. Adaptada: CSP restritiva e fontes do sistema mantidas (sem CDN jsdelivr), teste real de tools/feed-contract.mjs mesma origem, rodapé LICENSE + código-fonte do carrodogolpe (sem agpl.html inexistente), selo v1.12.0, cache SW 1.12.0.

## 1.11.0 — 09/12/2026

- NEWSROOM completo com código próprio (sem copiar arquivos do repo do template; aprovação explícita do Gustavo para copiar não dada): barra de seções, hero + sidebar (alerta, Em alta/trending, Mais lidas) lado a lado no desktop e empilhado no Android, cards de notícia em grade 2 colunas com manchete principal larga, bloco newsletter honesto sem cadastro/servidor (alerta Google News + copiar link), rodapé em colunas (seções/defesa/código aberto). Mantidos ticker, masthead, RSS, mosaico, música, 7.000 línguas, AGPL e contrato do feed.

## 1.10.0 — 09/12/2026

- Página contrato-feed.html (Gustavo, 19:54): validador ao vivo do contrato do feed — tetos ajustáveis, presets de defeito, primeiro paint, conferência de stdout do Node, critério de pronto, arquitetura e limites. Adaptada: CSP restritiva própria, fontes do sistema (sem CDN), teste real carregado de tools/feed-contract.mjs (mesma origem), link no rodapé, sitemap e shell offline.
- tools/feed-contract.mjs agora lê fixtures/feed-caps.json (exportável da página) e strictOrder.


## 1.9.0 — 09/12/2026

- Mosaico de imagens das notícias: até 24 miniaturas da curadoria + RSS ao vivo (todas as media:content/media:thumbnail/enclosure/img da descrição por item, até 4/item), lazy 640×360, crédito Foto: fonte, link, fallback arte própria, dedupe por URL.
- Explicador: por que o carro do golpe é ruim e por que está no CD Carnaval 2027 (Defcon Stingray, Rubik's Cube Human Rights, música de fundo).

## 1.8.0 — 09/12/2026

- Imagens: hero próprio SVG, thumbs da própria notícia (og:image curadoria 8/10; RSS media:content/media:thumbnail/enclosure/img da descrição ao vivo), lazy 640×360, crédito Foto: fonte, fallback arte própria, sem galeria/foto de imprensa copiada.

## 1.7.0 — 09/12/2026

- Template escolhido pelo Gustavo: NEWSROOM news-portal (uiuxlabz MIT). Barra sticky data/busca, denúncia segura, print CSS. Sem copiar peso.

## 1.6.0 — 09/12/2026

- Template livre avaliado: uiuxlabz (MIT); MERIDIAN (3 páginas, mais leve) venceu NEWS24/NEWSROOM/NEWSMAG/NEWSERS (4). Padrões adaptados sem copiar peso: rail "Mais lidas" numerada da curadoria, atribuição no rodapé + THIRD-PARTY.md. RSS/música/7.000 línguas/AGPL mantidos.
## 1.5.0 — 09/12/2026

- Tipo CNN, mais rápido no Android: bottom nav no polegar, chips sticky, pintura rápida (content-visibility), música e RSS preguiçosos, Save-Data respeitado, PWA (manifest/ícone/service worker offline).

## 1.4.0 — 09/12/2026

- Visual millennial de site de notícia: ticker URGENTE, masthead/manchete gigante, botão Play da banda em destaque, notícias em cards, primeira manchete maior.
- Correção: vírgula faltante no array de notícias.

## 1.3.0 — 09/12/2026

- Histórico: linha do tempo da curadoria verificada (antiga→nova) + 3 entradas verificadas novas (UOL RAULS 09/12/2026, Anatel SP 24/02/2026 e 23/05/2025).
- RSS automático novos temas/chips: Rauls/Tropa do Raul, São Paulo golpes/central móvel, SP crime eletrônico/cibernético (9 temas, região São Paulo, todos crimes eletrônicos/cibernéticos).
- Comentários na internet: links de busca pública Reddit/YouTube/Google News, sem raspar privado, sem spam, comentário não é notícia.
- Mantidos: 7.000 línguas no aparelho, música dos CDs, AGPL, sem glorificação, jornalismo defensivo.

# Changelog

## 1.1.1 — 09/12/2026

- Temas RSS novos: Cibersegurança e Golpes SMS/banco digital (6 temas).
- SEO Google: título/meta/keywords, OpenGraph/Twitter, canonical, JSON-LD, robots.txt, sitemap.xml, aria.
- Leveza medida: index.html ~20 KB (~8,2 KB gzip no GitHub Pages); não é 3 KB — curadoria+explicador+música moram na página, sem servidor.

## 1.0.0 — 09/12/2026

- Nascimento do carrodogolpe.com: agregador de notícias sobre o carro do golpe / ERB fake.
- Curadoria verificada (Agência SP, Anatel, TecMundo, Viva, Tecnoblog) com busca e filtro por fonte/ano.
- Busca ao vivo Google News RSS com aviso honesto de falha e links de reserva.
- Como funciona, como se proteger (desligar 2G) e o que fazer se recebeu o SMS.
- Música Rubik's Cube Human Rights opcional, desligada por padrão.
- AGPL-3.0, README pt/en, diário de desenvolvimento, ci-local.

## 1.1.0 — 09/12/2026

- Música dos CDs como no Tradutor: um CD Carnaval 2027 por vez, player visível, ON/OFF.
- Agregador multi-tema RSS (carro do golpe / IMSI catcher / Defcon / terrorismo), dedupe, chips, auto-refresh 15 min, template reutilizável documentado.

## 1.2.0 — 09/12/2026

- Traduzir esta página no aparelho: 37 línguas do projeto (pt, gn, en…), catálogo preguiçoso de 386 (`linguas.js`, só carrega ao abrir), qualquer das ~7.000 línguas ISO 639-3 por nome/código livre. Sem servidor, nada pré-traduzido: tradutor embutido do navegador ou chave Gemini/OpenAI da pessoa, direto ao provedor, sem guardar a chave. Cache da tradução no aparelho, voltar ao português, RTL hebraico/árabe/persa.
