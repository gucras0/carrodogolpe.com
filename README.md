# carrodogolpe.com

Agregador de notícias sobre o **carro do golpe**: veículo com antena falsa de celular (ERB fake) que dispara SMS fraudulentos fingindo ser banco, no Brasil.

Site: https://gucras0.github.io/carrodogolpe.com/

**Versão atual: 1.11.19 estável** — reportagem CIA/Haldol com tabela-mestra de 26 termos, variações do Haldol, circuito completo dos grupos, resposta CIA ao Senado 2013, categorias documentadas de tortura/maus-tratos e conclusão provisória verde/amarelo/vermelho, foco emergência versus alteração de estado, etapas p.25/imobilização, BOP use-of-force separado, variantes antipsychotic/neuroleptic e pergunta de transparência Fernando/Haldol sem acusação, classificação verde/amarelo/laranja/vermelho em texto acessível, 50+ documentos de 2016, Guidelines, Assessment 2005, electroshock 1955 separado e succinylcholine sem prova de EIT. — se der alguma coisa, submeta o ticket em “Não funcionou? Clique aqui”. (rollback final 1.11.0 + contador de visitas + ticket direto pro GitHub; entradas 1.3.0 abaixo são histórico, não a versão do site).

## O que tem

- 1.11.19 (auditoria, site congelado — só defeito provado): contador desligado/DNT/GPC não faz chamada nenhuma; service worker não apaga cache dos outros sites do grupo nem cacheia erro, `visitas.js` entrou no precache offline, registro com `updateViaCache:'none'` e versão nova espera fechar/reabrir. Dica no rodapé: use sempre o mesmo navegador/atalho, em alguns aparelhos o atalho guarda separado da aba.

- Curadoria verificada de notícias (Agência SP/SSP-SP, Anatel, TecMundo, Viva, Tecnoblog), com fonte, data e link — nenhuma notícia inventada.
- Busca e filtro por fonte e ano.
- Busca ao vivo no RSS do Google News pelo navegador, com aviso honesto quando falha (CORS/rede) e links de busca como reserva.
- Explicação simples: como funciona, como se proteger (desligar o 2G), o que fazer se recebeu o SMS.
- Botão “Não funcionou? Clique aqui” de um toque: clicou, vai direto pro GitHub com a issue já preenchida — sem relay, sem reserva, sem preview/copiar/status. Nada sai sem o toque e nada é gravado antes dele; só no clique vai um diagnóstico simples saneado no corpo da issue, sem dado pessoal, com hash de integridade invisível — na leitura só se aceita ticket inalterado que confere (`node tools/verificar-ticket.mjs --title "<título>" corpo.md`).
- Música de fundo opcional da Rubik's Cube Human Rights, desligada por padrão; só carrega se a pessoa ligar.

## Princípios (modalidade jovem)

- Software livre, GNU AGPL-3.0. Sem servidor, sem conta, sem rastreio: uma página estática no GitHub Pages, feita para celular Android.
- Educacional e defensivo. Não ensina a montar antena falsa — isso é crime.
- O nome é carrodogolpe.com; nenhum domínio foi registrado por este projeto e não há CNAME. O endereço real é o do GitHub Pages acima.

## Rodar local

Abra `index.html` no navegador, ou `python3 -m http.server` na pasta.

## Testes

`node tests/ci-local.mjs` e `node tests/ticket-relay.test.mjs`

## Roadmap

- Reteste no Android (contador + ticket direto). Nada além disso sem pedido do Gustavo: o rollback final segue valendo.

## Créditos

Gustavo (guca0) · Rubik's Cube Human Rights. Obrigado às IAs que ajudaram a revisar: Muse (Meta), Gemini (Google), Claude (Anthropic), ChatGPT (OpenAI), Qwen (Alibaba).

English: [README.en.md](README.en.md) · Diário: [docs/diario.md](docs/diario.md)

## Template reutilizável

O agregador é um template: troque `TOPICS` no `index.html` (nome + consulta por tema) e `CDS` (playlists do CD da vez) para reusar em outro site com a música da banda de fundo. Temas atuais: carro do golpe, IMSI catcher, Defcon, terrorismo ligado a antena falsa — RSS do Google News por tema, dedupe, chips de filtro, atualização automática a cada 15 min, botão atualizar, carimbo da última atualização e reserva honesta na curadoria quando a rede falha.


SEO: canonical/OG/Twitter/JSON-LD/robots/sitemap. Temas RSS: carro do golpe, IMSI catcher, Defcon, terrorismo, cibersegurança, golpes SMS/banco digital. Index ~20 KB (~8,2 KB gzip), sem servidor.

Tradução: painel “Traduzir esta página — 7.000 línguas, no seu aparelho”: 37 do projeto, catálogo 386 preguiçoso (`linguas.js`), código/nome ISO 639-3 livre para ~7.000 línguas. Sem servidor e nada pré-traduzido: tradutor embutido do navegador ou chave da pessoa direto ao provedor.

1.3.0: histórico/linha do tempo, RSS Rauls/Tropa do Raul + São Paulo golpes/central móvel + SP crime eletrônico/cibernético (9 temas), comentários na internet (links públicos Reddit/YouTube, sem scraping).
