// Gate do cron (Qwen ordem 1): edição inválida falha e NÃO substitui
// feeds.json; edição válida passa. Sem rede.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path'; import { tmpdir } from 'node:os';
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const before = sha('feeds.json');
const dir = mkdtempSync(join(tmpdir(),'feed-gate-'));
const good = JSON.parse(readFileSync('fixtures/feeds.sample.json','utf8'));
const run = obj => { const f=join(dir,'c.json'); writeFileSync(f,JSON.stringify(obj));
  try { execFileSync(process.execPath,['tools/feed-contract.mjs',f],{stdio:'pipe'}); return 0; }
  catch(e){ return e.status; } };
assert.equal(run(good), 0, 'edição real válida passa');
const html = structuredClone(good); html.items[0].title = '<b>HTML</b>';
assert.notEqual(run(html), 0, 'HTML no título reprova');
const empty = structuredClone(good); empty.items = [];
assert.notEqual(run(empty), 0, 'edição vazia reprova');
const over = structuredClone(good); over.items = Array.from({length:61},(_,i)=>({...good.items[0],id:'x'+i,url:'https://exemplo.com/'+i}));
assert.notEqual(run(over), 0, 'acima do teto reprova');
// build-feed gate(): candidato inválido não toca feeds.json
const { gate } = await import('../tools/build-feed.mjs');
assert.equal(gate(html), false, 'gate recusa inválido');
assert.equal(sha('feeds.json'), before, 'feeds.json intacto após recusa');
console.log('feed-gate: ok (válido passa, inválido/vazio/teto reprovam, feeds.json intacto)');
