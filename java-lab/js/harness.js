import { normalize } from './source.js';
/** Student code first, so every line number the compiler reports for it stays correct. */
export const combine = (src, harness, tests) => normalize(src) + '\n' + harness + tests;
export const results = (out) => [...out.matchAll(/\u0001T\u0001([01])\u0001([^\u0001]*)\u0001([^\u0001]*)\u0001([^\u0001]*)\u0001/g)].map((m) => ({ ok: m[1] === '1', name: m[2], exp: m[3], act: m[4] }));
/** What the student printed themselves, without the test protocol lines. */
export const plain = (out) => out.replace(/\u0001T\u0001[01]\u0001[^\u0001]*\u0001[^\u0001]*\u0001[^\u0001]*\u0001\r?\n?/g, '');
