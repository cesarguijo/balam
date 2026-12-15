import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  moneyNumbers,
  THINGS,
  BUYERS,
} from '../../public/progress/js/money.js';

// Exercise 2.1 (ADR 0144): n equal things at x each, one thing at c, T in all

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const all = Array.from({ length: 3000 }, (_, i) => moneyNumbers(seeded(i + 1)));

test('every problem follows the ranges of the ADR', () => {
  for (const numbers of all) {
    const shown = JSON.stringify(numbers);
    const { n, x, c, total } = numbers;
    assert.ok(n >= 2 && n <= 5, shown);
    assert.ok(Number.isInteger(x) && x >= 5 && x <= 40, shown);
    assert.ok(Number.isInteger(c) && c >= 10 && c <= 80, shown);
    assert.equal(total, n * x + c, shown);
    assert.ok(total <= 250, shown);
  }
});

test('the three prices of the answer step differ, and so do the equations', () => {
  for (const { n, x, c } of all) {
    // x (right), n·x (the group) and c (the known thing)
    assert.equal(new Set([x, n * x, c]).size, 3, `${n},${x},${c}`);
    // c ≥ 10 > n, so 15x + 3 is never the right equation
    assert.ok(c > n);
  }
});

test('the task, the example and the extra of the guide are never generated', () => {
  const used = ['3,10,15', '3,9,14', '2,30,15'];
  for (const { n, x, c } of all) {
    assert.ok(!used.includes([n, x, c].join()), `${n},${x},${c}`);
  }
});

test('the two things differ, and both orders of the statement appear', () => {
  for (const { thing, lone, buyer } of all) {
    assert.notEqual(thing, lone);
    assert.ok(thing >= 0 && thing < THINGS.length);
    assert.ok(lone >= 0 && lone < THINGS.length);
    assert.ok(buyer >= 0 && buyer < BUYERS.length);
  }
  assert.equal(new Set(all.map(({ loneFirst }) => loneFirst)).size, 2);
});

test('every thing has its words, and there are enough common names', () => {
  for (const { singular, plural, gender } of THINGS) {
    assert.ok(singular && plural && ['m', 'f'].includes(gender));
  }
  assert.ok(BUYERS.length >= 6);
});
