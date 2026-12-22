import { mask } from './source.js';
/** Source of the named methods only (header and body), comments and strings blanked. */
export function methodText(src, names) {
  const m = mask(src); let out = '';
  for (const n of names) for (const x of m.matchAll(new RegExp(`[\\w\\]>]\\s+${n}\\s*\\([^)]*\\)[^{};]*\\{`, 'g'))) {
    let i = x.index + x[0].length, d = 1; while (i < m.length && d) { if (m[i] === '{') d++; if (m[i] === '}') d--; i++; }
    out += m.slice(x.index, i) + '\n';
  }
  return out;
}
export const brokenRules = (src, bans = []) => bans.filter((b) => new RegExp(b.muster).test(b.in ? methodText(src, b.in) : mask(src)));
