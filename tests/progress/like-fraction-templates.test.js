import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { likeFractionNumbers } from '../../public/progress/js/like-fractions.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.17 (ADR 0139): the practices. Each new piece alone (join the
// fractions, divide by 1/d), then the steps of 1.12 with less help
const exercise = CLASSES.find(({ id }) => id === 'g7-c062').exercises[0];
const [first, second] = exercise.practiceTemplate ?? [];

// (2/5)x = (1/5)x − 4  ->  (1/5)x = −4  ->  x = −20
const kindA = { a: 2, b: 1, d: 5, w: -4 };
// (1/4)x − 2/7 = 5/7  ->  (1/4)x = 1  ->  x = 4
const kindB = { d: 4, q: 7, p: -2, r: 5 };

/** Fractions read as (2/3), without marks, labels or hard spaces. */
const plain = (text) =>
  String(text)
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(
      /<math><mfrac><mn[^>]*>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1/$2)',
    )
    .replace(/<[^>]*>/g, '')
    .replaceAll(' ', ' ');
const fill = (template, step, numbers = kindA) =>
  fillTemplate(
    template,
    numbers,
    template.cases.findIndex((each) => each.step === step),
  );

test('first practice: each new piece alone, then the whole; second: 1.12', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['join-fractions', 'divide-fraction', 'solve'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['move', 'join', 'divide', 'check'],
  );
});

test('join-fractions: tops subtracted, the bottom stays, said in words', () => {
  const question = fill(first, 'join-fractions');
  assert.equal(plain(question.answer), '(1/5)x');
  assert.match(plain(question.prompt), /\(2\/5\)x − \(1\/5\)x/);
  assert.match(plain(question.ifWrong), /2 quintos − 1 quinto = 1 quinto/);
});

test('divide-fraction: dividing by 1/5 is multiplying by 5, then checked', () => {
  const question = fill(first, 'divide-fraction');
  assert.equal(plain(question.answer), 'x = −20');
  assert.match(plain(question.ifWrong), /x = −4 × 5 = −20/);
  assert.match(plain(question.ifWrong), /\(1\/5\) × \(−20\) = −4/);
});

test('solve: the notebook marks the joined top, the ÷ and the 1/5', () => {
  const { answer, notebook } = fill(first, 'solve');
  assert.equal(plain(answer), '−20');
  assert.deepEqual(notebook.map(plain), [
    '(2/5)x = (1/5)x − 4',
    '(2/5)x − (1/5)x = −4',
    '(1/5)x = −4',
    'x = −4 ÷ (1/5)',
    'x = −4 × 5',
    'x = −20',
  ]);
  assert.match(notebook[1], /<mark class="notebook__sign">−<\/mark>/);
  assert.match(notebook[2], /<mn class="notebook__top">1<\/mn>/);
  assert.match(
    notebook[2].replaceAll('\u00a0', ' '),
    /Juntar: 2 quintos − 1 quinto = 1 quinto/,
  );
  assert.match(notebook[3], /<mark>÷<\/mark>/);
  assert.match(notebook[4], /<mark class="notebook__sign">5<\/mark>/);
});

test('kind B: the numbers join to 1, and the check gives 5/7', () => {
  assert.equal(plain(fill(second, 'move', kindB).answer), '(1/4)x = (5/7) + (2/7)');
  const join = fill(second, 'join', kindB);
  assert.equal(plain(join.answer), '(1/4)x = 1');
  assert.match(plain(join.ifRight), /5 séptimos \+ 2 séptimos = 7 séptimos = 1/);
  assert.equal(plain(fill(second, 'divide', kindB).answer), 'x = 4');
  const check = fill(second, 'check', kindB);
  assert.equal(plain(check.answer), '(5/7)');
  assert.match(plain(check.ask), /\(1\/4\) × 4 − \(2\/7\)/);
  assert.match(plain(check.ifWrong), /1 − \(2\/7\) = \(7\/7\) − \(2\/7\) = \(5\/7\)/);
});

test('kind A check: the right side is worked out, the left one asked', () => {
  const question = fill(second, 'check');
  assert.equal(plain(question.answer), '−8');
  assert.match(plain(question.prompt), /\(1\/5\) × \(−20\) − 4 = −8/);
  assert.match(plain(question.ifWrong), /2 × \(−20\) ÷ 5 = −8/);
});

test('no blank is left and no expression can break in two', () => {
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  let state = 3;
  const random = (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
  const cases = [
    [first, kindA],
    [second, kindA],
    [second, kindB],
    [second, { d: 6, q: 5, p: 1, r: -4 }],
    ...Array.from({ length: 40 }, () => [
      second,
      likeFractionNumbers(random, { anyKind: true }),
    ]),
  ];
  for (const [template, values] of cases) {
    template.cases.forEach((_, index) => {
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
      for (const text of texts) {
        const visible = String(text).replace(/<[^>]*>/g, '');
        assert.doesNotMatch(visible, breakable, JSON.stringify(values));
        assert.doesNotMatch(visible, /\{|undefined|NaN/, JSON.stringify(values));
      }
      assert.equal(new Set(question.options).size, 3, JSON.stringify(values));
      assert.ok(question.options.includes(question.answer));
    });
  }
});
