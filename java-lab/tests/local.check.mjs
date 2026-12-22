/* Runs content on the built-in browser engine (in Node) and compares it with the recorded JDK results. Usage: node tests/local.check.mjs <part> <parts> [ids] */
import fs from 'node:fs'; import { runLocal } from '../tools/local-node.mjs'; import { withTests, results } from '../tools/jvm.mjs'; import { normalize, findMain } from '../js/source.js';
const [p, n] = [+process.argv[2] || 0, +process.argv[3] || 1]; const jobs = [];
for (const i of ['info1', 'info2']) { const d = JSON.parse(fs.readFileSync(`data/${i}.json`, 'utf8'));
  for (const l of d.lernen) l.inhalt.forEach((b, k) => { const c = b.code || b.quiz; if (c) jobs.push({ id: l.id + '-' + k, src: normalize(c.quelle), exp: (c.ausgabe ?? c.antwort).trimEnd() }); });
  for (const t of [...d.aufgaben, ...d.klausur]) if (t.zeilen) jobs.push({ id: t.id, src: normalize(t.start), exp: t.zeilen.map((z) => z.antwort).join('\n') }); else jobs.push({ id: t.id, src: withTests(t.loesung, t.tests), main: 'JTests', n: t.anzahlTests }); }
const only = (process.argv[4] || '').split(',').filter(Boolean); if (only.length) jobs.splice(0, jobs.length, ...jobs.filter((j) => only.includes(j.id)));
let bad = 0;
for (const j of jobs.filter((_, k) => k % n === p)) { const r = await runLocal(j.src, j.main || findMain(j.src)); let why = '';
  if (r.status !== 'ok' || r.err) why = r.status + ' ' + r.err + JSON.stringify(r.diagnostics).slice(0, 300) + (r.message || '');
  else if (j.main) { const t = results(r.out); if (t.length !== j.n || t.some((x) => !x.ok)) why = JSON.stringify(t.filter((x) => !x.ok)) + t.length + '/' + j.n; }
  else if (r.out.trimEnd() !== j.exp) why = 'got ' + JSON.stringify(r.out) + ' expected ' + JSON.stringify(j.exp);
  if (why) bad++; console.log(why ? 'FAIL' : 'ok', j.id, r.ms + ' ms', why); }
process.exit(bad ? 1 : 0);
