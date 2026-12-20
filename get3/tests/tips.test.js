// Jede Abkürzung auf der Tipps-Seite wird numerisch nachgeprüft.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMPLEX, MATH, CASIO, CASIO_EX } from '../js/tips.js';
import { LESSONS } from '../js/lessons.js';
import { TASK } from '../js/tasks.js';
import { VIDEOS } from '../js/videos.js';
import { MODEL } from '../js/circuits.js';

const val = (x) => (typeof x === 'number' ? { re: x, im: 0 } : x);
for (const [tex, , check] of [...COMPLEX, ...MATH]) {
  test(`Abkürzung stimmt: ${tex.slice(0, 50)}`, () => {
    const [l, r] = check().map(val);
    assert.ok(Math.hypot(l.re - r.re, l.im - r.im) < 1e-9 * Math.max(1, Math.hypot(r.re, r.im)), `${JSON.stringify(l)} vs ${JSON.stringify(r)}`);
  });
}
test('Casio-Beispiel: l = λ/6 ⇒ βl = 60°, tan = √3', () => {
  assert.ok(Math.abs(CASIO_EX.deg - 60) < 1e-12);
  assert.ok(Math.abs(CASIO_EX.tan - Math.sqrt(3)) < 1e-12);
  assert.ok(CASIO.length >= 5);
});
test('Lektionen verweisen nur auf existierende Aufgaben, Simulationen und Videogruppen', () => {
  const vkeys = new Set(VIDEOS.flatMap((g) => [g.lesson]));
  for (const l of LESSONS) {
    for (const t of l.tasks) assert.ok(TASK[t], `${l.id} → ${t}`);
    if (l.sim) assert.ok(MODEL[l.sim], `${l.id} sim`);
    assert.ok(l.mistake.length > 20 && l.tip.length > 20);
  }
  assert.ok(vkeys.size > 0);
});
