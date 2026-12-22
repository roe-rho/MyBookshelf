import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import v1 from '../js/viz-info1.js'; import v2, { javaHash } from '../js/viz-info2.js';
for (const [info, defs] of [['info1', v1], ['info2', v2]]) {
  const used = JSON.parse(fs.readFileSync(`data/${info}.json`, 'utf8')).lernen.flatMap((l) => l.inhalt.filter((b) => b.viz).map((b) => b.viz));
  test(`${info}: lessons and visualizers match`, () => assert.deepEqual([...used].sort(), Object.keys(defs).sort()));
  for (const [id, d] of Object.entries(defs)) test(`${info}/${id} draws every step in both languages`, () => {
    const combos = (d.inputs || []).reduce((a, i) => a.flatMap((c) => (i.options ? i.options.map((o) => o[0]) : [i.def]).map((v) => ({ ...c, [i.k]: v }))), [{}]);
    for (const raw of combos) for (const lang of [0, 1]) {
      const v = Object.fromEntries((d.inputs || []).map((i) => [i.k, i.parse ? i.parse(raw[i.k]) : raw[i.k]]));
      const steps = d.build(v, (...x) => x[lang]); assert.ok(steps.length);
      const lines = d.code ? (typeof d.code === 'function' ? d.code(raw) : d.code).split('\n').length : 0;
      for (const s of steps) { assert.ok(s.n && !/undefined|NaN|\[object/.test(s.n + s.s), s.n); assert.match(s.s, /^<svg/); for (const l of s.l || []) assert.ok(l >= 1 && l <= lines, `${id} line ${l}/${lines}`); }
    }
  });
}
const end = (d, v) => d.build(v, (de) => de).at(-1).n, all = (d, v) => d.build(v, (de) => de).map((s) => s.n).join('\n');
test('edge cases', () => {
  assert.match(end(v1.quersumme, { n: 0 }), /<b>0<\/b>/); assert.match(end(v1.quersumme, { n: 999999999 }), /<b>81<\/b>/);
  for (const [n, to, r] of [[200, 'byte', -56], [128, 'byte', -128], [-1, 'byte', -1], [2147483647, 'short', -1], [-2147483648, 'byte', 0], [32768, 'short', -32768], [127, 'byte', 127]]) assert.match(end(v1.castbits, { n, to }), new RegExp(`<b>${r}</b>|= <b>${r}</b>`));
  assert.match(end(v1.binsuche, { x: 42 }), /gefunden/); assert.match(end(v1.binsuche, { x: 28 }), /gefunden/); assert.match(end(v1.binsuche, { x: 27 }), /-1/); assert.match(end(v1.binsuche, { x: -999 }), /-1/); assert.match(end(v1.binsuche, { x: 999 }), /-1/);
  assert.match(end(v1.bubble, { a: [5] }), /0 Vergleiche/); assert.match(end(v1.bubble, { a: [5, 4, 3, 2, 1] }), /10 Vergleiche, 10/);
  assert.match(end(v1.rekursion, { f: 'fak', n: 0 }), /<b>1<\/b>/); assert.match(end(v1.rekursion, { f: 'sum', n: 5 }), /summe\(5\) = <b>15<\/b> nach 5 Aufrufen/); assert.match(end(v1.rekursion, { f: 'sum', n: 0 }), /<b>0<\/b>/);
  assert.match(end(v1.arrayshift, { a: [0, 0] }), /0 gute/);
  for (const [i, s] of [[0, ''], [0, 'a'], [0, '-1'], [0, '1e3'], [0, '1000000000']]) assert.equal(v1.quersumme.inputs[i].parse(s), null);
  assert.equal(javaHash('Vanda'), 82421440); assert.equal(javaHash('polygenelubricants'), -2147483648);
  assert.match(all(v2.hash, { a: v2.hash.inputs[0].parse(v2.hash.inputs[0].def) }), /Kollision/);
  assert.match(end(v2.baum, { a: [1, 2, 3], x: 9 }), /nicht im Baum. 3 Vergleiche bei 3 Werten/);
  assert.match(end(v2.dispatch, { d: 'Orchidee', o: 'Vanda', c: 'bluete()' }), /blau/); assert.match(end(v2.dispatch, { d: 'Orchidee', o: 'Vanda', c: 'name' }), /<b>Orchidee/); assert.match(end(v2.dispatch, { d: 'Orchidee', o: 'Vanda', c: 'duftet()' }), /Compilerfehler/); assert.match(end(v2.dispatch, { d: 'Vanda', o: 'Vanda', c: 'familie()' }), /Orchidaceae/);
});
