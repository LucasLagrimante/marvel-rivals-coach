/**
 * Versão do service worker usada na URL de registro (`sw.js?v=<hash>`).
 *
 * O Cloudflare Pages entrega `.js` sem hash no nome com `Cache-Control:
 * max-age=14400` (Browser Cache TTL da zona) e descarta o `no-cache` do
 * `_headers` — medido em produção em 09/12/2026: `/assets/*` (nome com hash)
 * mantém o valor declarado, `/sw.js` sai com 14400. Com o hash do conteúdo na
 * query, um service worker alterado sempre chega por uma URL nova e o cache de
 * quatro horas deixa de segurar a atualização.
 */
import { createHash } from 'node:crypto'

export function swVersion(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 8)
}
