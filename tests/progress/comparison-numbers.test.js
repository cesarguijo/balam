import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  GOODS,
  LENGTHS,
  amountText,
  comparisonEquations,
  comparisonLong,
  comparisonNumbers,
  comparisonWidths,
  smallComparisonNumbers,
} from '../../public/progress/js/comparison.js';
import { BUYERS } from '../../public/progress/js/money.js';

// Exercise 2.4 (ADR 0147): two amounts, the long one is the short one plus d

const plain = (text) => text.replaceAll('\u00a0', ' ');

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const small = Array.from({ length: 1000 }, (_, i) =>
  smallComparisonNumbers(seeded(i + 1)),
);
const large = Array.from({ length: 3000 }, (_, i) =>
  comparisonNumbers(seeded(i + 1)),
);

test('both: d is even, 0 < d < x and the total is 2x + d', () => {
  for (const numbers of [...small, ...large]) {
    const shown = JSON.stringify(numbers);
    assert.equal(numbers.d % 2, 0, shown);
    assert.ok(numbers.d > 0 && numbers.d < numbers.x, shown);
    assert.equal(numbers.total, 2 * numbers.x + numbers.d, shown);
    assert.equal(numbers.total % 2, numbers.d % 2, shown);
  }
});

test('both: never the task (x = 45, d = 10)', () => {
  for (const { x, d } of [...small, ...large]) {
    assert.ok(!(x === 45 && d === 10), `${x}, ${d}`);
  }
});

test('both: the story points inside the catalogs', () => {
  for (const { kind, pair, person } of [...small, ...large]) {
    const size = kind === 'length' ? LENGTHS.length : GOODS.length;
    assert.ok(Number.isInteger(pair) && pair >= 0 && pair < size);
    assert.ok(Number.isInteger(person) && person >= 0);
    assert.ok(person < BUYERS.length);
  }
});

test('small: lengths, x from 8 to 15, d 4 or 6, x ≤ 3d', () => {
  for (const numbers of small) {
    const shown = JSON.stringify(numbers);
    assert.equal(numbers.kind, 'length', shown);
    assert.ok(numbers.x >= 8 && numbers.x <= 15, shown);
    assert.ok(numbers.d >= 4 && numbers.d <= 6, shown);
    assert.ok(numbers.x <= 3 * numbers.d, shown);
  }
});

test('small: the trial number is x ± 3, at least 5, never x', () => {
  for (const { x, trial } of small) {
    assert.ok(Math.abs(trial - x) === 3, `${x}, ${trial}`);
    assert.ok(trial >= 5, `${x}, ${trial}`);
  }
  // Both signs happen: the trial total is sometimes too small, sometimes too big
  assert.ok(small.some(({ x, trial }) => trial > x));
  assert.ok(small.some(({ x, trial }) => trial < x));
});

test('small: the options of each question never repeat', () => {
  for (const { x, d, total, trial } of small) {
    const shown = `${x}, ${d}, ${trial}`;
    // count: 2p + d, p + d, 2p
    assert.equal(new Set([2 * trial + d, trial + d, 2 * trial]).size, 3, shown);
    // The trial total is never the real total
    assert.notEqual(2 * trial + d, total, shown);
    // discover: x, T / 2, x + d
    assert.equal(new Set([x, total / 2, x + d]).size, 3, shown);
  }
});

test('large: lengths x from 50 to 200, d even from 10 to 80', () => {
  const lengths = large.filter(({ kind }) => kind === 'length');
  assert.ok(lengths.length > 500);
  for (const { x, d } of lengths) {
    assert.ok(x >= 50 && x <= 200, `${x}`);
    assert.ok(d >= 10 && d <= 80, `${d}`);
  }
});

test('large: money x from 20 to 300, d even from 10 to 100', () => {
  const money = large.filter(({ kind }) => kind === 'money');
  assert.ok(money.length > 500);
  for (const { x, d } of money) {
    assert.ok(x >= 20 && x <= 300, `${x}`);
    assert.ok(d >= 10 && d <= 100, `${d}`);
  }
});

test('large: the answer options never repeat', () => {
  for (const { x, d, total } of large) {
    const shown = `${x}, ${d}`;
    assert.equal(new Set([x, x + d]).size, 2, shown);
    assert.equal(new Set([total / 2, total / 2 + d]).size, 2, shown);
    // The halving option is never the right answer
    assert.notEqual(total / 2, x, shown);
  }
});

test('equations: the right one, and three different mistakes', () => {
  const { right, wrong } = comparisonEquations({ d: 10, total: 100 });
  assert.equal(plain(right), 'x + (x + 10) = 100');
  assert.deepEqual(wrong.map(plain), [
    'x + 10 = 100',
    'x + x = 100',
    'x + (x − 10) = 100',
  ]);
  assert.equal(new Set([right, ...wrong]).size, 4);
  // Hard spaces: the expression never breaks (keepTogether)
  for (const text of [right, ...wrong]) assert.ok(!text.includes(' '), text);
});

test('long amount: x + d, and the mistakes d·x and x − d', () => {
  const { right, wrong } = comparisonLong({ d: 10 });
  assert.equal(plain(right), 'x + 10');
  assert.deepEqual(wrong.map(plain), ['10x', 'x − 10']);
});

test('amountText: the unit goes with its number', () => {
  assert.equal(plain(amountText(45, 'length')), '45 cm');
  assert.equal(plain(amountText(45, 'money')), '45 lempiras');
  assert.ok(!amountText(45, 'length').includes(' '));
});

test('widths: the long bar is 100 and the short one plus the piece add to it', () => {
  assert.deepEqual(comparisonWidths({ x: 30, d: 10 }), {
    long: 100,
    short: 75,
    extra: 25,
  });
  for (const { x, d } of small) {
    const { short, extra } = comparisonWidths({ x, d });
    assert.equal(short + extra, 100);
    // x ≤ 3d: the piece is at least a quarter of the long bar
    assert.ok(extra >= 25, `${x}, ${d}: ${extra}`);
  }
});
