/* Runs new content on the JDK and stores what only a real run can tell: trace output and the number of tests. */
import fs from 'node:fs'; import path from 'node:path'; import { jvm, withTests, results } from './jvm.mjs'; import { normalize } from '../js/source.js';
const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n'); const jobs = {}, dirs = {};
for (const i of ['info1', 'info2']) for (const t of ['aufgaben', 'klausur']) { const b = `src/${i}/${t}`; if (!fs.existsSync(b)) continue;
  for (const n of fs.readdirSync(b)) { const d = `${b}/${n}`, k = `${i}-${t}-${n}`; dirs[k] = d;
    jobs[k] = fs.existsSync(d + '/Programm.java') ? { src: normalize(read(d + '/Programm.java')) } : { src: withTests(read(d + '/Loesung.java'), read(d + '/Tests.java')), main: 'JTests' }; } }
const r = await jvm(jobs, 'record');
for (const [k, x] of Object.entries(r)) { const d = dirs[k];
  if (x.status !== 'OK') { console.log(k, x.status, x.info); continue; }
  if (jobs[k].main) { const t = results(x.out), bad = t.filter((y) => !y.ok); fs.writeFileSync(path.join(d, 'Anzahl.txt'), t.length + '\n'); console.log(k, t.length, 'tests', bad.length ? JSON.stringify(bad) : 'all pass'); }
  else { fs.writeFileSync(path.join(d, 'Ausgabe.txt'), x.out); console.log(k, 'output:\n' + x.out); } }
