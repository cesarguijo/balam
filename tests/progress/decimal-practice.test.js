import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-3-lesson-1.js';

// Exercise 1.15 (ADR 0137): equations with decimals, multiply by 10 first
const templates = CLASSES.find(({ id }) => id === 'g7-c061').exercises[0]
  .practiceTemplate;
const [first, second] = templates;

// x + 0.6 = 0.2x + 3  →  10x + 6 = 2x + 30  →  x = 3
const example = { k: 2, w: 3, d: 6, bareRight: false };
// 0.9x + 2 = x + 1.7  →  9x + 20 = 10x + 17  →  x = 3
const itemC = { k: 9, w: 2, d: 17, bareRight: true };

const plain = (text) =>
  String(text)
    .replaceAll(' ', ' ')
    .replace(/<span class="notebook__label">.*?<\/span>/g, '')
    .replace(/<\/?(mark|span)[^>]*>/g, '');
const fill = (template, step, numbers = example) =>
  fillTemplate(
    template,
    numbers,
    template.cases.findIndex((each) => each.step === step),
  );
const options = (question) => question.options.map(plain).sort();

test('the first practice asks each kind of term alone, then solves', () => {
  assert.deepEqual(
    first.cases.map(({ step }) => step),
    ['decimal', 'whole', 'bare', 'solve'],
  );
  assert.deepEqual(
    second.cases.map(({ step }) => step),
    ['multiply', 'solve', 'check'],
  );
});

test('the 10 goes in front of both sides', () => {
  assert.match(
    plain(fill(first, 'decimal').prompt),
    /10\(x \+ 0\.6\) = 10\(0\.2x \+ 3\)/,
  );
});

test('each question marks its term, with the arrow from the 10', () => {
  const marked = (step) => {
    const { prompt } = fill(first, step);
    const arc = prompt.match(/<span class="practice__arc">(.*?)<\/span>/)[1];
    assert.ok(arc.startsWith('10('), arc);
    return plain(prompt.match(/<mark[^>]*>(.*?)<\/mark>/)[1]);
  };
  assert.equal(marked('decimal'), '0.2x');
  assert.equal(marked('whole'), '3');
  assert.equal(marked('bare'), 'x');
});

test('each product and its real mistakes', () => {
  assert.equal(plain(fill(first, 'decimal').answer), '2x');
  assert.deepEqual(options(fill(first, 'decimal')), ['0.20x', '20x', '2x']);
  assert.equal(plain(fill(first, 'whole').answer), '30');
  assert.deepEqual(options(fill(first, 'whole')), ['0.3', '3', '30']);
  assert.equal(plain(fill(first, 'bare').answer), '10x');
  assert.deepEqual(options(fill(first, 'bare')), ['10x', 'x', 'x + 10']);
});

test('after the last product, the equation without decimals', () => {
  const { ifRight } = fill(first, 'bare');
  assert.match(plain(ifRight), /10 × 0\.6 = 6/);
  assert.match(plain(ifRight), /10x \+ 6 = 2x \+ 30/);
});

test('solve: the notebook goes from the decimals to x', () => {
  const question = fill(first, 'solve');
  assert.equal(question.answer, '3');
  const lines = question.notebook.map(plain);
  assert.deepEqual(lines.slice(0, 3), [
    'x + 0.6 = 0.2x + 3',
    '10(x + 0.6) = 10(0.2x + 3)',
    '10x + 6 = 2x + 30',
  ]);
  assert.equal(lines.at(-1), 'x = 3');
});

test('multiply: the whole equation at once, the bare x on the right too', () => {
  const question = fill(second, 'multiply', itemC);
  assert.match(plain(question.prompt), /0\.9x \+ 2 = x \+ 1\.7/);
  assert.equal(plain(question.answer), '9x + 20 = 10x + 17');
});

test('the hidden −1 is shown before dividing', () => {
  const question = fill(second, 'solve', itemC);
  assert.ok(question.notebook.map(plain).includes('−1x = −3'));
  assert.equal(question.answer, '3');
});

test('check is done on the equation without decimals', () => {
  const question = fill(second, 'check', itemC);
  assert.match(plain(question.prompt), /9x \+ 20 = 10x \+ 17/);
});

test('no expression can break in two', () => {
  // Plain spaces around an operator or "=" would let a line break there
  const breakable = / [=+−×÷] |\d (?=[=+−×÷])/;
  for (const template of templates) {
    for (const numbers of [example, itemC]) {
      template.cases.forEach((_, index) => {
        const question = fillTemplate(template, numbers, index);
        const texts = [
          question.prompt,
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
        }
      });
    }
  }
});

test('solve: each notebook line says what it is for and marks what changed', () => {
  const lines = fill(first, 'solve').notebook;
  const labels = lines.map(
    (line) => line.match(/<span class="notebook__label">(.*?)<\/span>/)?.[1],
  );
  assert.deepEqual(labels, [
    undefined,
    'Multiplicar por 10 los dos lados',
    'Quitar paréntesis: el 10 multiplica a cada término',
    'Pasar: cada término que pasa cambia de signo',
    'Juntar los términos de cada lado',
    'Dividir: el 8 pasa dividiendo',
    undefined,
  ]);
  // Amber: the operation on both sides. Blue: the sign that changed
  assert.equal(lines[1].match(/<mark>10<\/mark>/g).length, 2);
  assert.equal(lines[3].match(/<mark class="notebook__sign">/g).length, 2);
});
