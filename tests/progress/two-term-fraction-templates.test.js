import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { twoTermNumbers } from '../../public/progress/js/two-term-fractions.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.19 (ADR 0142): a fraction on each side, two terms on top
const exercise = CLASSES.find(({ id }) => id === 'g7-c063').exercises[0];
const [first, second] = exercise.practiceTemplate ?? [];

// Example 1.21: (x − 2)/3 = (x + 4)/6  ->  2x − 4 = x + 4  ->  x = 8
const example = { a: 3, b: 6, p: 1, q: -2, r: 1, s: 4 };

/** Fractions read as (top)/bottom, without marks, labels or hard spaces. */
const plain = (text) =>
  String(text)
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(
      /<math><mfrac><mrow>(.*?)<\/mrow><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1)/$2',
    )
    .replace(
      /<math><mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac><\/math>/g,
      '($1/$2)',
    )
    .replace(/<br>/g, ' | ')
    .replace(/<[^>]*>/g, '')
    .replaceAll('\u00a0', ' ');
const fill = (template, step, values = example) =>
  fillTemplate(
    template,
    values,
    template.cases.findIndex((each) => each.step === step),
  );

test('first practice: each piece alone; second: less help', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['lcm', 'simplify', 'expand', 'solve'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['lcm', 'needs-parenthesis', 'multiply', 'solve', 'check'],
  );
});

test('lcm: lists in sight at first, not later; marked after a mistake', () => {
  const helped = fill(first, 'lcm');
  assert.equal(helped.answer, '6');
  assert.match(plain(helped.prompt), /\(x−2\)\/3 = \(x\+4\)\/6/);
  assert.match(plain(helped.prompt), /3: 3, 6, 9.*6: 6, 12, 18/);
  assert.doesNotMatch(helped.prompt, /<mark/);
  assert.match(helped.ifWrong, /<mark>6<\/mark>/);
  assert.doesNotMatch(plain(fill(second, 'lcm').prompt), /3: 3, 6, 9/);
});

test('lcm feedback: the sentence ends, then one list per line', () => {
  const question = fill(first, 'lcm');
  for (const text of [question.ifRight, question.ifWrong, question.solution]) {
    assert.match(
      plain(text),
      /6\.\s*Múltiplos de 3: 3, 6 \| Múltiplos de 6: 6/,
    );
  }
});

test('simplify: amber on the l.c.m., outline on the fraction', () => {
  const question = fill(first, 'simplify');
  assert.match(question.prompt, /<mark>6<\/mark>/);
  assert.match(question.prompt, /<mark class="practice__focus"><math>/);
  assert.equal(plain(question.answer), '(x − 2) × 2');
  assert.match(plain(question.ifRight), /6 ÷ 3 = 2\..*agrupaba x − 2/);
  assert.match(plain(question.ifRight), /6 ÷ 6 = 1: queda x \+ 4\./);
});

test('expand: each term, with its sign', () => {
  const question = fill(first, 'expand');
  assert.equal(plain(question.answer), '2x − 4');
  assert.match(plain(question.ifWrong), /2 × x = 2x y 2 × \(−2\) = −4/);
});

test('needs-parenthesis: both expressions, one above the other', () => {
  const question = fill(second, 'needs-parenthesis');
  assert.match(plain(question.prompt), /6 × \(1\/3\)x \| 6 × \(x−2\)\/3/);
  assert.equal(plain(question.answer), '6 × (x−2)/3');
  assert.ok(question.options.includes('Las dos'));
});

test('multiply: explained with the parentheses', () => {
  const question = fill(second, 'multiply');
  assert.equal(plain(question.answer), '2x − 4 = x + 4');
  assert.match(plain(question.ifWrong), /\(x − 2\) × 2 = \(x \+ 4\) × 1/);
});

test('solve: the notebook goes as the guide, line by line', () => {
  const question = fill(first, 'solve');
  assert.equal(question.answer, '8');
  assert.deepEqual(question.notebook.map(plain), [
    '(x−2)/3 = (x+4)/6',
    '6 × (x−2)/3 = 6 × (x+4)/6',
    '(x − 2) × 2 = (x + 4) × 1',
    '2x − 4 = x + 4',
    '2x − x = 4 + 4',
    'x = 8',
  ]);
});

test('check: the other side is worked out', () => {
  const question = fill(second, 'check');
  assert.equal(question.answer, '2');
  assert.deepEqual([...question.options].sort(), ['12', '2', '−2']);
  assert.match(plain(question.prompt), /izquierdo es \(8−2\)\/3, que da 2/);
  assert.match(plain(question.ask), /\(8\+4\)\/6/);
  assert.match(plain(question.ifRight), /12 ÷ 6 = 2/);
});

test('no blank, no broken expression and no repeated option', () => {
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  let state = 3;
  const random = (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
  const cases = [
    [first, example],
    ...Array.from({ length: 200 }, () => [first, twoTermNumbers(random)]),
    ...Array.from({ length: 400 }, () => [
      second,
      twoTermNumbers(random, { anySide: true }),
    ]),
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
