// Exercise 1.11 (8th grade): polynomials over numbers, added or subtracted.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeTerms } from '../../public/progress/js/polynomial-sums.js';
import {
  DOWN,
  checkCommon,
  checkFraction,
  fractionCommon,
  fractionParts,
  fractionResult,
  fractionSteps,
  polynomialFractionNumbers,
  polynomialFractionValues,
  writeFraction,
} from '../../public/progress/js/polynomial-fractions.js';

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
  return picks.map((pick) => polynomialFractionNumbers(pick));
}

/** The text a pupil reads: no tags, plain spaces. */
const plain = (text) =>
  String(text)
    .replace(/<[^>]+>/g, '')
    .replace(/\u00a0/g, ' ');

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

/** The example of the Teacher's Guide: (3x + 2y)/2 − (2x − y)/3. */
const guide = {
  first: {
    terms: [
      [3, 'x'],
      [2, 'y'],
    ],
    bottom: 2,
  },
  second: {
    terms: [
      [2, 'x'],
      [-1, 'y'],
    ],
    bottom: 3,
  },
  sign: -1,
};

test('fractionCommon is the least common multiple of the bottoms', () => {
  assert.equal(fractionCommon(guide), 6);
});

test('fractionParts multiplies each top by what its bottom needs', () => {
  // 3(3x + 2y) and −2(2x − y)
  assert.deepEqual(fractionParts(guide), [
    [
      [9, 'x'],
      [6, 'y'],
    ],
    [
      [-4, 'x'],
      [2, 'y'],
    ],
  ]);
});

test('fractionResult reduces the top: (5x + 8y)/6', () => {
  assert.deepEqual(fractionResult(guide), [
    [5, 'x'],
    [8, 'y'],
  ]);
});

test('the guide example, written line by line', () => {
  const values = polynomialFractionValues({
    ...polynomialFractionNumbers((min) => min),
    example: guide,
  });
  assert.equal(plain(values.pfExCommon), '6');
  assert.equal(plain(values.pfExFactor2), '−2');
  assert.equal(plain(values.pfExOpenTop), '9x + 6y − 4x + 2y');
  assert.equal(plain(values.pfExRightTop), '5x + 8y');
  // MathML: the bar is the tag, the text is top then bottom
  assert.equal(plain(values.pfExRight), '5x+8y6');
  assert.equal(plain(values.pfExOne), '3(3x+2y)−2(2x−y)6');
  // The l.c.m. as in 7th grade: list, mark the common ones, take the smallest
  assert.equal(
    values.pfExList1,
    '2:\u00a02,\u00a04,\u00a0<mark>6</mark>,\u00a08,\u00a010,\u00a0<mark>12</mark>',
  );
  assert.equal(plain(values.pfExList2), '3: 3, 6, 9, 12, 15, 18');
  assert.doesNotMatch(String(values.pfExLists), /<mark>/);
  // Divide the l.c.m. by the bottom; that number goes on top
  assert.equal(plain(values.pfExDivide1), '6 ÷ 2 = 3');
  assert.equal(plain(values.pfExWider2), '2x−y3 = 2(2x−y)6');
});

test('six multiples always reach a common one', () => {
  for (const numbers of manyTries()) {
    for (const name of ['example', 'plus', 'minus', 'less', 'alone']) {
      const values = polynomialFractionValues(numbers);
      const prefix = {
        example: 'pfEx',
        plus: 'pfPlus',
        minus: 'pfMinus',
        less: 'pfLess',
        alone: 'pfAlone',
      }[name];
      assert.match(String(values[`${prefix}List1`]), /<mark>/, name);
    }
  }
});

test('every try ends in two letters, over a bottom it cannot be simplified by', () => {
  for (const numbers of manyTries()) {
    for (const name of ['example', 'same', 'plus', 'minus', 'less', 'alone']) {
      const problem = numbers[name];
      const result = fractionResult(problem);
      assert.equal(result.length, 2, name);
      const [[a], [b]] = result;
      assert.equal(
        gcd(gcd(Math.abs(a), Math.abs(b)), fractionCommon(problem)),
        1,
        name,
      );
    }
  }
});

test('the signs of each problem, as the plan says', () => {
  for (const numbers of manyTries()) {
    assert.equal(numbers.plus.sign, 1);
    for (const name of ['example', 'same', 'minus', 'less', 'alone']) {
      assert.equal(numbers[name].sign, -1, name);
    }
    assert.equal(numbers.same.first.bottom, numbers.same.second.bottom);
    // The worked example, like the guide's, ends with a positive first term
    assert.ok(fractionResult(numbers.example)[0][0] > 0);
  }
});

test('no problem is one of the homework or of the guide', () => {
  const homework = [
    'x + 5y2 + 4x − 3y5',
    'x + 2y3 − 2x − y2',
    '3x + 2y2 − 2x − y3',
    '2a + 2b3 + a + b4',
    'a − b2 − 2a + b3',
  ].map((text) => text.replaceAll(' ', ''));
  for (const numbers of manyTries()) {
    const values = polynomialFractionValues(numbers);
    for (const [name, value] of Object.entries(values)) {
      if (!name.endsWith('Title')) continue;
      assert.ok(!homework.includes(plain(value).replaceAll(' ', '')), name);
    }
  }
});

