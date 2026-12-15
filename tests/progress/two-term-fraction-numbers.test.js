import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  twoTermNumbers,
  multiplied,
  askedSide,
  simplifyOptions,
  needsOptions,
  expandOptions,
  multiplyOptions,
  checkOptions,
} from '../../public/progress/js/two-term-fractions.js';

// Exercise 1.19 (ADR 0142): (px + q)/a = (rx + s)/b

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const all = (options) =>
  Array.from({ length: 2000 }, (_, i) =>
    twoTermNumbers(seeded(i + 1), options),
  );

const MULTIPLE_PAIRS = ['2,4', '2,6', '3,6', '4,8', '5,10'];
const OTHER_PAIRS = ['2,3', '2,5', '3,4', '4,6'];
const pairOf = ({ a, b }) => [a, b].sort((m, n) => m - n).join();
/** x, from b(px + q) = a(rx + s). */
const solutionOf = ({ a, b, p, q, r, s }) => (a * s - b * q) / (b * p - a * r);
const inRange = (n, max) =>
  Number.isInteger(n) && n !== 0 && Math.abs(n) <= max;

test('every equation follows the rules of the ADR', () => {
  for (const numbers of [...all(), ...all({ anySide: true })]) {
    const shown = JSON.stringify(numbers);
    const { p, q, r, s } = numbers;
    assert.ok(p >= 1 && p <= 5 && r >= 1 && r <= 5, shown);
    assert.ok(inRange(q, 9) && inRange(s, 9), shown);
    assert.ok(inRange(solutionOf(numbers), 12), shown);
    const { left, right } = multiplied(numbers);
    assert.notEqual(left.x, right.x, shown);
    for (const n of [left.x, left.loose, right.x, right.loose]) {
      assert.ok(Math.abs(n) <= 60, shown);
    }
    assert.ok(Math.abs(right.loose - left.loose) <= 60, shown);
  }
});

test('first practice: the smaller denominator on the left divides the other', () => {
  const list = all();
  for (const { a, b } of list) assert.ok(a < b && b % a === 0, `${a},${b}`);
  assert.equal(new Set(list.map(pairOf)).size, MULTIPLE_PAIRS.length);
});

test('second practice: all nine pairs, either order, whole sides to check', () => {
  const list = all({ anySide: true });
  assert.equal(
    new Set(list.map(pairOf)).size,
    MULTIPLE_PAIRS.length + OTHER_PAIRS.length,
  );
  assert.ok(list.some(({ a, b }) => a > b));
  for (const numbers of list) {
    const { a, p, q } = numbers;
    const value = (p * solutionOf(numbers) + q) / a;
    assert.ok(Number.isInteger(value) && value !== 0, JSON.stringify(numbers));
  }
});

test('the example and the task items never come out', () => {
  const taken = [
    '3,6,1,-2,1,4',
    '2,4,1,-4,1,2',
    '5,10,2,-7,1,-5',
    '6,2,5,-1,1,3',
  ];
  for (const { a, b, p, q, r, s } of [...all(), ...all({ anySide: true })]) {
    assert.ok(!taken.includes([a, b, p, q, r, s].join()), [a, b, p, q].join());
  }
});

// The options of each step, the right one first

/** Hard spaces and fractions read as (top)/bottom. */
const plain = (text) =>
  text
    .replace(
      /<math><mfrac><mrow>(.*?)<\/mrow><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1)/$2',
    )
    .replace(
      /<math><mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1/$2)',
    )
    .replace(/<[^>]*>/g, '')
    .replaceAll('\u00a0', ' ');

// Example 1.21: (x − 2)/3 = (x + 4)/6, l.c.m. 6
const example = { a: 3, b: 6, p: 1, q: -2, r: 1, s: 4 };
// The larger denominator on the left: (5x − 1)/6 = (x + 3)/2
const reversed = { a: 6, b: 2, p: 5, q: -1, r: 1, s: 3 };

test('asked side: the one with the smaller denominator', () => {
  assert.deepEqual(askedSide(example), { p: 1, q: -2, bottom: 3, by: 2 });
  assert.deepEqual(askedSide(reversed), { p: 1, q: 3, bottom: 2, by: 3 });
});

test('simplify: no parenthesis, and not divided', () => {
  assert.deepEqual(simplifyOptions(example).map(plain), [
    '(x − 2) × 2',
    'x − 2 × 2',
    '(x − 2) × 6',
  ]);
});

test('needs-parenthesis: two terms on top, one term, or both', () => {
  assert.deepEqual(needsOptions(example, 'Las dos').map(plain), [
    '6 × (x−2)/3',
    '6 × (1/3)x',
    'Las dos',
  ]);
});

test('expand: only the first term, and the minus lost', () => {
  assert.deepEqual(expandOptions(example).map(plain), [
    '2x − 4',
    '2x − 2',
    '2x + 4',
  ]);
});

test('multiply: only the first term, and not divided', () => {
  assert.deepEqual(multiplyOptions(example).map(plain), [
    '2x − 4 = x + 4',
    '2x − 2 = x + 4',
    '6x − 12 = 6x + 24',
  ]);
});

test('check: the value, its sign lost, and the bottom forgotten', () => {
  // x = 8: (8 + 4)/6 = 2
  assert.deepEqual(checkOptions(example), [2, -2, 12]);
});

test('options: always three different ones', () => {
  for (const numbers of [...all(), ...all({ anySide: true })]) {
    for (const options of [
      simplifyOptions(numbers),
      expandOptions(numbers),
      multiplyOptions(numbers),
    ]) {
      assert.equal(new Set(options).size, 3, JSON.stringify(numbers));
    }
  }
});
