// Teste do ticket direto (1.11.3): clicou, foi pro GitHub com a issue
// pré-preenchida e saneada. Sem relay, sem rede: só saneamento + URL.
// Rodar: node tests/ticket-relay.test.mjs
import assert from 'node:assert/strict';
import * as mod from '../ticket-relay.js';
import { sanitizeTicketText, sanitizedTicket, ticketGithubUrl, verifyTicketIntegrity, canonicalTicketContent } from '../ticket-relay.js';

// Sem relay neste módulo: nada de envio, endpoint ou Worker.
assert.equal(mod.sendTicketRelay, undefined, 'sem sendTicketRelay');
assert.equal(mod.TICKET_RELAY_URL, undefined, 'sem endpoint de relay');

// Saneamento: chave, e-mail e nome de arquivo nunca saem no ticket.
const clean = sanitizeTicketText('key sk-proj-abc123def456 email a@b.com livro.pdf');
assert(!clean.includes('sk-proj-abc123def456'), 'chave removida');
assert(!clean.includes('a@b.com'), 'e-mail removido');
assert(!clean.includes('livro.pdf'), 'arquivo removido');

// Ticket saneado: só título/corpo, com teto; curto demais é recusado.
const diag = 'DIAG: v=1.11.3|site=carrodogolpe|aparelho=celular|idioma=pt-BR|online=sim|sw=sim';
const p = sanitizedTicket({ title: '[problema] Teste', body: diag + '\n' + 'x'.repeat(25) });
assert.deepEqual(Object.keys(p).sort(), ['body', 'title']);
assert.throws(() => sanitizedTicket({ title: 'x', body: 'curto' }), /vazio demais/);

// Href direto saneado: mesmo com sujeira no título/corpo, a URL da
// issue só leva title/body saneados — e o DIAG vai no corpo.
const url = new URL(await ticketGithubUrl({
  title: '[problema] sk-proj-abc123def456 a@b.com',
  body: diag + '\nver https://example.com/x e livro.pdf e @alguem'
}));
assert.equal(url.origin + url.pathname,
  'https://github.com/gucras0/carrodogolpe.com/issues/new');
assert.deepEqual([...url.searchParams.keys()].sort(), ['body', 'title']);
const decoded = url.searchParams.get('title') + '\n' + url.searchParams.get('body');
assert(decoded.includes(diag), 'DIAG preservado no corpo');
for (const bad of ['sk-proj-abc123def456', 'a@b.com', 'example.com', 'livro.pdf'])
  assert(!decoded.includes(bad), 'href saneado sem ' + bad);

// Integridade: corpo leva hash SHA-256 truncado do conteúdo canônico;
// na leitura só o inalterado confere — alterado é inválido.
import { createHash } from 'node:crypto';
const title = '[problema] carrodogolpe.com — não funcionou';
const bodyBase = 'Ticket de um toque do botão "Não funcionou? Clique aqui".\n' +
  diag + '\nSem texto da pessoa (escrever é opcional e não foi pedido).';
const u2 = new URL(await ticketGithubUrl({ title, body: bodyBase }));
const bodyFinal = u2.searchParams.get('body');
const esperado = createHash('sha256')
  .update(canonicalTicketContent(title, bodyBase)).digest('hex').slice(0, 32);
assert(bodyFinal.endsWith('\nintegridade: sha256:' + esperado), 'hash truncado no corpo');
assert.equal(await verifyTicketIntegrity(title, bodyFinal), true, 'inalterado confere');
assert.equal(await verifyTicketIntegrity(title,
  bodyFinal.replace('aparelho=celular', 'aparelho=computador')), false, 'DIAG alterado não confere');
assert.equal(await verifyTicketIntegrity('[problema] outro', bodyFinal), false, 'título alterado não confere');
assert.equal(await verifyTicketIntegrity(title, bodyBase), false, 'sem hash não confere');
assert.equal(await verifyTicketIntegrity(title,
  bodyFinal.replace(/sha256:[a-f0-9]{32}/, 'sha256:' + '0'.repeat(32))), false, 'hash trocado não confere');
assert.equal(await verifyTicketIntegrity(title,
  bodyFinal + '\ntexto a mais'), false, 'texto a mais não confere');

console.log('carrodogolpe ticket direto ok');
