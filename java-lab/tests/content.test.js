import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { jvm, withTests, results } from '../tools/jvm.mjs'; import { normalize } from '../js/source.js'; import { brokenRules } from '../js/bans.js';
const data = { info1: JSON.parse(fs.readFileSync('data/info1.json', 'utf8')), info2: JSON.parse(fs.readFileSync('data/info2.json', 'utf8')) };
const jobs = {}, all = [];
for (const [info, d] of Object.entries(data)) {
  for (const l of d.lernen) { jobs[l.id + '-start'] = { src: normalize(l.start), stdin: 'Mia Muster\n23\n1.75\n' }; l.inhalt.forEach((b, i) => { const c = b.code || b.quiz; if (c) jobs[`${l.id}-${i}`] = { src: normalize(c.quelle) }; }); }
  for (const t of [...d.aufgaben, ...d.klausur]) { all.push(t); const dir = `src/${info}/${t.id.includes('-k') ? 'klausur' : 'aufgaben'}/${t.id.slice(-2)}`;
    jobs[t.id + '-start'] = { src: normalize(t.start) };
    if (t.tests) { jobs[t.id + '-sol'] = { src: withTests(t.loesung, t.tests), main: 'JTests' }; jobs[t.id + '-solmain'] = { src: normalize(t.loesung) }; jobs[t.id + '-starttest'] = { src: withTests(t.start, t.tests), main: 'JTests' }; jobs[t.id + '-wrong'] = { src: withTests(fs.readFileSync(dir + '/Falsch.java', 'utf8'), t.tests), main: 'JTests' }; }
    (t.schnipsel || []).forEach((s, i) => { jobs[`${t.id}-s${i}`] = { src: (t.klassen ? t.klassen + '\n' : '') + (s.methode ? `class Main {\n${s.code}\npublic static void main(String[] a) { vorzeichen(1); } }` : `class Main { static void t() {\n${s.code}\n}\npublic static void main(String[] a) { t(); } }`) }; }); }
}
const res = await jvm(jobs, 'content');
for (const [info, d] of Object.entries(data)) for (const l of d.lernen) test(`${l.id}: every example prints what the lesson says`, () => {
  assert.equal(res[l.id + '-start'].status, 'OK', res[l.id + '-start'].info);
  l.inhalt.forEach((b, i) => { const c = b.code || b.quiz; if (!c) return; const r = res[`${l.id}-${i}`]; assert.equal(r.status, 'OK', r.info); assert.equal(r.out.trimEnd(), (c.ausgabe ?? c.antwort).trimEnd()); });
});
for (const t of all) test(`${t.id}: ${t.titel.de}`, () => {
  assert.equal(res[t.id + '-start'].status, 'OK', 'starter must compile and run: ' + res[t.id + '-start'].info);
  if (t.zeilen) assert.deepEqual(res[t.id + '-start'].out.trimEnd().split('\n'), t.zeilen.map((z) => z.antwort));
  if (t.tests) {
    const s = results(res[t.id + '-sol'].out); assert.equal(res[t.id + '-sol'].status, 'OK', res[t.id + '-sol'].info);
    assert.deepEqual(s.filter((x) => !x.ok), []); assert.equal(s.length, t.anzahlTests); assert.ok(s.length >= 5);
    assert.ok(s.every((x) => x.name.split('§').length === 2 && x.name.split('§').every(Boolean)), 'test names in both languages');
    assert.equal(res[t.id + '-solmain'].status, 'OK', res[t.id + '-solmain'].info);
    assert.deepEqual(brokenRules(t.loesung, t.verbote), []); assert.deepEqual(brokenRules(t.start, t.verbote), []);
    for (const k of ['-starttest', '-wrong']) { assert.equal(res[t.id + k].status, 'OK', k + res[t.id + k].info); assert.ok(results(res[t.id + k].out).some((x) => !x.ok), k + ' must fail at least one test'); }
    for (const e of t.erkl) for (const z of e.zeile) assert.ok(t.loesung.split('\n')[z - 1].trim().length > 1);
  }
  (t.schnipsel || []).forEach((s, i) => assert.equal({ COMPILE: 'C', THROW: 'L', OK: 'OK' }[res[`${t.id}-s${i}`].status], s.art, s.code));
});
test('Info 1 stays free of Info 2 topics', () => { const s = data.info1; for (const t of [...s.aufgaben, ...s.klausur]) assert.doesNotMatch(t.start + (t.loesung || ''), /\b(extends|implements|interface|abstract|throw|catch|ArrayList|HashMap)\b/, t.id); });
