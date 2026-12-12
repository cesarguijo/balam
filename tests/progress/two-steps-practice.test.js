import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

const template = {
  type: 'two-steps',
  cases: ['order', 'loose', 'side', 'result', 'check'].map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    ifWrong: 'wrong',
    ifRight: '{reduced}',
    solution: '{solved}',
  })),
};

// 3x − 5 = 10  →  3x = 15  →  x = 5
const times = { kind: 'times', factor: 3, loose: -5, right: 10 };
// x/2 + 7 = 10  →  x/2 = 3  →  x = 6
const over = { kind: 'over', factor: 2, loose: 7, right: 10 };

const plain = (text) => text.replaceAll(' ', ' ').replace(/<\/?mark>/g, '');

test('step 1: the loose number goes first, not the one glued to x', () => {
  const question = fillTemplate(template, times, 0);
  assert.equal(question.answer, 'Primero el 5');
  assert.deepEqual([...question.options].sort(), [
    'Primero el 3',
    'Primero el 5',
  ]);
});

test('step 2: a subtraction is undone by adding, an addition by subtracting', () => {
  const minus = fillTemplate(template, times, 1);
  assert.equal(minus.answer, 'Sumar 5');
  assert.ok(minus.options.includes('Restar 5'));
  // Dividing first is the most common mistake
  assert.ok(minus.options.includes('Dividir entre 3'));
  const plus = fillTemplate(template, over, 1);
  assert.equal(plus.answer, 'Restar 7');
  assert.ok(plus.options.includes('Sumar 7'));
  assert.ok(plus.options.includes('Multiplicar por 2'));
});

test('step 3: the same number is moved on the right side', () => {
  const question = fillTemplate(template, times, 2);
  assert.equal(question.answer, '15');
  assert.ok(question.options.includes('5'));
  assert.ok(question.options.includes('10'));
  assert.equal(fillTemplate(template, over, 2).answer, '3');
});

test('step 3: only the undo is marked, on each side', () => {
  const question = fillTemplate(template, times, 2);
  assert.equal(question.notebook.length, 2);
  assert.equal(plain(question.notebook[0]), '3x − 5 = 10');
  assert.equal(question.notebook[1].match(/<mark>\+\s5<\/mark>/g).length, 2);
});

test('step 4: the glued number is undone and x is found', () => {
  const question = fillTemplate(template, times, 3);
  assert.equal(question.answer, '5');
  // Forgetting the last step and losing the sign
  assert.ok(question.options.includes('15'));
  assert.ok(question.options.includes('−5'));
  assert.equal(fillTemplate(template, over, 3).answer, '6');
  assert.equal(plain(fillTemplate(template, times, 3).notebook[3]), 'x = 5');
});

test('step 4: x divided by a number is written as a fraction', () => {
  const question = fillTemplate(template, over, 3);
  assert.match(question.notebook[0], /<mfrac>/);
});

test('step 5: the check gives back the right side of the original', () => {
  assert.equal(fillTemplate(template, times, 4).answer, '10');
  assert.equal(fillTemplate(template, over, 4).answer, '10');
  const question = fillTemplate(template, times, 4);
  assert.ok(question.options.includes('15'));
});

test('no case repeats an option', () => {
  for (const numbers of [times, over]) {
    template.cases.forEach((_, index) => {
      const { options } = fillTemplate(template, numbers, index);
      assert.equal(new Set(options).size, options.length);
    });
  }
});

test('no short expression can break across two lines', () => {
  const blanks = ['equation', 'taken', 'reduced', 'solved', 'check'];
  const spaced = {
    type: 'two-steps',
    cases: blanks.map((blank) => ({
      step: 'check',
      mustBeRight: true,
      prompt: `{${blank}}`,
      ask: 'ask',
      ifWrong: 'wrong',
      ifRight: 'right',
      solution: 'solution',
    })),
  };
  for (const numbers of [times, over]) {
    blanks.forEach((_, index) => {
      const { prompt } = fillTemplate(spaced, numbers, index);
      // Only non-breaking spaces: a normal space is a place to break the line
      assert.doesNotMatch(prompt, / /, prompt);
    });
  }
});
