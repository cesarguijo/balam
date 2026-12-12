import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';

// x + 3 = 9 (never the book's x + 2 = 10)
const numbers = { plus: 3, right: 9 };
const template = {
  type: 'subtract-both-sides',
  cases: ['cancel', 'both', 'result', 'check', 'flip'].map((step) => ({
    step,
    mustBeRight: true,
    prompt: step === 'flip' ? '{flipped}' : '{equation}',
    ask: 'ask',
    ifWrong: 'wrong',
    ifRight: '{answer}',
    solution: '{solution}',
  })),
};

const plain = (text) =>
  text.replaceAll('\u00a0', ' ').replace(/<\/?mark>/g, '');
const plainAll = (list) => list.map(plain);

test('step 1: to cancel +3 you subtract 3', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, 'Restar 3');
  // The habit from exercise 1.4 (adding) and the wrong number
  assert.deepEqual(plainAll(question.options).sort(), [
    'Restar 3',
    'Restar 9',
    'Sumar 3',
  ]);
});

test('step 2: what you subtract on the left you subtract on the right', () => {
  const question = fillTemplate(template, numbers, 1);
  assert.equal(plain(question.answer), '9 − 3');
  assert.ok(plainAll(question.options).includes('9 + 3'));
  assert.equal(question.options.length, 3);
});

test('step 3: x equals the right side minus the number', () => {
  const question = fillTemplate(template, numbers, 2);
  assert.equal(question.answer, '6');
  assert.ok(question.options.includes('12'));
});

test('step 4: the check gives back the right side', () => {
  const question = fillTemplate(template, numbers, 3);
  assert.equal(question.answer, '9');
  assert.ok(question.options.includes('6'));
  assert.equal(new Set(question.options).size, 3);
});

test('step 5: with the number before x you still subtract it', () => {
  const question = fillTemplate(template, numbers, 4);
  assert.equal(question.answer, 'Restar 3');
  assert.ok(plain(question.prompt).includes('3 + x = 9'));
});

test('the notebook only has what the child has found so far', () => {
  // Cancelling and the flipped equation: nothing to write yet
  for (const index of [0, 4]) {
    assert.equal(fillTemplate(template, numbers, index).notebook, undefined);
  }
  assert.deepEqual(plainAll(fillTemplate(template, numbers, 1).notebook), [
    'x + 3 = 9',
    'x + 3 − 3 = 9 − 3',
  ]);
  for (const index of [2, 3]) {
    assert.deepEqual(
      plainAll(fillTemplate(template, numbers, index).notebook),
      ['x + 3 = 9', 'x + 3 − 3 = 9 − 3', 'x = 6'],
    );
  }
});

test('what is subtracted on both sides is marked, and only that', () => {
  const lines = fillTemplate(template, numbers, 1).notebook;
  assert.equal(
    lines[1].replaceAll('\u00a0', ' '),
    'x + 3 <mark>− 3</mark> = 9 <mark>− 3</mark>',
  );
  // The first line, the equation, has nothing new
  assert.ok(!lines[0].includes('<mark>'));
  // The feedback that says what was done shows the same marks
  const question = fillTemplate(
    { ...template, cases: [{ ...template.cases[1], ifRight: '{taken}' }] },
    numbers,
    0,
  );
  assert.equal((question.ifRight.match(/<mark>/g) ?? []).length, 2);
});
