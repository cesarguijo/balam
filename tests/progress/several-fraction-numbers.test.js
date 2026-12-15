import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  fractionAndNumberNumbers,
  twoFractionsNumbers,
  multiplied,
  solutionOf,
  whichTermsOptions,
  wholeOptions,
  multiplyOptions,
  joinOptions,
  checkOptions,
} from '../../public/progress/js/several-fractions.js';

// Exercise 1.20 (ADR 0143): every term gets the l.c.m.
//   fraction and number:  px/a ± n = (rx + s)/b
//   two fractions:        (px + q)/a + (rx + s)/b = n

const NBSP = ' ';

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const firstKind = Array.from({ length: 2000 }, (_, i) =>
  fractionAndNumberNumbers(seeded(i + 1)),
);
const secondKind = Array.from({ length: 2000 }, (_, i) =>
  twoFractionsNumbers(seeded(i + 1)),
);

const gcd = (m, n) => (n === 0 ? m : gcd(n, m % n));
const pairOf = ({ a, b }) => [a, b].sort((m, n) => m - n).join();
const inRange = (n, max) =>
  Number.isInteger(n) && n !== 0 && Math.abs(n) <= max;

// The two examples of the guide that are task items, and their numbers
const itemC = {
  shape: 'fraction-and-number',
  a: 2,
  b: 3,
  p: 1,
  n: -4,
  r: 1,
  s: -6,
};
const itemA = {
  shape: 'two-fractions',
  a: 7,
  b: 2,
  p: 1,
  q: 4,
  r: 1,
  s: -8,
  n: 3,
};

// --- which-terms ---

test('which terms: the right option first, three different ones', () => {
  const texts = {
    all: 'Todos, en los dos lados',
    onlyFractions: 'Solo las fracciones',
    onlyLeft: 'Solo los del lado izquierdo',
  };
  assert.deepEqual(whichTermsOptions(texts), [
    'Todos, en los dos lados',
    'Solo las fracciones',
    'Solo los del lado izquierdo',
  ]);
});

// --- the guide's items, worked by hand ---

test('multiplied: item c, x/2 − 4 = (x − 6)/3, becomes 3x − 24 = 2x − 12', () => {
  assert.deepEqual(multiplied(itemC), {
    left: { x: 3, loose: -24 },
    right: { x: 2, loose: -12 },
  });
  assert.equal(solutionOf(itemC), 12);
});

test('multiplied: item a, (x + 4)/7 + (x − 8)/2 = 3, becomes 9x − 48 = 42', () => {
  assert.deepEqual(multiplied(itemA), {
    left: { x: 9, loose: -48 },
    right: { x: 0, loose: 42 },
  });
  assert.equal(solutionOf(itemA), 10);
});

// --- first kind: fraction and number ---

test('fraction and number: the numbers follow the ADR', () => {
  for (const numbers of firstKind) {
    const shown = JSON.stringify(numbers);
    const { a, b, p, n, r, s } = numbers;
    assert.equal(numbers.shape, 'fraction-and-number', shown);
    assert.ok(p >= 1 && p <= 5 && r >= 1 && r <= 5, shown);
    assert.equal(gcd(p, a), 1, `${shown}: no 2x/4`);
    assert.ok(inRange(n, 9) && inRange(s, 9), shown);
    const x = solutionOf(numbers);
    assert.ok(inRange(x, 12), shown);
    // Each side is a whole number at x, so checking needs no fractions
    assert.ok(Number.isInteger((p * x) / a), shown);
    assert.ok(Number.isInteger((r * x + s) / b), shown);
    const { left, right } = multiplied(numbers);
    assert.notEqual(left.x, right.x, shown);
    for (const value of [left.x, left.loose, right.x, right.loose]) {
      assert.ok(Math.abs(value) <= 60, shown);
    }
    assert.ok(Math.abs(right.loose - left.loose) <= 60, shown);
  }
});

test('fraction and number: the seven pairs of denominators, either order', () => {
  const pairs = new Set(firstKind.map(pairOf));
  assert.deepEqual([...pairs].sort(), [
    '2,3',
    '2,4',
    '2,5',
    '2,7',
    '3,4',
    '3,6',
    '4,6',
  ]);
  assert.ok(firstKind.some(({ a, b }) => a < b && pairOf({ a, b }) === '2,3'));
  assert.ok(firstKind.some(({ a, b }) => a > b && pairOf({ a, b }) === '2,3'));
});

test('fraction and number: the two-term fraction never has the l.c.m. below', () => {
  for (const numbers of firstKind) {
    const { a, b } = numbers;
    const common = (a * b) / gcd(a, b);
    // Else it ends × 1 and "only the first term" equals the right option
    assert.notEqual(b, common, JSON.stringify(numbers));
    // With 2,4 or 3,6 the larger one is under px
    if (common === Math.max(a, b)) assert.ok(a > b, `${a},${b}`);
  }
});

