/**
 * Constante injetada pelo `vite.config.ts`: hash curto de `public/sw.js`.
 * Usada na URL de registro (`sw.js?v=<hash>`) para furar o cache de 4 h que o
 * Cloudflare Pages impõe a `.js` sem hash no nome.
 */
declare const __SW_VERSION__: string
