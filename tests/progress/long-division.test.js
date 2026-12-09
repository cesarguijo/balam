import { test } from 'node:test';
import assert from 'node:assert/strict';
import { longDivision } from '../../public/progress/js/long-division.js';

test('long division: 17 ÷ 5 is 3 with remainder 2, then 3.4', () => {
  const { steps, quotient } = longDivision(17, 5);
  assert.equal(quotient, '3.4');
  assert.deepEqual(steps, [
    { partial: 17, digit: 3, product: 15, remainder: 2 },
    { partial: 20, digit: 4, product: 20, remainder: 0 },
  ]);
});

test('long division: 75 ÷ 3 brings down the 5 after the first step', () => {
  assert.deepEqual(longDivision(75, 3).steps, [
    { partial: 7, digit: 2, product: 6, remainder: 1 },
    { partial: 15, digit: 5, product: 15, remainder: 0 },
  ]);
});

test('long division: 3 ÷ 5 adds a 0 after the point and gives 0.6', () => {
  const { steps, quotient } = longDivision(3, 5);
  assert.equal(quotient, '0.6');
  assert.deepEqual(steps, [
    { partial: 3, digit: 0, product: 0, remainder: 3 },
    { partial: 30, digit: 6, product: 30, remainder: 0 },
  ]);
});

test('long division: 1 ÷ 3 stops when the remainder 1 comes back', () => {
  const { steps, quotient, period } = longDivision(1, 3);
  assert.equal(quotient, '0.333…');
  assert.equal(period, '3');
  assert.deepEqual(steps, [
    { partial: 1, digit: 0, product: 0, remainder: 1 },
    { partial: 10, digit: 3, product: 9, remainder: 1 },
  ]);
});

test('long division: 4 ÷ 33 has a period of two digits', () => {
  const { steps, quotient, period } = longDivision(4, 33);
  assert.equal(quotient, '0.121212…');
  assert.equal(period, '12');
  assert.deepEqual(steps, [
    { partial: 4, digit: 0, product: 0, remainder: 4 },
    { partial: 40, digit: 1, product: 33, remainder: 7 },
    { partial: 70, digit: 2, product: 66, remainder: 4 },
  ]);
});

test('long division: 1 ÷ 6 has a digit before the period', () => {
  const { steps, quotient, period } = longDivision(1, 6);
  assert.equal(quotient, '0.1666…');
  assert.equal(period, '6');
  assert.deepEqual(steps, [
    { partial: 1, digit: 0, product: 0, remainder: 1 },
    { partial: 10, digit: 1, product: 6, remainder: 4 },
    { partial: 40, digit: 6, product: 36, remainder: 4 },
  ]);
});
