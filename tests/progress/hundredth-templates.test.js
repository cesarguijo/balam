import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.16 (ADR 0138): the practices. Count the digits after the point,
// choose 10 or 100, and then solve as in 1.15
const exercise = CLASSES.find(({ id }) => id === 'g7-c061').exercises[1];
const [first, second] = exercise.practiceTemplate ?? [];

// 0.4x + 0.95 = 0.25x + 2  ->  40x + 95 = 25x + 200  ->  x = 7
const numbers = { t: 4, d: 95, h: 25, w: 2, tenthRight: false };
// 0.25x - 1 = 0.4x + 0.05  ->  x = -7
const swapped = { t: 4, d: 5, h: 25, w: -1, tenthRight: true };
// 0.9x + 2 = x + 1.7, an equation of 1.15 in the second practice
const tenthsOnly = { k: 9, w: 2, d: 17, bareRight: true };

const plain = (text) =>
  String(text)
    .replaceAll(' ', ' ')
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(/<\/?(mark|span)[^>]*>/g, '');
const fill = (template, step, values = numbers) =>
  fillTemplate(
    template,
    values,
    template.cases.findIndex((each) => each.step === step),
  );

test('first practice: each term alone, then solve; second: less help', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['factor', 'hundredth', 'tenth', 'whole', 'solve'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['factor', 'multiply', 'solve', 'check'],
  );
});

test('factor: asked on the plain equation, explained with the hundredth', () => {
  const question = fill(first, 'factor');
  assert.equal(question.answer, '100');
  assert.match(plain(question.prompt), /0\.4x \+ 0\.95 = 0\.25x \+ 2/);
  assert.doesNotMatch(question.prompt, /<mark/);
  assert.match(plain(question.ifWrong), /0\.25x, tiene dos cifras/);
});

test('each question marks its term, with the arrow from the 100', () => {
  const marked = (step) => {
    const { prompt } = fill(first, step);
    const arc = prompt.match(/<span class="practice__arc">(.*?)<\/span>/)[1];
    assert.ok(arc.startsWith('100('), arc);
    return plain(prompt.match(/<mark[^>]*>(.*?)<\/mark>/)[1]);
  };
  assert.equal(marked('hundredth'), '0.25x');
  assert.equal(marked('tenth'), '0.4x');
  assert.equal(marked('whole'), '2');
});

test('tenth: the explanation shows the zero that was hidden', () => {
  assert.match(plain(fill(first, 'tenth').ifWrong), /0\.4 = 0\.40/);
});

test('after the whole number, the equation without decimals', () => {
  const { ifRight } = fill(first, 'whole');
  assert.match(plain(ifRight), /100 × 0\.95 = 95/);
  assert.match(plain(ifRight), /40x \+ 95 = 25x \+ 200/);
});

test('solve: from hundredths to x, naming the 100', () => {
  const question = fill(first, 'solve');
  assert.equal(question.answer, '7');
  assert.deepEqual(question.notebook.map(plain).slice(0, 3), [
    '0.4x + 0.95 = 0.25x + 2',
    '100(0.4x + 0.95) = 100(0.25x + 2)',
    '40x + 95 = 25x + 200',
  ]);
  assert.match(question.notebook[1], /Multiplicar por 100: hay dos cifras/);
  assert.match(question.notebook[2], /el 100 multiplica a cada término/);
});

test('second practice with hundredths: swapped sides and negatives', () => {
  assert.equal(fill(second, 'factor', swapped).answer, '100');
  assert.equal(
    plain(fill(second, 'multiply', swapped).answer),
    '25x − 100 = 40x + 5',
  );
  assert.equal(fill(second, 'solve', swapped).answer, '−7');
});

test('second practice with tenths: the factor is 10', () => {
  const factor = fill(second, 'factor', tenthsOnly);
  assert.equal(factor.answer, '10');
  assert.match(plain(factor.ifWrong), /0\.9x, tiene una cifra/);
  assert.equal(
    plain(fill(second, 'multiply', tenthsOnly).answer),
    '9x + 20 = 10x + 17',
  );
  assert.equal(fill(second, 'solve', tenthsOnly).answer, '3');
});

test('no blank is left and no expression can break in two', () => {
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  const cases = [
    [first, numbers],
    [second, numbers],
    [second, swapped],
    [second, tenthsOnly],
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
        assert.doesNotMatch(visible, breakable);
        assert.doesNotMatch(visible, /\{|undefined|NaN/);
      }
    });
  }
});

test('a long equation with hundredths is written smaller, on one line', () => {
  // At the size of the question it is wider than a 320 px screen (ADR 0138)
  assert.match(fill(first, 'hundredth').prompt, /practice__math--long/);
  assert.doesNotMatch(
    fill(second, 'multiply', tenthsOnly).ifWrong,
    /practice__math--long/,
  );
});
