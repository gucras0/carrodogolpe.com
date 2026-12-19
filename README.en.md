# carrodogolpe.com

News aggregator about Brazil's **"carro do golpe"** (scam car): a vehicle fitted with a rogue cell base station (fake ERB) that blasts fraudulent SMS messages impersonating banks.

Site: https://gucras0.github.io/carrodogolpe.com/

**Current version: 1.11.20 stable** — CIA/Haldol report with a 26-term master table, Haldol variations, complete term-group circuit, CIA 2013 Senate response, documented torture/ill-treatment categories, and provisional green/yellow/red conclusion, emergency-versus-state-alteration focus, page-25 steps/immobilization, separate BOP use-of-force, antipsychotic/neuroleptic variants, and Fernando donation/Haldol transparency question with no accusation, accessible green/yellow/orange/red text classification, 2016 50+ documents, Guidelines, 2005 Assessment, 1955 electroshock kept separate, and succinylcholine with no EIT proof. — audit fix only (frozen site): counter off/DNT/GPC makes no call, SW never deletes sibling sites' caches or caches errors, `updateViaCache:'none'`, new version waits for reopen; footer tip to always use the same browser/shortcut. — if anything happens, submit the ticket via “Não funcionou? Clique aqui”. (final 1.11.0 rollback + visit counter + direct-to-GitHub ticket).

## What's inside

- Verified curated news (Agência SP/SSP-SP, Anatel, TecMundo, Viva, Tecnoblog) with source, date and link — no invented stories.
- Search plus filter by source and year.
- Live Google News RSS lookup in the browser, with an honest failure notice (CORS/network) and search links as fallback.
- Plain-language explainer: how it works, how to protect yourself (turn off 2G), what to do if you got the SMS.
- “Não funcionou? Clique aqui” (“It didn't work? Click here”) one-touch button: one tap goes straight to GitHub with the issue pre-filled — no relay, no fallback panel, no preview/copy/status. Nothing leaves before the tap; only on tap does a simple sanitized diagnostic go in the issue body, with no personal data.
- Optional background music by Rubik's Cube Human Rights, off by default; loads only if you switch it on.

## Principles

- Free software, GNU AGPL-3.0. No server, no account, no tracking: one static page on GitHub Pages, Android-first.
- Educational and defensive only. It does not teach how to build a rogue base station — that is a crime.
- The name is carrodogolpe.com; this project registered no domain and ships no CNAME. The real address is the GitHub Pages URL above.

## Run locally

Open `index.html`, or `python3 -m http.server` in this folder.

## Tests

`node tests/ci-local.mjs` and `node tests/ticket-relay.test.mjs`

## Credits

Gustavo (guca0) · Rubik's Cube Human Rights. Thanks to the AIs that helped review: Muse (Meta), Gemini (Google), Claude (Anthropic), ChatGPT (OpenAI), Qwen (Alibaba).

Português: [README.md](README.md) · Development diary (pt): [docs/diario.md](docs/diario.md)

## Reusable template

The aggregator is a template: swap `TOPICS` in `index.html` (name + query per topic) and `CDS` (current album playlists) to reuse it on another site with the band's music in the background. Current topics: scam car, IMSI catcher, Defcon, terrorism linked to rogue base stations — Google News RSS per topic, dedupe, filter chips, auto-refresh every 15 min, refresh button, last-updated stamp, honest curated fallback when the network fails.


SEO: canonical/OG/Twitter/JSON-LD/robots/sitemap. Temas RSS: carro do golpe, IMSI catcher, Defcon, terrorismo, cibersegurança, golpes SMS/banco digital. Index ~20 KB (~8,2 KB gzip), sem servidor.

Translation: “Translate this page — 7,000 languages, on your device” panel: 37 project languages, lazy 386 catalog (`linguas.js`), free ISO 639-3 name/code for ~7,000 languages. No server, nothing pre-translated: browser built-in translator or the person's own key direct to provider.

1.3.0: timeline/history, RSS topics Rauls, São Paulo scams/mobile centre, SP electronic/cyber crime (9 topics), internet comments section (public search links only, no scraping).
