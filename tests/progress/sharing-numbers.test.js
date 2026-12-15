import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  sharingNumbers,
  smallSharingNumbers,
  THINGS,
  PEOPLE,
} from '../../public/progress/js/sharing.js';
import { BUYERS } from '../../public/progress/js/money.js';

// Exercise 2.2 (ADR 0145): `a` each leaves `f` short, `b` each leaves `s` over

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const all = Array.from({ length: 3000 }, (_, i) =>
  sharingNumbers(seeded(i + 1)),
);

test('every problem follows the ranges of the ADR', () => {
  for (const numbers of all) {
    const shown = JSON.stringify(numbers);
    const { x, a, b, s, f, bag } = numbers;
    assert.ok(Number.isInteger(x) && x >= 3 && x <= 12, shown);
    assert.ok(b >= 3 && b <= 9, shown);
    assert.ok(a - b === 1 || a - b === 2, shown);
    assert.ok(s >= 1, shown);
    // The same bag in both cases: b·x + s = a·x − f
    assert.equal(bag, b * x + s, shown);
    assert.equal(bag, a * x - f, shown);
    // Short at least 1, and every child but one gets the full amount
    assert.ok(f >= 1 && f < a, shown);
    assert.ok(bag <= 150, shown);
  }
});

test('the swapped options and the wrong answers always differ from the right ones', () => {
  for (const { x, a, b, s, f, bag } of all) {
    const shown = `${x},${a},${b},${s},${f}`;
    // 4x + 7 is never 7x + 4, and 3x − 8 is never 8x − 3
    assert.notEqual(s, b, shown);
    assert.notEqual(f, a, shown);
    // "53 confites" (the bag) and "7 confites" (x) differ
    assert.notEqual(bag, x, shown);
  }
});

test('the task, the example and the extra of the guide are never generated', () => {
  // (a, f, b, s): 8 short 3 / 7 over 4; 9 short 2 / 6 over 7; 8 short 6 / 6 over 8
  const used = ['8,3,7,4', '9,2,6,7', '8,6,6,8'];
  for (const { a, f, b, s } of all) {
    assert.ok(!used.includes([a, f, b, s].join()), `${a},${f},${b},${s}`);
  }
});

test('both steps between the amounts appear', () => {
  assert.deepEqual(
    [...new Set(all.map(({ a, b }) => a - b))].sort(),
    [1, 2],
  );
});

test('things, people and names come from the lists, and both orders appear', () => {
  for (const { thing, people, giver } of all) {
    assert.ok(thing >= 0 && thing < THINGS.length);
    assert.ok(people >= 0 && people < PEOPLE.length);
    assert.ok(giver >= 0 && giver < BUYERS.length);
  }
  assert.equal(new Set(all.map(({ shortFirst }) => shortFirst)).size, 2);
  assert.deepEqual(THINGS, ['confites', 'galletas', 'lápices', 'tarjetas']);
  assert.deepEqual(PEOPLE, ['niños', 'amigos', 'estudiantes']);
});

// The small problem of the first practice: dots, so the bag is small

const small = Array.from({ length: 500 }, (_, i) =>
  smallSharingNumbers(seeded(i + 1)),
);

test('small problem: x 3 or 4, b 2 or 3, one more each, and the same bag in both cases', () => {
  for (const numbers of small) {
    const shown = JSON.stringify(numbers);
    const { x, a, b, s, f, bag } = numbers;
    assert.ok(x === 3 || x === 4, shown);
    assert.ok(b === 2 || b === 3, shown);
    assert.equal(a, b + 1, shown);
    assert.ok(s >= 1 && f >= 1 && f < a, shown);
    // One more each takes the leftovers and the missing ones: s + f = x
    assert.equal(s + f, x, shown);
    assert.equal(bag, b * x + s, shown);
    assert.equal(bag, a * x - f, shown);
    assert.ok(bag <= 15 && a <= 4, shown);
  }
});

test('small problem: s, f, a and b are all different, so no option repeats', () => {
  for (const { a, b, s, f } of small) {
    assert.equal(new Set([a, b, s, f]).size, 4, `${a},${b},${s},${f}`);
  }
});

test('small problem: both orders and both ways to split appear', () => {
  assert.equal(new Set(small.map(({ shortFirst }) => shortFirst)).size, 2);
  assert.equal(new Set(small.map(({ s }) => s)).size, 2);
});
