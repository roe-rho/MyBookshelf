import test from 'node:test'; import assert from 'node:assert/strict'; import { between, ease, keyed, at } from '../js/motion.js';
test('between: exact at both ends, linear in the middle', () => { const f = between('translate(0 10)', 'translate(20 -10)'); assert.equal(f(0), 'translate(0 10)'); assert.equal(f(0.5), 'translate(10 0)'); assert.equal(f(1), 'translate(20 -10)'); });
test('between: different shapes cannot be mixed', () => { assert.equal(between('M0 0L1 1', 'M0 0C1 1 2 2 3 3'), null); assert.equal(between('1', '1 2'), null); });
test('ease starts at 0, ends at 1 and never runs backwards', () => { assert.equal(ease(0), 0); assert.equal(ease(1), 1); let last = 0; for (let p = 0; p <= 1; p += 0.05) { assert.ok(ease(p) >= last); last = ease(p); } });
test('keys from user input cannot break out of the attribute', () => { assert.doesNotMatch(keyed('a"><script>', '<g></g>') + at('"<', 0, 0, ''), /"">|<script|"</); });
