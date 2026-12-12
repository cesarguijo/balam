import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// x/2 = −4 (never the book's x/5 = −1, x/4 = −3 or x/3 = 2)
const numbers = { divisor: 2, right: -4 };
const template = {
  type: 'multiply-both-sides',
  cases: ['cancel', 'both', 'result', 'check'].map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    ifWrong: 'wrong',
    ifRight: '{taken}',
    solution: '{solution}',
  })),
};

const plain = (text) => text.replaceAll(' ', ' ').replace(/<\/?mark>/g, '');

test('step 1: to undo a division you multiply', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, 'Multiplicar por 2');
  // The habit from exercise 1.5 (subtracting) and the opposite operation
  assert.deepEqual([...question.options].sort(), [
    'Dividir entre 2',
    'Multiplicar por 2',
    'Restar 2',
  ]);
});

test('step 2: the right side is multiplied too, the negative in brackets', () => {
  const question = fillTemplate(template, numbers, 1);
  assert.equal(plain(question.answer), '(−4) × 2');
  assert.ok(question.options.map(plain).includes('(−4) ÷ 2'));
  assert.ok(question.options.map(plain).includes('−4'));
});

test('step 2: a positive number goes without brackets', () => {
  const question = fillTemplate(template, { divisor: 4, right: 2 }, 1);
  assert.equal(plain(question.answer), '2 × 4');
});

test('step 3: x keeps the sign of the product', () => {
  const question = fillTemplate(template, numbers, 2);
  assert.equal(question.answer, '−8');
  // Forgetting the sign
  assert.ok(question.options.includes('8'));
  assert.equal(new Set(question.options).size, 3);
  assert.equal(fillTemplate(template, { divisor: 4, right: 2 }, 2).answer, '8');
});

test('step 4: the check gives back the right side', () => {
  const question = fillTemplate(template, numbers, 3);
  assert.equal(question.answer, '−4');
  assert.ok(question.options.includes('−8'));
  assert.ok(question.options.includes('4'));
  assert.equal(new Set(question.options).size, 3);
});

test('what is multiplied on both sides is marked, and only that', () => {
  const question = fillTemplate(template, numbers, 1);
  const [equation, line] = question.notebook;
  assert.ok(!equation.includes('<mark>'));
  assert.ok(
    line
      .replaceAll(' ', ' ')
      .endsWith('<mark>× 2</mark> = (−4) <mark>× 2</mark>'),
  );
  // The feedback shows the same marks
  assert.equal((question.ifRight.match(/<mark>/g) ?? []).length, 2);
});

test('the notebook only has what the child has found so far', () => {
  assert.equal(fillTemplate(template, numbers, 0).notebook, undefined);
  for (const index of [2, 3]) {
    const lines = fillTemplate(template, numbers, index).notebook;
    assert.equal(lines.length, 3);
    assert.equal(plain(lines[2]), 'x = −8');
  }
});
