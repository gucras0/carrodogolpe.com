#!/usr/bin/env node
// Verifica a integridade de um ticket do botão "Não funcionou? Clique
// aqui" (1.11.3): só se aceita o inalterado. Uso:
//   node tools/verificar-ticket.mjs --title "<título da issue>" corpo.md
//   node tools/verificar-ticket.mjs --title "<título da issue>" - < corpo.md
// Sai 0 se confere; 1 se alterado/inválido (não prova nada); 2 se uso errado.
import { readFileSync } from 'node:fs';
import { verifyTicketIntegrity } from '../ticket-relay.js';

const args = process.argv.slice(2);
let title = '';
const rest = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--title') title = args[++i] || '';
  else rest.push(args[i]);
}
if (!title || rest.length !== 1) {
  console.error('uso: node tools/verificar-ticket.mjs --title "<título da issue>" <corpo.md|->');
  process.exit(2);
}
const body = rest[0] === '-' ? readFileSync(0, 'utf8') : readFileSync(rest[0], 'utf8');
const ok = await verifyTicketIntegrity(title, body);
console.log(ok
  ? 'ticket íntegro: confere com o hash, pode aceitar'
  : 'ticket inválido/alterado: não confere, não prova nada');
process.exit(ok ? 0 : 1);
