import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { unlikeFractionNumbers } from '../../public/progress/js/unlike-fractions.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.18 (ADR 0140): the practices. Choose the l.c.m., multiply, and
// then solve as in 1.12, now with whole numbers
const exercise = CLASSES.find(({ id }) => id === 'g7-c062').exercises[1];
const [listing, first, second] = exercise.practiceTemplate ?? [];

// (1/2)x - 2 = (1/3)x  ->  3x - 12 = 2x  ->  x = 12
const numbers = { a: 2, b: 3, w: -2, s: 1, swapped: false };
// -(1/4)x = (1/6)x + 5  ->  -3x = 2x + 60  ->  -5x = 60  ->  x = -12
const swapped = { a: 6, b: 4, w: 5, s: -1, swapped: true };
// (1/3)x - 1 = (1/4)x  ->  4x - 12 = 3x  ->  x = 12, nothing to divide
const alone = { a: 3, b: 4, w: -1, s: 1, swapped: false };
// (1/3)x + 2 = (1/2)x  ->  2x + 12 = 3x  ->  -x = -12  ->  x = 12
const hidden = { a: 3, b: 2, w: 2, s: 1, swapped: false };

/** Fractions read as (2/3), without marks, labels or hard spaces. */
const plain = (text) =>
  String(text)
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(
      /<math><mfrac><mn[^>]*>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1/$2)',
    )
    .replace(/<[^>]*>/g, '')
    .replaceAll('\u00a0', ' ');
const fill = (template, step, values = numbers) =>
  fillTemplate(
    template,
    values,
    template.cases.findIndex((each) => each.step === step),
  );
const options = (question) => question.options.map(plain).sort();

test('first practice: each piece alone, then compare; second: less help', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['lcm', 'fraction-term', 'whole', 'solve', 'compare'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['lcm', 'multiply', 'solve', 'check'],
  );
});

test('lcm: asked on the plain equation, explained with the lists', () => {
  const question = fill(first, 'lcm');
  assert.equal(question.answer, '6');
  assert.deepEqual(options(question), ['12', '3', '6']);
  assert.match(plain(question.prompt), /\(1\/2\)x − 2 = \(1\/3\)x/);
  assert.match(plain(question.ifWrong), /2: 2, 4, 6.*3: 3, 6/);
  assert.match(question.ifWrong, /<mark>6<\/mark>/);
});

test('lcm: the product is explained when it is a wrong option', () => {
  const values = { a: 2, b: 4, w: 2, s: 1, swapped: false };
  assert.match(plain(fill(second, 'lcm', values).ifWrong), /Con 8 también/);
  assert.doesNotMatch(plain(fill(second, 'lcm').ifWrong), /también se quitan/);
});

