/* Runs every model solution (and the trace program) on Compiler Explorer. Needs the network, so it is not part of npm test. */
import fs from 'node:fs'; import { compilerExplorer } from '../js/online.js'; import { withTests, results } from '../tools/jvm.mjs'; import { normalize } from '../js/source.js';
const all = ['info1', 'info2'].flatMap((i) => { const d = JSON.parse(fs.readFileSync(`data/${i}.json`, 'utf8')); return [...d.aufgaben, ...d.klausur]; }); let bad = 0;
const one = async (t) => { const r = await compilerExplorer(t.zeilen ? { source: normalize(t.start), mainClass: 'Main' } : { source: withTests(t.loesung, t.tests), mainClass: 'JTests' });
  const x = results(r.out), ok = r.status === 'ok' && (t.zeilen ? r.out.trimEnd() === t.zeilen.map((z) => z.antwort).join('\n') : x.length === t.anzahlTests && x.every((q) => q.ok)); if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', t.id, x.length, ok ? '' : JSON.stringify([r.diagnostics, r.err, x.filter((q) => !q.ok)]).slice(0, 400)); };
const q = [...all]; await Promise.all([0, 1].map(async () => { while (q.length) await one(q.shift()); })); process.exit(bad ? 1 : 0);
