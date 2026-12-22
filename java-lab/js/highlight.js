export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KW = new Set('abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public record return sealed static strictfp super switch synchronized this throw throws transient try var volatile while yield permits true false null'.split(' '));
const TY = new Set('boolean byte char double float int long short void'.split(' '));
const RE = /(\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*)|("""[\s\S]*?(?:"""|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(@[\p{L}_]\w*)|(\b(?:0[xXbB][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)[lLfFdD]?\b)|([\p{L}_$][\p{L}\p{N}_$]*)|([\s\S])/gu;
/** Java → HTML with token classes. Text length never changes, so it can sit exactly under the textarea. */
export function highlight(src) {
  let out = '';
  for (const m of src.matchAll(RE)) {
    const s = esc(m[0]);
    if (m[1]) out += `<i class="tc">${s}</i>`; else if (m[2]) out += `<i class="ts">${s}</i>`; else if (m[3]) out += `<i class="ta">${s}</i>`;
    else if (m[4]) out += `<i class="tn">${s}</i>`;
    else if (m[5]) out += KW.has(m[5]) ? `<i class="tk">${s}</i>` : TY.has(m[5]) ? `<i class="ty">${s}</i>` : /^\p{Lu}/u.test(m[5]) ? `<i class="tt">${s}</i>` : s;
    else out += s;
  }
  return out;
}