test('fraction-term: divide by the bottom first', () => {
  const question = fill(first, 'fraction-term');
  assert.equal(plain(question.answer), '3x');
  assert.deepEqual(options(question), ['(6/12)x', '12x', '3x']);
  assert.match(plain(question.ifWrong), /6 ÷ 2 = 3\. .*queda 3x/);
  const [, marked] = question.prompt.match(/<mark[^>]*>(.*?)<\/mark>/);
  assert.equal(plain(marked), '(1/2)x');
  assert.match(question.prompt, /practice__arc">6\(/);
});

test('whole: forgotten or without its sign', () => {
  const question = fill(first, 'whole');
  assert.equal(question.answer, '−12');
  assert.deepEqual(options(question), ['12', '−12', '−2']);
});

test('solve: the notebook goes from the fractions to x', () => {
  const question = fill(first, 'solve');
  assert.equal(question.answer, '12');
  assert.deepEqual(question.notebook.map(plain), [
    '(1/2)x − 2 = (1/3)x',
    '6((1/2)x − 2) = 6((1/3)x)',
    '3x − 12 = 2x',
    '3x − 2x = 12',
    'x = 12',
  ]);
  assert.match(question.notebook[1], /el m\.c\.m\. de 2 y 3/);
});

test('solve: swapped sides, a negative joined number', () => {
  const question = fill(second, 'solve', swapped);
  assert.equal(question.answer, '−12');
  assert.deepEqual(question.notebook.map(plain).slice(2), [
    '−3x = 2x + 60',
    '−3x − 2x = 60',
    '−5x = 60',
    'x = 60 ÷ (−5)',
    'x = −12',
  ]);
});

test('solve: −x is shown as −1x before dividing', () => {
  const question = fill(second, 'solve', hidden);
  assert.equal(question.answer, '12');
  assert.match(plain(question.notebook.join('|')), /−x = −?12.*−1x/);
});

test('compare: both ways of the example, one above the other', () => {
  const question = fill(first, 'compare');
  assert.equal(question.answer, 'Con las fracciones');
  assert.deepEqual(options(question), ['Con el m.c.m.', 'Con las fracciones']);
  assert.match(plain(question.prompt), /3x \+ 2x = 30.*5x = 30.*x = 6/);
  assert.match(plain(question.prompt), /\(1\/2\)x \+ \(1\/3\)x = 5.*x = 6/);
});

test('multiply: the whole number or one side forgotten', () => {
  const question = fill(second, 'multiply', swapped);
  assert.equal(plain(question.answer), '−3x = 2x + 60');
  assert.deepEqual(options(question), [
    '−(1/4)x = 2x + 60',
    '−3x = 2x + 5',
    '−3x = 2x + 60',
  ]);
});

test('check: the side without the whole number is asked', () => {
  const question = fill(second, 'check', swapped);
  // x = -12 in (1/6)x + 5 gives 3; -(1/4)(-12) is 3 too
  assert.equal(question.answer, '3');
  assert.deepEqual(options(question), ['3', '48', '−3']);
});

test('no blank, no broken expression and no repeated option', () => {
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  let state = 3;
  const random = (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
  const cases = [
    [first, numbers],
    [first, alone],
    [second, swapped],
    [second, hidden],
    ...Array.from({ length: 100 }, () => [
      first,
      unlikeFractionNumbers(random),
    ]),
    ...Array.from({ length: 200 }, () => [
      second,
      unlikeFractionNumbers(random, { anySide: true }),
    ]),
  ];
  for (const [template, values] of cases) {
    template.cases.forEach(({ step }, index) => {
      const question = fillTemplate(template, values, index);
      const texts = [
        question.prompt,
        question.ask,
        question.hint,
        question.ifWrong,
        question.ifRight,
        question.solution,
        ...(question.options ?? []),
        ...(question.notebook ?? []),
      ];
      const shown = `${step} ${JSON.stringify(values)}`;
      for (const text of texts) {
        const visible = String(text).replace(/<[^>]*>/g, '');
        assert.doesNotMatch(visible, breakable, shown);
        assert.doesNotMatch(visible, /\{|undefined|NaN/, shown);
      }
      const size = step === 'compare' ? 2 : 3;
      assert.equal(new Set(question.options).size, size, shown);
      assert.ok(question.options.includes(question.answer), shown);
    });
  }
});

// ADR 0141: a first practice to find the l.c.m. with lists of multiples

test('lists practice: each list alone, then the common numbers', () => {
  assert.deepEqual(
    exercise.practiceTemplate?.map(({ part }) => part ?? 1),
    [1, 2, 3],
  );
  assert.deepEqual(
    listing.cases.map(({ step }) => step),
    ['multiples-a', 'multiples-b', 'common'],
  );
});

test('each list is asked for its number', () => {
  const pair = { a: 2, b: 3 };
  const smaller = fill(listing, 'multiples-a', pair);
  assert.match(plain(smaller.prompt), /múltiplos de 2\./);
  assert.equal(plain(smaller.answer), '2, 4, 6, 8, 10, 12');
  assert.deepEqual(options(smaller), [
    '2, 3, 4, 5, 6, 7',
    '2, 4, 6, 8, 10, 12',
    '2, 4, 8, 16, 32, 64',
  ]);
  const larger = fill(listing, 'multiples-b', pair);
  assert.equal(plain(larger.answer), '3, 6, 9, 12, 15, 18');
});

test('common: both lists on screen, the repeated ones marked afterwards', () => {
  const question = fill(listing, 'common', { a: 2, b: 3 });
  assert.match(plain(question.prompt), /2: 2, 4, 6.*3: 3, 6, 9/);
  assert.doesNotMatch(question.prompt, /<mark/);
  assert.equal(plain(question.answer), '6 y 12');
  assert.deepEqual(options(question), ['12 y 18', '2 y 3', '6 y 12']);
  assert.match(question.ifWrong, /<mark>6<\/mark>.*<mark>12<\/mark>/);
  assert.match(plain(question.ifRight), /6, es el m\.c\.m\. de 2 y 3/);
});

test('lists practice: no blank, three options, for every pair', () => {
  const pairs = [
    [2, 3],
    [2, 4],
    [2, 5],
    [2, 6],
    [3, 4],
    [3, 6],
    [4, 6],
  ];
  for (const [a, b] of pairs) {
    listing.cases.forEach((_, index) => {
      const question = fillTemplate(listing, { a, b }, index);
      for (const text of [
        question.prompt,
        question.ask,
        question.hint,
        question.ifWrong,
        question.ifRight,
        question.solution,
        ...question.options,
      ]) {
        assert.doesNotMatch(String(text), /\{|undefined|NaN/, `${a},${b}`);
      }
      assert.equal(new Set(question.options).size, 3, `${a},${b}`);
      assert.ok(question.options.includes(question.answer));
    });
  }
});

test('lcm: the lists are in sight at first, not in the next practice', () => {
  const values = { a: 4, b: 6, w: -3, s: 1, swapped: false };
  const helped = fill(first, 'lcm', values);
  assert.match(plain(helped.prompt), /4: 4, 8, 12.*6: 6, 12, 18/);
  assert.doesNotMatch(helped.prompt, /<mark/);
  assert.doesNotMatch(plain(fill(second, 'lcm', values).prompt), /4: 4, 8/);
});
