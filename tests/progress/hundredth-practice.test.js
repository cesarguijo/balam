import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  timesHundred,
  factorOptions,
  timesHundredOptions,
  hundredthNumbers,
  mixedDecimalNumbers,
} from '../../public/progress/js/transpose.js';

// Exercise 1.16 (ADR 0138): 0.tx + 0.dd = 0.hhx + w, with t kept in tenths
// and d and h kept in hundredths

/** Hard spaces read as plain ones, so the expected texts are easy to type. */
const plain = (list) => list.map((text) => text.replaceAll('\u00a0', ' '));

// 0.4x + 0.95 = 0.25x + 2  ->  x = 7
const numbers = { t: 4, d: 95, h: 25, w: 2, tenthRight: false };
// 0.25x - 1 = 0.4x + 0.05  ->  x = -7
const swapped = { t: 4, d: 5, h: 25, w: -1, tenthRight: true };

test('both sides times 100: every number becomes whole', () => {
  assert.deepEqual(timesHundred(numbers), { a: 40, b: 95, c: 25, d: 200 });
});

test('times 100 keeps each term on its side when they are swapped', () => {
  assert.deepEqual(timesHundred(swapped), { a: 25, b: -100, c: 40, d: 5 });
});

test('factor: 100 for hundredths, 10 for tenths, so it is a real choice', () => {
  assert.deepEqual(factorOptions(numbers), ['100', '10', '1000']);
  const tenthsOnly = { k: 2, w: 3, d: 6, bareRight: false };
  assert.deepEqual(factorOptions(tenthsOnly), ['10', '100', '1000']);
});

test('hundredth: moved only one place, or zeros added', () => {
  assert.deepEqual(timesHundredOptions(numbers, 'hundredth'), [
    '25x',
    '2.5x',
    '0.2500x',
  ]);
});

test('tenth: it moves two places too, not one', () => {
  assert.deepEqual(timesHundredOptions(numbers, 'tenth'), [
    '40x',
    '4x',
    '0.400x',
  ]);
});

test('whole: one zero short, or forgotten', () => {
  assert.deepEqual(timesHundredOptions(numbers, 'whole'), ['200', '20', '2']);
});

test('multiply: only the decimals multiplied, or only one side', () => {
  assert.deepEqual(plain(timesHundredOptions(numbers, 'multiply')), [
    '40x + 95 = 25x + 200',
    '40x + 95 = 25x + 2',
    '40x + 95 = 0.25x + 2',
  ]);
});

test('multiply: swapped sides and a negative whole number', () => {
  assert.deepEqual(plain(timesHundredOptions(swapped, 'multiply')), [
    '25x − 100 = 40x + 5',
    '25x − 1 = 40x + 5',
    '25x − 100 = 0.4x + 0.05',
  ]);
});

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

test('no option repeats, in any generated equation', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const generated = hundredthNumbers(seeded(seed), { anySide: true });
    for (const step of ['hundredth', 'tenth', 'whole', 'multiply']) {
      const options = timesHundredOptions(generated, step);
      assert.equal(new Set(options).size, 3, JSON.stringify(generated));
    }
  }
});

test('the second practice gets both kinds of equation at random', () => {
  const random = seeded(7);
  const kinds = Array.from({ length: 50 }, () =>
    'h' in mixedDecimalNumbers(random) ? 100 : 10,
  );
  assert.deepEqual([...new Set(kinds)].sort(), [10, 100]);
});
