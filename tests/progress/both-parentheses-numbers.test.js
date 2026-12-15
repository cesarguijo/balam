import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  bothParenthesesNumbers,
  isFairBothParentheses,
  joinedNumbers,
} from '../../public/progress/js/transpose.js';

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

// Task item b: 5 − 4(3x + 1) = 1 + 4(2x + 20), written with the parentheses
// on the left: 4(2x + 20) + 1 = 5 − 4(3x + 1), x = −4
const itemB = { j: 4, r: 2, s: 20, R: 1, L: 5, m: 4, p: 3, q: 1 };

test('the joined equation of item b is 8x + 81 = 1 − 12x', () => {
  assert.deepEqual(joinedNumbers(itemB), {
    a: 8,
    b: 81,
    c: -12,
    d: 1,
    looseFirst: true,
  });
});

test('the task item itself is never asked', () => {
  assert.equal(isFairBothParentheses(itemB), false);
});

test('every equation has a whole solution that is not the task one', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    const numbers = bothParenthesesNumbers(seeded(seed));
    const { a, b, c, d } = joinedNumbers(numbers);
    const x = (d - b) / (a - c);
    assert.ok(Number.isInteger(x), JSON.stringify(numbers));
    assert.ok(![0, 1, -4, 3].includes(x), JSON.stringify(numbers));
    assert.ok(isFairBothParentheses(numbers));
  }
});
