/* Progress in localStorage. Anything that does not have the expected shape is dropped on load. */
const KEY = 'java-lab-v1', obj = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const map = (x, f) => Object.fromEntries(Object.entries(obj(x)).filter(([k, v]) => /^info[12]-[a-z0-9-]+$/.test(k) && f(v)));
const str = (max) => (v) => typeof v === 'string' && v.length <= max, num = Number.isFinite;
export const TABS = ['info1-lernen', 'info2-lernen', 'info1-aufgaben', 'info2-aufgaben', 'info1-klausur', 'info2-klausur'];
/** Version 2 replaced these tasks. Saved code of the old ones would not fit the new texts. */
const REPLACED = { 'info1-a03': 'Kuechenwaage', 'info1-a05': 'Tortenwaage', 'info1-k04': 'Etikett' };
function dropReplaced(s) { for (const [id, cls] of Object.entries(REPLACED)) if (s.v < 2 || (s.code[id] || '').includes(cls)) for (const k of ['code', 'stdin', 'done', 'hints', 'exam', 'checked', 'answers']) delete s[k][id]; s.v = 2; return s; }
export function clean(raw) {
  const r = obj(raw);
  return dropReplaced({
    v: r.v === 2 ? 2 : 1, lang: r.lang === 'en' ? 'en' : 'de', engine: ['auto', 'online', 'local'].includes(r.engine) ? r.engine : 'auto', split: num(r.split) && r.split >= 25 && r.split <= 75 ? r.split : 50, bottom: num(r.bottom) && r.bottom >= 15 && r.bottom <= 80 ? r.bottom : 38,
    sel: Object.fromEntries(Object.entries(obj(r.sel)).filter(([k, v]) => TABS.includes(k) && typeof v === 'string')),
    code: map(r.code, str(200000)), stdin: map(r.stdin, str(20000)), done: map(r.done, (v) => v === true),
    answers: map(r.answers, (v) => Array.isArray(v) && v.length <= 40 && v.every((x) => x === null || typeof x === 'string' && x.length < 500)),
    checked: map(r.checked, (v) => v === true), hints: map(r.hints, (v) => [0, 1, 2, 3].includes(v)),
    exam: map(r.exam, (v) => num(obj(v).start) && (v.end === null || num(v.end)) && (v.half === undefined || Number.isInteger(v.half)))
  });
}
export function load() { let raw = null; try { raw = JSON.parse(localStorage.getItem(KEY)); } catch { /* damaged or blocked: start fresh */ } return clean(raw); }
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
