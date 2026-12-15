import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  lcm,
  unlikeFractionNumbers,
  lcmOptions,
  multiples,
  multiplesNumbers,
  multiplesOptions,
  commonMultiples,
  commonOptions,
} from '../../public/progress/js/unlike-fractions.js';

// Exercise 1.18 (ADR 0140): (1/a)x + w = ±(1/b)x

test('lcm options: the l.c.m. first, then two real mistakes, no repeats', () => {
  assert.deepEqual(lcmOptions(2, 3), [6, 3, 12]);
  assert.deepEqual(lcmOptions(2, 4), [4, 8, 2]);
  assert.deepEqual(lcmOptions(4, 6), [12, 24, 6]);
  assert.deepEqual(lcmOptions(6, 3), [6, 18, 3]);
});

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

/** Every equation of one practice, from 2000 fixed seeds. */
const all = (options) =>
  Array.from({ length: 2000 }, (_, i) =>
    unlikeFractionNumbers(seeded(i + 1), options),
  );

const PAIRS = ['2,3', '2,4', '2,5', '2,6', '3,4', '3,6', '4,6'];
const pairOf = ({ a, b }) => [a, b].sort((m, n) => m - n).join();
/** x, from (1/a)x + w = (s/b)x. */
const solutionOf = ({ a, b, w, s }) => -w / (1 / a - s / b);

test('x is a multiple of the l.c.m. up to 36, and w is from -9 to 9', () => {
  for (const numbers of [...all(), ...all({ anySide: true })]) {
    const shown = JSON.stringify(numbers);
    const x = Math.round(solutionOf(numbers));
    assert.ok(Math.abs(solutionOf(numbers) - x) < 1e-9, shown);
    assert.ok(PAIRS.includes(pairOf(numbers)), shown);
    assert.ok(x % lcm(numbers.a, numbers.b) === 0, shown);
    assert.ok(x !== 0 && Math.abs(x) <= 36, shown);
    assert.ok(Number.isInteger(numbers.w), shown);
    assert.ok(numbers.w !== 0 && Math.abs(numbers.w) <= 9, shown);
  }
});

test('first practice: bigger fraction on the left, x positive, not swapped', () => {
  for (const numbers of all()) {
    const shown = JSON.stringify(numbers);
    assert.ok(numbers.a < numbers.b, shown);
    assert.equal(numbers.s, 1, shown);
    assert.equal(numbers.swapped, false, shown);
    assert.ok(solutionOf(numbers) > 0, shown);
  }
});

test('second practice: every pair, either order, side and sign', () => {
  const list = all({ anySide: true });
  assert.equal(new Set(list.map(pairOf)).size, PAIRS.length);
  assert.ok(list.some(({ a, b }) => a > b));
  assert.ok(list.some(({ s }) => s === -1));
  assert.ok(list.some(({ swapped }) => swapped));
  assert.ok(list.some((numbers) => solutionOf(numbers) < 0));
});

test('the example and the task items never come out', () => {
  const taken = [
    '2,3,-5,-1', // Example 1.20
    '2,5,-3,1', // a)
    '4,2,2,1', // b)
    '3,2,-1,1', // c)
  ];
  for (const { a, b, w, s } of [...all(), ...all({ anySide: true })]) {
    assert.ok(!taken.includes([a, b, w, s].join()), [a, b, w, s].join());
  }
});

// ADR 0141: the l.c.m. with lists of multiples, before the equations

test('multiples: the first six', () => {
  assert.deepEqual(multiples(3), [3, 6, 9, 12, 15, 18]);
});

test('multiples options: the list, counting by ones and doubling', () => {
  assert.deepEqual(multiplesOptions(2), [
    [2, 4, 6, 8, 10, 12],
    [2, 3, 4, 5, 6, 7],
    [2, 4, 8, 16, 32, 64],
  ]);
});

test('common multiples: every number in both lists', () => {
  assert.deepEqual(commonMultiples(2, 3), [6, 12]);
  assert.deepEqual(commonMultiples(2, 5), [10]);
  assert.deepEqual(commonMultiples(3, 6), [6, 12, 18]);
});

test('common options: the denominators and the last numbers are wrong', () => {
  assert.deepEqual(commonOptions(2, 3), [
    [6, 12],
    [2, 3],
    [12, 18],
  ]);
});

test('multiples numbers: every pair comes out, the smaller one first', () => {
  const list = Array.from({ length: 500 }, (_, i) =>
    multiplesNumbers(seeded(i + 1)),
  );
  assert.ok(list.every(({ a, b }) => a < b));
  assert.equal(new Set(list.map(pairOf)).size, PAIRS.length);
});
