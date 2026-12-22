import test from 'node:test'; import assert from 'node:assert/strict'; import { clean } from '../js/store.js';
test('damaged storage never breaks the app', () => { const d = clean(null); for (const x of [undefined, 1, 'x', [], { code: 5, exam: { 'info1-k01': null, 'info1-k02': { start: 'x' } }, sel: [], split: 1e9, lang: 'fr' }]) assert.deepEqual(clean(x), d); });
test('valid data survives', () => { const s = { ...clean(null), lang: 'en', code: { 'info1-a01': 'class A{}' }, answers: { 'info1-k01': ['1', null] }, exam: { 'info1-k01': { start: 1, end: null } }, done: { 'info2-l01': true } }; assert.deepEqual(clean(JSON.parse(JSON.stringify(s))), s); });
test('progress of replaced exercises is dropped once, everything else stays', () => {
  const old = { v: 1, code: { 'info1-a03': 'class Kuechenwaage {}', 'info1-a04': 'class Gewaechshaus {}', 'info1-k04': 'class Etikett {}' }, done: { 'info1-a03': true, 'info1-a04': true, 'info1-k04': true }, exam: { 'info1-k04': { start: 1, end: 2 }, 'info1-k05': { start: 1, end: null } } };
  const s = clean(old); assert.deepEqual(Object.keys(s.code), ['info1-a04']); assert.deepEqual(Object.keys(s.done), ['info1-a04']); assert.deepEqual(Object.keys(s.exam), ['info1-k05']); assert.equal(s.v, 2);
  const now = { ...s, code: { 'info1-a03': 'class Punkterichter {}', 'info1-k04': 'class Versand {}' } }; assert.deepEqual(clean(now), now);
});
