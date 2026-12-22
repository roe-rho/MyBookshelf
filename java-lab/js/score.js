/* Exam points. Everything is counted in half points as integers, so no rounding errors can creep in. */
const norm = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');
export const sameAnswer = (a, b) => norm(a) === norm(b) && norm(b) !== '';
const share = (points, ok, total) => total > 0 ? Math.floor((points * 2 * ok) / total) : 0;   // half points, never rounded up
/** tests: {ok, total, changed, rules} */
export function score(task, { answers = [], tests = null }) {
  let half = 0; const parts = [];
  if (task.art === 'trace') { const n = task.zeilen.length, ok = task.zeilen.filter((z, i) => sameAnswer(answers[i], z.antwort)).length; half = share(task.punkte, ok, n); parts.push({ k: 'trace', ok, n, half }); }
  if (task.art === 'fehler') { const n = task.schnipsel.length, ok = task.schnipsel.filter((s, i) => answers[i] === s.art).length, h = share(task.punkte - task.punkteCode, ok, n); half += h; parts.push({ k: 'fehler', ok, n, half: h }); }
  if (task.art !== 'trace') { const max = task.art === 'fehler' ? task.punkteCode : task.punkte, valid = tests && tests.changed && !tests.rules, h = valid ? share(max, tests.ok, tests.total) : 0; half += h; parts.push({ k: 'code', ok: tests ? tests.ok : 0, n: tests ? tests.total : task.anzahlTests, half: h, unchanged: !!tests && !tests.changed, rules: !!tests && !!tests.rules }); }
  return { half, max: task.punkte * 2, parts };
}
export const points = (half, lang) => (half % 2 ? (half - 1) / 2 + (lang === 'de' ? ',5' : '.5') : String(half / 2));
