// Exercise 1.10 (8th grade): two products and then reduce like terms.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  combinationParts,
  combinationResult,
  combinationSteps,
  polynomialCombinationNumbers,
  polynomialCombinationValues,
} from '../../public/progress/js/polynomial-combinations.js';

/** Every try from the lowest to the highest number, plus some mixed ones. */
function manyTries() {
  const picks = [(min) => min, (min, max) => max];
  for (let seed = 1; seed <= 200; seed += 1) {
    let state = seed;
    picks.push((min, max) => {
      state = (state * 48271) % 2147483647;
      return min + (state % (max - min + 1));
    });
  }
  return picks.map((pick) => polynomialCombinationNumbers(pick));
}

const plain = (text) =>
  String(text)
    .replace(/<\/?i>/g, '')
    .replace(/\u00a0/g, ' ');

/** The example of the Teacher's Guide: 2(−8a + b) − 3(2a − 4b). */
const guide = {
  first: {
    factor: [2, 1],
    terms: [
      [-8, 'a'],
      [1, 'b'],
    ],
  },
  second: {
    factor: [-3, 1],
    terms: [
      [2, 'a'],
      [-4, 'b'],
    ],
  },
};

test('combinationParts multiplies each parenthesis with its own number', () => {
  assert.deepEqual(combinationParts(guide), [
    [
      [-16, 'a'],
      [2, 'b'],
    ],
    [
      [-6, 'a'],
      [12, 'b'],
    ],
  ]);
});

test('combinationResult reduces the like terms', () => {
  assert.deepEqual(combinationResult(guide), [
    [-22, 'a'],
    [14, 'b'],
  ]);
});

test('the guide example, written line by line', () => {
  const values = polynomialCombinationValues({
    ...polynomialCombinationNumbers((min) => min),
    example: guide,
  });
  assert.equal(plain(values.pcExTitle), '2(−8a + b) − 3(2a − 4b)');
  assert.equal(plain(values.pcExFirst), '−16a + 2b');
  assert.equal(plain(values.pcExSecondSigned), '− 6a + 12b');
  assert.equal(plain(values.pcExOpen), '−16a + 2b − 6a + 12b');
  assert.equal(plain(values.pcExFactor2), '−3');
  assert.equal(plain(values.pcExRight), '−22a + 14b');
  assert.equal(plain(values.pcExCalc1), '2 × (−8a) = −16a');
  assert.equal(plain(values.pcExCalc4), '−3 × (−4b) = 12b');
  assert.equal(plain(values.pcExLetterA), 'a');
});

test('every try has two letters left and none is a problem of the task', () => {
  const homework = [
    '4(a + b) + 2(2a + b)',
    '2(3x − y) + 3(x + 2y)',
    '6(4x + y) − 7(x − 2y)',
    '3(5a − b) − 2(2a − 2b)',
  ];
  for (const numbers of manyTries()) {
    const values = polynomialCombinationValues(numbers);
    for (const [name, combination] of Object.entries(numbers)) {
      if (name === 'review') continue;
      assert.equal(combinationResult(combination).length, 2, name);
    }
    for (const [name, value] of Object.entries(values)) {
      if (name.endsWith('Title')) {
        assert.ok(!homework.includes(plain(value)), plain(value));
      }
    }
  }
});

test('the sign between the parentheses of each problem', () => {
  for (const { plus, minus, guided, alone } of manyTries()) {
    assert.ok(plus.second.factor[0] > 0);
    assert.ok(minus.second.factor[0] < 0);
    assert.ok(guided.second.factor[0] < 0);
    assert.ok(alone.second.factor[0] < 0);
  }
});

test('«alone» always leaves a 1, written without it', () => {
  for (const numbers of manyTries()) {
    const sizes = combinationResult(numbers.alone).map(([n]) => Math.abs(n));
    assert.ok(sizes.includes(1), sizes.join());
  }
});

test('combinationSteps checks each parenthesis, then the reduced result', () => {
  const numbers = polynomialCombinationNumbers((min) => min);
  const steps = combinationSteps(
    [{ step: 'first' }, { step: 'second' }, { step: 'conclusion' }],
    numbers,
    'minus',
  );
  assert.deepEqual(steps.parts, combinationParts(numbers.minus));
  assert.equal(steps.isProduct, true);
  assert.equal(steps.steps.length, 3);
});

test('the review is a division of exercise 1.9', () => {
  const numbers = polynomialCombinationNumbers((min) => min);
  const steps = combinationSteps([{ step: 'conclusion' }], numbers, 'review');
  assert.match(plain(steps.illustration.title), /÷ \(−\d\)$/);
  assert.equal(steps.parts.length, 2);
});