test('the bottoms are small, so the m.c.m. is not another problem', () => {
  for (const numbers of manyTries()) {
    for (const name of ['example', 'plus', 'minus', 'less', 'alone']) {
      assert.ok(fractionCommon(numbers[name]) <= 20, name);
    }
  }
});

test('fractionSteps: the m.c.m., each top, then the reduced top', () => {
  const numbers = polynomialFractionNumbers((min) => min);
  const steps = fractionSteps(
    [
      { step: 'common' },
      { step: 'first' },
      { step: 'second' },
      { step: 'conclusion' },
    ],
    numbers,
    'minus',
  );
  assert.deepEqual(steps.parts, fractionParts(numbers.minus));
  assert.equal(steps.common, fractionCommon(numbers.minus));
  assert.equal(steps.isProduct, true);
  assert.equal(steps.steps.length, 4);
});

test('checkCommon: the m.c.m., and adding the bottoms has its own name', () => {
  assert.equal(checkCommon([1, 2], 12, [3, 4]), 'right');
  assert.equal(checkCommon([7], 12, [3, 4]), 'added');
  assert.equal(checkCommon([2, 4], 12, [3, 4]), 'number');
  assert.equal(checkCommon(['x'], 12, [3, 4]), 'letter');
});

test('a top times 1 is written without the 1', () => {
  const values = polynomialFractionValues(
    polynomialFractionNumbers((min) => min),
  );
  assert.doesNotMatch(plain(values.pfSameOne), /^1\(/);
  assert.match(plain(values.pfSameOne), /^\(.+\)−\(.+\)\d$/);
});

test('fractionSteps: «convert» asks only for the new top', () => {
  const numbers = polynomialFractionNumbers((min) => min);
  const { top, times } = numbers.convert;
  const steps = fractionSteps([{ step: 'first' }], numbers, 'convert');
  assert.deepEqual(steps.parts, [
    top.terms.map(([n, letter]) => [n * times, letter]),
  ]);
});

test('the review is a problem of exercise 1.10', () => {
  const numbers = polynomialFractionNumbers((min) => min);
  const steps = fractionSteps([{ step: 'conclusion' }], numbers, 'review');
  assert.match(plain(steps.illustration.title), /^\d\(.+\) − \d\(.+\)$/);
  assert.equal(steps.parts.length, 2);
});

test('each step writes in its place: the m.c.m. below, the tops above', () => {
  const numbers = polynomialFractionNumbers((min) => min);
  const steps = fractionSteps(
    ['common', 'first', 'second', 'conclusion'].map((step) => ({ step })),
    numbers,
    'minus',
  );
  const places = steps.steps.map(({ fraction }) => fraction);
  const common = fractionCommon(numbers.minus);
  assert.deepEqual(places[0], { slot: 'bottom' });
  assert.deepEqual(places[1], { slot: 'top', bottom: common });
  // The second top goes after the first, already written above
  assert.equal(places[2].top, writeTerms(fractionParts(numbers.minus)[0]));
  assert.deepEqual(places[3], { slot: 'top', bottom: common });
});

test('the whole fraction has a key to go down', () => {
  const numbers = polynomialFractionNumbers((min) => min);
  const [whole] = fractionSteps([{ step: 'whole' }], numbers, 'alone').steps;
  assert.deepEqual(whole.fraction, { slot: 'both' });
  assert.equal(whole.keys.flat().filter((key) => key === DOWN).length, 1);
});

test('writeFraction: the place being typed is marked', () => {
  const below = writeFraction({ slot: 'bottom' }, [1, 2]);
  assert.match(below, /slot--empty"><\/span>.*slot--active">12</);
  const above = writeFraction({ slot: 'top', top: '8x + 2y', bottom: 12 }, [
    '−',
    3,
    'x',
  ]);
  assert.equal(plain(above), '8x + 2y − 3x12');
  assert.match(above, /slot--active">8x/);
  const whole = writeFraction({ slot: 'both' }, [5, 'x', DOWN, 1]);
  assert.match(whole, /slot">5<i>x<\/i><\/span>.*slot--active">1</);
  assert.doesNotMatch(
    writeFraction({ slot: 'both' }, [5, 'x'], true),
    /active/,
  );
});

test('checkFraction: says whether the top or the bottom is wrong', () => {
  const terms = [
    [8, 'x'],
    [-3, 'x'],
    [-4, 'y'],
    [3, 'y'],
  ];
  const fraction = (text) =>
    [...text].map((key) => (/\d/.test(key) ? Number(key) : key));
  assert.equal(checkFraction(fraction('5x−y↓12'), terms, 12, [3, 4]), 'right');
  assert.equal(checkFraction(fraction('5x−y'), terms, 12, [3, 4]), 'noBottom');
  assert.equal(checkFraction(fraction('5x−y↓'), terms, 12, [3, 4]), 'noBottom');
  assert.equal(checkFraction(fraction('5x−y↓7'), terms, 12, [3, 4]), 'added');
  assert.equal(checkFraction(fraction('5x−y↓24'), terms, 12, [3, 4]), 'bottom');
  assert.equal(checkFraction(fraction('5x+y↓12'), terms, 12, [3, 4]), 'sign');
});
