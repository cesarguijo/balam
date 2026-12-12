import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// x − 5 = 2 (never the book's x − 4 = 3)
const numbers = { subtract: 5, right: 2 };
const template = {
  type: 'add-both-sides',
  cases: ['left', 'right', 'cancel', 'both', 'result', 'check'].map((step) => ({
    step,
    mustBeRight: true,
    prompt: '{equation}',
    ask: 'ask',
    ifWrong: 'wrong',
    ifRight: '{answer}',
    solution: '{solution}',
  })),
};

test('step 1: the left side is what is before the equal sign', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer.replaceAll('\u00a0', ' '), 'x − 5');
  assert.equal(question.options.length, 3);
  assert.ok(question.options.includes('2'));
});

test('step 2: the right side is what is after the equal sign', () => {
  const question = fillTemplate(template, numbers, 1);
  assert.equal(question.answer, '2');
  assert.ok(question.options.some((o) => o.includes('x')));
});

test('step 3: to cancel −5 you add 5', () => {
  const question = fillTemplate(template, numbers, 2);
  assert.equal(question.answer, '5');
  assert.ok(question.options.includes('−5'));
  assert.equal(question.options.length, 3);
});

test('step 4: what you add on the left you add on the right', () => {
  const question = fillTemplate(template, numbers, 3);
  assert.equal(question.answer, '2 + 5');
  assert.ok(question.options.includes('2 − 5'));
});

test('step 5: x equals the right side plus the number', () => {
  const question = fillTemplate(template, numbers, 4);
  assert.equal(question.answer, '7');
  assert.ok(question.options.includes('−3'));
});

test('step 6: the check gives back the right side', () => {
  const question = fillTemplate(template, numbers, 5);
  assert.equal(question.answer, '2');
  assert.ok(question.options.includes('12'));
});

const plain = (lines) => lines.map((line) => line.replaceAll('\u00a0', ' '));

test('the notebook only has what the child has found so far', () => {
  // Naming the sides or cancelling the minus: nothing to write yet
  for (const index of [0, 1, 2]) {
    assert.equal(fillTemplate(template, numbers, index).notebook, undefined);
  }
  // After adding on both sides: the equation and that line
  assert.deepEqual(plain(fillTemplate(template, numbers, 3).notebook), [
    'x − 5 = 2',
    'x − 5 + 5 = 2 + 5',
  ]);
  // After finding x, and when checking: the whole solution
  for (const index of [4, 5]) {
    assert.deepEqual(plain(fillTemplate(template, numbers, index).notebook), [
      'x − 5 = 2',
      'x − 5 + 5 = 2 + 5',
      'x = 7',
    ]);
  }
});
