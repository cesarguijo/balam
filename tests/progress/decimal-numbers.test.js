import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  decimalNumbers,
  timesTen,
  timesTenOptions,
} from '../../public/progress/js/transpose.js';

// Exercise 1.15 (ADR 0137): x + d = 0.kx + w, with d and k kept in tenths

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

/** The solution: `10x + d = kx + 10w`, or the same with the sides swapped. */
const solutionOf = ({ k, w, d }) => (10 * w - d) / (10 - k);

test('first practice: only tenths, a fair solution and x alone on the left', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = decimalNumbers(seeded(seed));
    const { k, w, d, bareRight } = numbers;
    const x = solutionOf(numbers);
    const shown = JSON.stringify(numbers);
    assert.equal(bareRight, false, shown);
    assert.ok(k >= 2 && k <= 9, shown);
    assert.ok(w >= 1 && w <= 9, shown);
    assert.ok(d > 0 && d < 100 && d % 10 !== 0, shown);
    assert.ok(Number.isInteger(x) && ![0, 2, 3, 4].includes(x), shown);
    // Joined is never 1x: the answer would be read directly
    assert.notEqual(10 - k, 1, shown);
  }
});

test('second practice: x alone on either side, and −x = −3 is possible', () => {
  const seen = { left: 0, right: 0, minusOne: 0 };
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = decimalNumbers(seeded(seed), { anySide: true });
    const { k, d, bareRight } = numbers;
    const x = solutionOf(numbers);
    const shown = JSON.stringify(numbers);
    assert.ok(Number.isInteger(x) && ![0, 2, 3, 4].includes(x), shown);
    assert.ok(d > 0 && d < 100 && d % 10 !== 0, shown);
    // Joined is 10 − k, or k − 10 with the bare x on the right: never +1
    const joined = bareRight ? k - 10 : 10 - k;
    assert.notEqual(joined, 1, shown);
    seen[bareRight ? 'right' : 'left'] += 1;
    if (joined === -1) seen.minusOne += 1;
  }
  assert.ok(seen.left && seen.right && seen.minusOne, JSON.stringify(seen));
});

// Item c: 0.9x + 2 = x + 1.7
const itemC = { k: 9, w: 2, d: 17, bareRight: true };
// Example 1.17: x + 0.6 = 0.2x + 3
const example = { k: 2, w: 3, d: 6, bareRight: false };

test('times 10, every term is whole', () => {
  assert.deepEqual(timesTen(example), { a: 10, b: 6, c: 2, d: 30 });
  assert.deepEqual(timesTen(itemC), { a: 9, b: 20, c: 10, d: 17 });
});

test('10 × 0.2x: a zero added, or two places', () => {
  assert.deepEqual(timesTenOptions(example, 'decimal'), ['2x', '0.20x', '20x']);
});

test('10 × 3: forgotten, or the point moved the wrong way', () => {
  assert.deepEqual(timesTenOptions(example, 'whole'), ['30', '3', '0.3']);
});

test('10 × x: forgotten, or added', () => {
  assert.deepEqual(timesTenOptions(example, 'bare'), ['10x', 'x', 'x + 10']);
});

// Hard spaces are shown as plain ones, so the equations can be read here
const plain = (list) => list.map((text) => text.replaceAll(' ', ' '));

test('multiply: only the decimals multiplied, or only one side', () => {
  assert.deepEqual(plain(timesTenOptions(example, 'multiply')), [
    '10x + 6 = 2x + 30',
    'x + 6 = 2x + 3',
    '10x + 6 = 0.2x + 3',
  ]);
  assert.deepEqual(plain(timesTenOptions(itemC, 'multiply')), [
    '9x + 20 = 10x + 17',
    '9x + 2 = x + 17',
    '9x + 20 = x + 1.7',
  ]);
});

test('no question repeats an option, and no equation breaks in two', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = decimalNumbers(seeded(seed), { anySide: true });
    for (const step of ['decimal', 'whole', 'bare', 'multiply']) {
      const options = timesTenOptions(numbers, step);
      assert.equal(new Set(options).size, 3, `${step}: ${options}`);
      assert.ok(!options.join('').includes(' '), `${step}: ${options}`);
    }
  }
});
