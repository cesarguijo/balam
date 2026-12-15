import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import {
  fractionAndNumberNumbers,
  twoFractionsNumbers,
} from '../../public/progress/js/several-fractions.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.20 (ADR 0143): the l.c.m. multiplies every term
const exercise = CLASSES.find(({ id }) => id === 'g7-c063').exercises[1];
const [first, second] = exercise.practiceTemplate ?? [];

// Item c of the guide: x/2 − 4 = (x − 6)/3  ->  3x − 24 = 2x − 12  ->  x = 12
const itemC = {
  shape: 'fraction-and-number',
  a: 2,
  b: 3,
  p: 1,
  n: -4,
  r: 1,
  s: -6,
};
// Item a: (x + 4)/7 + (x − 8)/2 = 3  ->  9x − 48 = 42  ->  x = 10
const itemA = {
  shape: 'two-fractions',
  a: 7,
  b: 2,
  p: 1,
  q: 4,
  r: 1,
  s: -8,
  n: 3,
};

/** Fractions read as (top)/bottom, without marks, labels or hard spaces. */
const plain = (text) =>
  String(text)
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(
      /<math><mfrac><mrow>(.*?)<\/mrow><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1)/$2',
    )
    .replace(/<br>/g, ' | ')
    .replace(/<[^>]*>/g, '')
    .replaceAll(' ', ' ');
const fill = (template, step, values) =>
  fillTemplate(
    template,
    values,
    template.cases.findIndex((each) => each.step === step),
  );

test('the exercise has two practices; the second has less help', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['lcm', 'which-terms', 'whole', 'multiply', 'solve'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['lcm', 'multiply', 'join', 'solve', 'check'],
  );
  assert.equal(second.part, 2);
  assert.ok(exercise.notebookExample.length > 0);
});

test('lcm: no lists in the question; a mistake shows them marked', () => {
  const question = fill(first, 'lcm', itemC);
  assert.equal(question.answer, '6');
  assert.doesNotMatch(plain(question.prompt), /múltiplos|2: 2, 4/);
  assert.match(question.ifWrong, /<mark>6<\/mark>/);
});

test('which terms: the number alone has the outline; every term is right', () => {
  const question = fill(first, 'which-terms', itemC);
  assert.equal(question.answer, 'Todos, en los dos lados');
  assert.deepEqual([...question.options].sort(), [
    'Solo las fracciones',
    'Solo los del lado izquierdo',
    'Todos, en los dos lados',
  ]);
  assert.match(question.ask, /¿Qué términos multiplicas por 6\?/);
  assert.match(question.prompt, /<mark class="practice__focus">4<\/mark>/);
  assert.match(
    plain(question.ifRight),
    /Cada término recibe su × 6, también el 4/,
  );
  assert.match(plain(question.ifWrong), /también el 4.*la igualdad se rompe/);
});

test('whole: 6 × (−4), the minus kept', () => {
  const question = fill(first, 'whole', itemC);
  assert.equal(question.answer, '−24');
  assert.deepEqual([...question.options].sort(), ['24', '−24', '−4']);
  assert.match(plain(question.ask), /6 × \(−4\)/);
});

test('multiply, first practice: all terms, the number alone too', () => {
  const question = fill(first, 'multiply', itemC);
  assert.equal(plain(question.answer), '3x − 24 = 2x − 12');
  assert.deepEqual(question.options.map(plain).sort(), [
    '3x − 24 = 2x − 12',
    '3x − 24 = 2x − 6',
    '3x − 4 = 2x − 12',
  ]);
  assert.match(plain(question.ifWrong), /x × 3 − 4 × 6 = \(x − 6\) × 2/);
  assert.deepEqual(question.notebook.length, 2);
});

test('solve, first practice: moves, joins and divides', () => {
  const question = fill(first, 'solve', itemC);
  assert.equal(question.answer, '12');
  assert.deepEqual(question.notebook.map(plain), [
    '(x)/2 − 4 = (x−6)/3',
    '6 × (x)/2 − 6 × 4 = 6 × (x−6)/3',
    'x × 3 − 4 × 6 = (x − 6) × 2',
    '3x − 24 = 2x − 12',
    '3x − 2x = −12 + 24',
    'x = 12',
  ]);
});

test('multiply, second practice: parentheses, and the number multiplied', () => {
  const question = fill(second, 'multiply', itemA);
  assert.equal(plain(question.answer), '(x + 4) × 2 + (x − 8) × 7 = 42');
  assert.ok(
    question.options.some((o) => plain(o) === '(x + 4) × 2 + (x − 8) × 7 = 3'),
  );
  assert.ok(
    question.options.some(
      (o) => plain(o) === '(x + 4) × 14 + (x − 8) × 14 = 42',
    ),
  );
});

test('join: parentheses off and like terms together on each side', () => {
  const question = fill(second, 'join', itemA);
  assert.equal(plain(question.answer), '9x − 48 = 42');
  assert.match(plain(question.prompt), /Quita los paréntesis y junta/);
  assert.match(plain(question.ifWrong), /2x \+ 8 \+ 7x − 56 = 42/);
});

test('solve, second practice: one x term, the number crosses', () => {
  const question = fill(second, 'solve', itemA);
  assert.equal(question.answer, '10');
  assert.match(plain(question.ifWrong), /9x = 42 \+ 48/);
  assert.match(plain(question.ifWrong), /x = 90 ÷ 9 = 10/);
});

test('check: the second term is worked out; the two add to the other side', () => {
  const question = fill(second, 'check', itemA);
  assert.equal(question.answer, '1');
  assert.deepEqual([...question.options].sort(), ['1', '2', '−1']);
  assert.match(
    plain(question.prompt),
    /primer término es \(10\+4\)\/7, que da 2/,
  );
  assert.match(plain(question.ask), /\(10−8\)\/2/);
  assert.match(plain(question.ifRight), /2 ÷ 2 = 1.*2 \+ 1 = 3/);
});

test('no blank, no broken expression and no repeated option', () => {
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  let state = 5;
  const random = (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
  const cases = [
    [first, itemC],
    [second, itemA],
    ...Array.from({ length: 300 }, () => [
      first,
      fractionAndNumberNumbers(random),
    ]),
    ...Array.from({ length: 300 }, () => [second, twoFractionsNumbers(random)]),
  ];
  for (const [template, values] of cases) {
    template.cases.forEach(({ step }, index) => {
      const question = fillTemplate(template, values, index);
      const shown = `${step} ${JSON.stringify(values)}`;
      for (const text of [
        question.prompt,
        question.ask,
        question.hint,
        question.ifWrong,
        question.ifRight,
        question.solution,
        ...(question.options ?? []),
        ...(question.notebook ?? []),
      ]) {
        const visible = String(text).replace(/<[^>]*>/g, '');
        assert.doesNotMatch(visible, breakable, shown);
        assert.doesNotMatch(visible, /\{|undefined|NaN/, shown);
      }
      assert.equal(new Set(question.options).size, 3, shown);
      assert.ok(question.options.includes(question.answer), shown);
    });
  }
});
