// Teste do relay de ticket (1.11.2), adaptado da parte 51 da revisão
// externa: payload fechado, saneamento e 503 honesto. Sem rede real:
// fetchImpl falso em todos os casos. Rodar: node tests/ticket-relay.test.mjs
import assert from 'node:assert/strict';
import { sanitizeRelayText, ticketRelayPayload, sendTicketRelay } from '../ticket-relay.js';

// Saneamento: chave, e-mail e nome de arquivo nunca saem no ticket.
const clean = sanitizeRelayText('key sk-proj-abc123def456 email a@b.com livro.pdf');
assert(!clean.includes('sk-proj-abc123def456'), 'chave removida');
assert(!clean.includes('a@b.com'), 'e-mail removido');
assert(!clean.includes('livro.pdf'), 'arquivo removido');

// Payload fechado: só site/title/body, site padrão carrodogolpe.
const p = ticketRelayPayload({
  title: '[problema] Teste',
  body: 'DIAG: v=1.11.2|site=carrodogolpe|aparelho=celular\n' + 'x'.repeat(25)
});
assert.deepEqual(Object.keys(p).sort(), ['body', 'site', 'title']);
assert.equal(p.site, 'carrodogolpe');
assert.throws(() => ticketRelayPayload({ title: 'x', body: 'curto' }), /vazio demais/);
assert.throws(() => ticketRelayPayload(p, 'site-inventado'), /desconhecido/);

// 503 relay_not_configured (Worker ainda sem segredo): erro honesto,
// nunca sucesso fingido.
await assert.rejects(() => sendTicketRelay(p, {
  fetchImpl: async () => new Response(
    JSON.stringify({ ok: false, error: { code: 'relay_not_configured', message: 'off' } }),
    { status: 503 })
}), e => e.code === 'relay_not_configured' && e.status === 503);

// Sucesso: só aceita URL de issue do dono esperado; confere o POST.
let sent = null;
const r = await sendTicketRelay(p, {
  fetchImpl: async (url, opts) => {
    sent = { url, opts };
    return new Response(JSON.stringify({
      ok: true, number: 7,
      url: 'https://github.com/gucras0/carrodogolpe.com/issues/7'
    }), { status: 200 });
  }
});
assert.equal(r.number, 7);
assert.match(sent.url, /\/v1\/ticket$/);
assert.deepEqual(Object.keys(JSON.parse(sent.opts.body)).sort(), ['body', 'site', 'title']);
await assert.rejects(() => sendTicketRelay(p, {
  fetchImpl: async () => new Response(
    JSON.stringify({ ok: true, number: 1, url: 'https://example.com/issues/1' }),
    { status: 200 })
}), /sem link de issue válido/);

console.log('carrodogolpe ticket-relay ok');