test('fraction and number: the task item is never generated', () => {
  const key = ({ a, b, p, n, r, s }) => [a, b, p, n, r, s].join();
  for (const numbers of firstKind) assert.notEqual(key(numbers), key(itemC));
});

// --- second kind: two fractions ---

test('two fractions: the numbers follow the ADR', () => {
  for (const numbers of secondKind) {
    const shown = JSON.stringify(numbers);
    const { a, b, p, q, r, s, n } = numbers;
    assert.equal(numbers.shape, 'two-fractions', shown);
    assert.ok(p >= 1 && p <= 5 && r >= 1 && r <= 5, shown);
    assert.ok(inRange(q, 9) && inRange(s, 9) && inRange(n, 9), shown);
    const x = solutionOf(numbers);
    assert.ok(inRange(x, 12), shown);
    // Each fraction is a whole number at x and n is their sum
    const first = (p * x + q) / a;
    const second = (r * x + s) / b;
    assert.ok(inRange(first, 9) && inRange(second, 9), shown);
    assert.equal(first + second, n, shown);
    const { left, right } = multiplied(numbers);
    assert.equal(right.x, 0, shown);
    assert.ok(Math.abs(left.x) <= 60 && Math.abs(left.loose) <= 60, shown);
    assert.ok(Math.abs(right.loose) <= 60, shown);
  }
});

test('two fractions: only pairs where neither divides the other, either order', () => {
  assert.deepEqual([...new Set(secondKind.map(pairOf))].sort(), [
    '2,3',
    '2,5',
    '2,7',
    '3,4',
    '4,6',
  ]);
  assert.ok(secondKind.some(({ a, b }) => a < b));
  assert.ok(secondKind.some(({ a, b }) => a > b));
});

test('two fractions: never the task item, in either order', () => {
  const key = ({ a, b, p, q, r, s, n }) => [a, b, p, q, r, s, n].join();
  const swapped = ({ a, b, p, q, r, s, n }) =>
    key({ a: b, b: a, p: r, q: s, r: p, s: q, n });
  for (const numbers of secondKind) {
    assert.notEqual(key(numbers), key(itemA));
    assert.notEqual(key(numbers), swapped(itemA));
  }
});

// --- the options of each screen ---

test('whole: the product, the number not multiplied, the minus lost', () => {
  assert.deepEqual(wholeOptions(itemC), [-24, -4, 24]);
  assert.deepEqual(wholeOptions({ ...itemC, n: 4 }), [24, 4, -24]);
});

test('multiply, fraction and number: the number forgotten, only the first term', () => {
  assert.deepEqual(multiplyOptions(itemC), [
    `3x${NBSP}−${NBSP}24${NBSP}=${NBSP}2x${NBSP}−${NBSP}12`,
    `3x${NBSP}−${NBSP}4${NBSP}=${NBSP}2x${NBSP}−${NBSP}12`,
    `3x${NBSP}−${NBSP}24${NBSP}=${NBSP}2x${NBSP}−${NBSP}6`,
  ]);
});

test('multiply, two fractions: the number forgotten, not divided by the bottom', () => {
  const w = (text) => text.replaceAll(' ', NBSP);
  assert.deepEqual(multiplyOptions(itemA), [
    w('(x + 4) × 2 + (x − 8) × 7 = 42'),
    w('(x + 4) × 2 + (x − 8) × 7 = 3'),
    w('(x + 4) × 14 + (x − 8) × 14 = 42'),
  ]);
});

test('join: right, only the first term of each parenthesis, minus lost', () => {
  const w = (text) => text.replaceAll(' ', NBSP);
  assert.deepEqual(joinOptions(itemA), [
    w('9x − 48 = 42'),
    w('9x − 4 = 42'),
    w('9x + 64 = 42'),
  ]);
});

test('check: the value, its opposite and the top not divided', () => {
  // (10 − 8)/2 = 1 and (10 + 4)/7 = 2: 2 + 1 = 3
  assert.deepEqual(checkOptions(itemA), [1, -1, 2]);
});

test('every screen has three different options for every equation', () => {
  for (const numbers of firstKind) {
    const shown = JSON.stringify(numbers);
    assert.equal(new Set(wholeOptions(numbers)).size, 3, shown);
    assert.equal(new Set(multiplyOptions(numbers)).size, 3, shown);
  }
  for (const numbers of secondKind) {
    const shown = JSON.stringify(numbers);
    assert.equal(new Set(multiplyOptions(numbers)).size, 3, shown);
    assert.equal(new Set(joinOptions(numbers)).size, 3, shown);
    assert.equal(new Set(checkOptions(numbers)).size, 3, shown);
    // No loose number of 0, so the equation is never written "9x + 0"
    const { left } = multiplied(numbers);
    assert.notEqual(left.loose, 0, shown);
  }
});
