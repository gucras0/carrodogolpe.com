// 1.11.3: ticket direto pro GitHub, sem relay. Clicou em
// "Não funcionou? Clique aqui", a página navega na hora para a issue
// pré-preenchida. Nada sai sem o toque: o DIAG é montado no clique,
// saneado aqui e vai invisível no corpo da issue — nunca chave,
// e-mail, arquivo, link ou dado pessoal. O corpo leva ainda uma linha
// invisível pra pessoa, "integridade: sha256:<32 hex>", hash truncado
// do conteúdo canônico (sem segredo): na leitura, só se aceita ticket
// que confere; alterado é inválido e não prova nada. (Nome do arquivo
// mantido da 1.11.2; o relay saiu da página e deste módulo.)
export function sanitizeTicketText(text = '', cap = 12000) {
  const hashes = [];
  return String(text || '')
    .replace(/\b[a-f0-9]{64}\b/gi, m => {
      hashes.push(m.toLowerCase()); return '\u0001' + (hashes.length - 1) + '\u0002';
    })
    .replace(/\b(?:gateway|nec|azure|vertex|watson|watsonx|cloudflare|qwen|bailian|tencent|huawei|oracle|bedrock|docai|gemini|claude|chatgpt|openai|openrouter|deepseek|mistral|groq|xai|nvidia|cerebras|sambanova|github|huggingface|custom):[^\s]+/gi, '[chave removida]')
    .replace(/\b(?:sk(?:-proj)?|AIza|AQ\.|nvapi-|gsk_|hf_|xai-|cskb-|csk-|github_pat_|ghp_|gho_|ghu_|ghs_|ghr_)[\w.-]{4,}/g, '[chave removida]')
    .replace(/\bBearer\s+[\w.-]+/gi, '[chave removida]')
    .replace(/\b(?:api[_-]?key|chave|token|senha|password)\s*[:=]\s*[^\s,;]+/gi, '[chave removida]')
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.]+\b/g, '[e-mail removido]')
    .replace(/["“”']?[\wÀ-ÿ][\wÀ-ÿ .()-]*\.(?:pdf|epub|mobi|cbz|zip|txt|md|docx|srt|vtt|ass|png|jpe?g|webp|csv|tsv|tmx|tbx|xlf|xliff)["“”']?/gi, '[arquivo]')
    .replace(/https?:\/\/\S+/g, '[link removido]')
    .replace(/<[^>]+>/g, '')
    .replace(/@(?=[A-Za-z0-9-])/g, '@\u200b')
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, '[token removido]')
    .replace(/\u0001(\d+)\u0002/g, (_, i) => hashes[+i] || '')
    .slice(0, cap);
}

// Só título/corpo saneados, com teto. Nada de campo livre novo.
export function sanitizedTicket(ticket = {}) {
  const title = sanitizeTicketText(ticket.title || '[problema] carrodogolpe.com', 120).trim();
  const body = sanitizeTicketText(ticket.body || '', 12000).trim();
  if (!title || body.length < 20) throw new Error('ticket vazio demais para enviar');
  return { title, body };
}

// Integridade sem segredo: SHA-256 truncado (32 hex = 128 bits) do
// conteúdo canônico "carrodogolpe-ticket-v1\n<título>\n<corpo sem a
// linha de integridade>", título/corpo já saneados e com quebras LF.
export function canonicalTicketContent(title = '', body = '') {
  const norm = t => String(t || '').replace(/\r\n?/g, '\n').trim();
  return 'carrodogolpe-ticket-v1\n' + norm(title) + '\n' + norm(body);
}

export async function ticketIntegrityHash(title = '', body = '') {
  const data = new TextEncoder().encode(canonicalTicketContent(title, body));
  const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)]
    .map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

// Leitura: só aceita o inalterado. Confere a estrutura exata do ticket
// de um toque E o hash; qualquer alteração (título, DIAG, texto, hash
// removido/trocado) é inválida. Sem segredo, isto prova integridade
// contra alteração posterior mantendo o hash — não prova autoria:
// quem recalcular o hash de um texto forjado imita o formato, por isso
// ticket válido é evidência do DIAG, nunca identidade de quem enviou.
export async function verifyTicketIntegrity(title = '', body = '') {
  const t = String(title || '').replace(/\r\n?/g, '\n').trim();
  const b = String(body || '').replace(/\r\n?/g, '\n').trim();
  if (t !== '[problema] carrodogolpe.com — não funcionou') return false;
  const m = b.match(/\nintegridade: sha256:([a-f0-9]{32})$/);
  if (!m) return false;
  const base = b.slice(0, m.index);
  const lines = base.split('\n');
  if (lines.length !== 3) return false;
  if (lines[0] !== 'Ticket de um toque do botão "Não funcionou? Clique aqui".') return false;
  if (!/^DIAG: v=\d+\.\d+\.\d+\|site=carrodogolpe\|aparelho=(celular|tablet|computador)\|idioma=[^|]+\|online=(sim|nao)\|sw=(sim|nao)$/.test(lines[1])) return false;
  if (lines[2] !== 'Sem texto da pessoa (escrever é opcional e não foi pedido).') return false;
  return (await ticketIntegrityHash(t, base)) === m[1];
}

// URL da issue pré-preenchida, sempre a partir do ticket já saneado,
// com a linha de integridade no fim do corpo.
export async function ticketGithubUrl(ticket = {}) {
  const p = sanitizedTicket(ticket);
  const body = p.body + '\nintegridade: sha256:' +
    await ticketIntegrityHash(p.title, p.body);
  return 'https://github.com/gucras0/carrodogolpe.com/issues/new?title=' +
    encodeURIComponent(p.title) + '&body=' + encodeURIComponent(body);
}
