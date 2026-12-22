/* Small lexical helpers for Java source. No parsing: the compiler does that. */
export function mask(src) {                       // comments, strings and chars → spaces (same length)
  return src.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"""[\s\S]*?(?:"""|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?/g, (m) => m.replace(/[^\n]/g, ' '));
}
function depths(m) { const d = new Int32Array(m.length); let k = 0; for (let i = 0; i < m.length; i++) { if (m[i] === '}') k--; d[i] = k; if (m[i] === '{') k++; } return d; }

/** Top-level `public` is dropped (all classes share one file) without moving any line or column. */
export function normalize(src) {
  src = src.replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ');
  const m = mask(src), d = depths(m); let out = src;
  for (const x of m.matchAll(/\bpublic\b(?=\s+(?:(?:abstract|final|sealed|strictfp)\s+)*(?:class|interface|enum|record|@interface)\b)/g)) if (d[x.index] === 0) out = out.slice(0, x.index) + '      ' + out.slice(x.index + 6);
  const p = /^\s*package\s+[\w.]+\s*;/.exec(m);
  if (p) out = p[0].replace(/[^\n]/g, ' ') + out.slice(p[0].length);
  return out;
}
/** Name of the class whose main(String[]) should run. "Main" wins, otherwise the first one. */
export function findMain(src) {
  const m = mask(src), d = depths(m), found = [];
  const types = [...m.matchAll(/\b(?:class|interface|enum|record)\s+([\p{L}_$][\p{L}\p{N}_$]*)/gu)].filter((t) => d[t.index] === 0);
  for (const x of m.matchAll(/\bstatic\b[^;{}()]*\bvoid\s+main\s*\(\s*(?:final\s+)?String\b/g)) {
    if (d[x.index] !== 1) continue;
    const t = types.filter((t) => t.index < x.index).pop(); if (t) found.push(t[1]);
  }
  return found.includes('Main') ? 'Main' : found[0] || null;
}
export const lineCount = (s) => s.split('\n').length;
