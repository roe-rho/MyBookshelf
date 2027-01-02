const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../piles.js');
const book = (id, more) => Object.assign({ id, type: 'book', shelf: 1, x: 10, flat: true }, more);
const ids = (items, it) => P.pileOf(items, it).map((b) => b.id).join('');
const three = () => { const l = [book('a'), book('b', { shelf: 3, x: 50 }), book('c', { shelf: 4, flat: undefined })]; P.stack(l, [l[1]], l[0]); P.stack(l, [l[2]], l[1]); return l; };

test('stacking goes on top and takes over the place of the pile', () => {
  const l = three();
  assert.equal(ids(l, l[2]), 'abc');
  l.forEach((b) => { assert.equal(b.shelf, 1); assert.equal(b.x, 10); assert.equal(b.flat, true); });
});
test('taking out the bottom, middle or top book keeps the rest together', () => {
  for (const [i, rest] of [[0, 'bc'], [1, 'ac'], [2, 'ab']]) {
    const l = three(); P.detach(l, l[i]);
    assert.equal(l[i].on, undefined); assert.equal(l[i].lvl, undefined);
    assert.equal(ids(l, l.find((b) => b.id === rest[0])), rest);
  }
  const one = [book('a')]; P.detach(one, one[0]); assert.deepEqual(one, [book('a')]);
});
test('reordering inside a pile, also to the bottom', () => {
  const l = three(); P.stack(l, [l[2]], l[0], 0);
  assert.equal(ids(l, l[0]), 'cab');
  const m = three(); P.stack(m, [m[0]], m[1]);
  assert.equal(ids(m, m[0]), 'bca');
});
test('a whole pile can go on another book', () => {
  const l = three().concat(book('d', { shelf: 5, x: 70 }));
  P.stack(l, P.pileOf(l, l[0]), l[3]);
  assert.equal(ids(l, l[0]), 'dabc'); assert.equal(l[2].shelf, 5);
});
test('broken data is repaired', () => {
  const l = P.normalize([book('a'), book('b', { on: 'gone', lvl: 1 }), book('c', { on: 'c', lvl: 1 }), book('d', { on: 'a', lvl: 7, shelf: 4 }),
    book('e', { on: 'a', lvl: 2, flat: undefined }), book('f', { on: 'd', lvl: 1 }), { id: 'v', type: 'decor', shelf: 0, x: 1 }, book('g', { on: 'v', lvl: 1 })]);
  assert.equal(ids(l, l[0]), 'ad'); assert.equal(l[3].lvl, 1); assert.equal(l[3].shelf, 1);
  for (const i of [1, 2, 4, 5, 7]) assert.equal(l[i].on, undefined);
  assert.deepEqual(P.normalize([]), []);
});
