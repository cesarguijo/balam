import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkProduct,
  polynomialProductNumbers,
  polynomialProductValues,
  productTerms,
} from '../../public/progress/js/polynomial-products.js';

const low = (min) => min;
const high = (min, max) => max;

test('productTerms multiplies the number by every term', () => {
  const numbers = polynomialProductNumbers(low);
  numbers.negative = {
    factor: [-5, 1],
    terms: [
      [3, 'a'],
      [-2, 'b'],
    ],
  };
  assert.deepEqual(productTerms(numbers.negative), [
    [-15, 'a'],
    [10, 'b'],
  ]);
});

test('a fraction factor divides each coefficient', () => {
  const problem = {
    factor: [-1, 3],
    terms: [
      [15, 'x'],
      [-9, 'y'],
    ],
  };
  assert.deepEqual(productTerms(problem), [
    [-5, 'x'],
    [3, 'y'],
  ]);
});

test('every fraction problem divides exactly and avoids the task numbers', () => {
  [low, high].forEach((random) => {
    const { fraction, positive, negative } = polynomialProductNumbers(random);
    productTerms(fraction).forEach(([n]) => assert.ok(Number.isInteger(n)));
    assert.ok(![4, 7].includes(fraction.factor[1]));
    assert.notEqual(positive.factor[0], 7);
    assert.notEqual(negative.factor[0], -4);
  });
});

test('checkProduct accepts a term written as in the book', () => {
  assert.equal(checkProduct(['−', 2, 'a'], [[-2, 'a']]), 'right');
  assert.equal(checkProduct(['+', 'b'], [[1, 'b']]), 'right');
});

test('checkProduct asks to write 1b as b', () => {
  assert.equal(checkProduct([1, 'b'], [[1, 'b']]), 'one');
  assert.equal(
    checkProduct(
      ['−', 2, 'a', '+', 1, 'b'],
      [
        [-2, 'a'],
        [1, 'b'],
      ],
    ),
    'one',
  );
});

test('checkProduct keeps the other mistakes', () => {
  assert.equal(checkProduct([1, 2, 'b'], [[-12, 'b']]), 'sign');
  assert.equal(checkProduct([1, 'b'], [[2, 'b']]), 'number');
});

test('polynomialProductValues writes the expressions of each problem', () => {
  const values = polynomialProductValues(polynomialProductNumbers(low));
  Object.values(values).forEach((value) =>
    assert.doesNotMatch(String(value), /undefined|NaN/),
  );
});
