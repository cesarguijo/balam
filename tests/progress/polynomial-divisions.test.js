import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  divisionSteps,
  polynomialDivisionNumbers,
  polynomialDivisionValues,
  quotientTerms,
  reciprocal,
} from '../../public/progress/js/polynomial-divisions.js';

const low = (min) => min;
const high = (min, max) => max;

test('reciprocal flips the number and keeps its sign', () => {
  assert.deepEqual(reciprocal([2, 1]), [1, 2]);
  assert.deepEqual(reciprocal([-5, 1]), [-1, 5]);
  assert.deepEqual(reciprocal([3, 2]), [2, 3]);
});

test('quotientTerms divides every term, as in the book', () => {
  const terms = [
    [-8, 'x'],
    [6, 'y'],
  ];
  assert.deepEqual(quotientTerms({ divisor: [2, 1], terms }), [
    [-4, 'x'],
    [3, 'y'],
  ]);
});

test('dividing by a negative changes both signs', () => {
  const terms = [
    [5, 'a'],
    [-15, 'b'],
  ];
  assert.deepEqual(quotientTerms({ divisor: [-5, 1], terms }), [
    [-1, 'a'],
    [3, 'b'],
  ]);
});

test('dividing by a fraction multiplies by the fraction flipped', () => {
  const terms = [
    [12, 'x'],
    [-9, 'y'],
  ];
  assert.deepEqual(quotientTerms({ divisor: [3, 2], terms }), [
    [8, 'x'],
    [-6, 'y'],
  ]);
});

test('every problem divides exactly and avoids the task divisors', () => {
  [low, high].forEach((random) => {
    const numbers = polynomialDivisionNumbers(random);
    const divisions = [
      numbers.example,
      numbers.exampleFraction,
      numbers.positive,
      numbers.negative,
      numbers.fraction,
      numbers.alone,
    ];
    divisions.forEach((division) => {
      quotientTerms(division).forEach(([n]) => {
        assert.ok(Number.isInteger(n) && n !== 0);
      });
      const [top, bottom] = division.divisor;
      assert.ok(!(top === 2 && bottom === 1));
      assert.ok(!(top === -5 && bottom === 1));
      assert.ok(!(top === 3 && bottom === 2));
    });
  });
});

test('the solved fraction example is not the fraction asked after it', () => {
  [low, high].forEach((random) => {
    const { exampleFraction, fraction } = polynomialDivisionNumbers(random);
    assert.notDeepEqual(exampleFraction.divisor, fraction.divisor);
  });
});

test('the negative problem can end in −a, to practise not writing −1a', () => {
  const { negative } = polynomialDivisionNumbers(low);
  assert.equal(quotientTerms(negative)[0][0], -1);
});

test('polynomialDivisionValues writes the expressions of each problem', () => {
  const values = polynomialDivisionValues(polynomialDivisionNumbers(low));
  Object.values(values).forEach((value) =>
    assert.doesNotMatch(String(value), /undefined|NaN/),
  );
});

test('the division and its product are written as in the book', () => {
  const numbers = polynomialDivisionNumbers(low);
  numbers.positive = {
    divisor: [3, 1],
    terms: [
      [-9, 'x'],
      [6, 'y'],
    ],
  };
  const values = polynomialDivisionValues(numbers);
  const third = '<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>';
  assert.equal(values.pdPosDivision, '(−9<i>x</i>\u00a0+\u00a06<i>y</i>)\u00a0÷\u00a03');
  assert.equal(values.pdPosAsProduct, `(−9<i>x</i>\u00a0+\u00a06<i>y</i>)\u00a0×\u00a0${third}`);
  assert.equal(values.pdPosTimesOne, `(−9<i>x</i>)\u00a0×\u00a0${third}`);
  assert.equal(values.pdPosRight, '−3<i>x</i>\u00a0+\u00a02<i>y</i>');
});

test('divisionSteps asks each product and then the whole answer', () => {
  const numbers = polynomialDivisionNumbers(low);
  const texts = [{ step: 'first' }, { step: 'second' }, { step: 'conclusion' }];
  const steps = divisionSteps(texts, numbers, 'positive');
  assert.deepEqual(
    steps.parts,
    quotientTerms(numbers.positive).map((term) => [term]),
  );
  assert.equal(steps.isProduct, true);
  assert.equal(steps.steps.length, 3);
});

test('the review is a product of exercise 1.8, typed whole', () => {
  const numbers = polynomialDivisionNumbers(low);
  const steps = divisionSteps([{ step: 'conclusion' }], numbers, 'review');
  assert.equal(steps.parts.length, 1);
  assert.equal(steps.parts[0].length, 2);
});
