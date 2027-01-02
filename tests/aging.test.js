// Run with: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../aging.js');
const NOW = Date.UTC(2027, 0, 2, 12);
const ago = (d) => NOW - d * A.DAY;

test('dust starts after more than 3 days', () => {
  assert.equal(A.dustLevel(ago(0), NOW), 0);
  assert.equal(A.dustLevel(ago(3), NOW), 0);
  assert.equal(A.dustLevel(ago(3) - 1, NOW), 1);
  assert.equal(A.dustLevel(ago(7) + 1, NOW), 1);
  assert.equal(A.dustLevel(ago(7), NOW), 2);
  assert.equal(A.dustLevel(ago(14), NOW), 3);
  assert.equal(A.dustLevel(ago(5000), NOW), 3);
  assert.equal(A.dustLevel(ago(-2), NOW), 0, 'a clock that is ahead gives no dust');
});

test('vines only grow after more than 3 days away', () => {
  assert.equal(A.grownDays({ grown: 0, since: ago(3) }, NOW), 0);
  assert.equal(A.grownDays({ grown: 0, since: ago(4) }, NOW), 4);
  assert.equal(A.grownDays({ grown: 5, since: ago(1) }, NOW), 5);
  assert.equal(A.grownDays({ grown: 5, since: ago(10) }, NOW), 15);
  assert.equal(A.grownDays({ grown: 5, since: ago(400) }, NOW), A.MAX_GROWN);
  assert.equal(A.grownDays({ grown: 2, since: ago(-9) }, NOW), 2);
});

test('a visit keeps the growth and does not count the same days twice', () => {
  const back = A.visit({ grown: 0, since: ago(10) }, NOW);
  assert.deepEqual(back, { grown: 10, since: NOW });
  assert.equal(A.visit(back, NOW + 60000), back, 'nothing new to save');
  assert.equal(A.grownDays(back, NOW + A.DAY), 10);
});

test('someone who visits daily never gets long vines', () => {
  let ivy = { grown: 0, since: NOW };
  for (let d = 1; d <= 60; d++) ivy = A.visit(ivy, NOW + d * A.DAY);
  assert.deepEqual(ivy, { grown: 0, since: NOW + 60 * A.DAY });
});

test('bad stored vine data falls back', () => {
  const fb = { grown: 0, since: 7 };
  for (const bad of [undefined, null, 5, {}, { grown: -1, since: 1 }, { grown: 99, since: 1 }, { grown: '3', since: 1 }, { grown: NaN, since: 1 }, { grown: 1, since: null }])
    assert.deepEqual(A.readIvy(bad, 7), fb);
  assert.deepEqual(A.readIvy({ grown: 3, since: 9, x: 1 }, 7), { grown: 3, since: 9 });
});

const side = (touched, grown, since) => ({ items: [{ id: 'a', type: 'book', touched }, { id: 'v', type: 'decor' }], ivy: { grown, since } });
test('merging devices: latest touch and latest vine state win', () => {
  const phone = side(50, 0, 50), laptop = side(20, 9, 40);
  assert.equal(A.mergeAging(phone, laptop), true);
  assert.equal(laptop.items[0].touched, 50);
  assert.deepEqual(laptop.ivy, { grown: 0, since: 50 });
  const p2 = side(10, 9, 10), l2 = side(20, 0, 40);
  assert.equal(A.mergeAging(p2, l2), false);
  assert.equal(p2.items[0].touched, 20);
  assert.deepEqual(p2.ivy, { grown: 0, since: 40 });
  assert.equal(A.mergeAging(side(5, 0, 5), side(5, 0, 5)), false);
});
