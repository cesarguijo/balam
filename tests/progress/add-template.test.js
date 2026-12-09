import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';

const sizes = { first: 6, second: 2 };

/** A template with one case of the signs under test. */
function templateOf(signs) {
  const texts = {
    prompt: '{operation}',
    ifRight: '{result}',
    solution: '{big} y {small}: {total}, {difference}',
  };
  return { type: 'add', cases: [{ signs, ...texts }] };
}

test('add: two positives', () => {
  const question = fillTemplate(templateOf(['+', '+']), sizes, 0);

  assert.equal(question.prompt, '(+6) + (+2)');
  assert.equal(question.answer, '+8');
  // Wrong sign, subtracted, and both mistakes
  assert.deepEqual([...question.options].sort(), ['+4', '+8', '-4', '-8']);
});

test('add: two negatives', () => {
  const question = fillTemplate(templateOf(['-', '-']), sizes, 0);

  assert.equal(question.answer, '-8');
  assert.equal(question.solution, '6 y 2: 8, 4');
});

test('add: different signs, adding instead is a wrong option', () => {
  const question = fillTemplate(templateOf(['-', '+']), sizes, 0);

  assert.equal(question.answer, '-4');
  assert.deepEqual([...question.options].sort(), ['+4', '+8', '-4', '-8']);
});

test('add: different signs, the sign of the bigger size wins', () => {
  const question = fillTemplate(
    templateOf(['-', '+']),
    { first: 3, second: 7 },
    0,
  );

  assert.equal(question.prompt, '(-3) + (+7)');
  assert.equal(question.answer, '+4');
  assert.deepEqual([...question.options].sort(), ['+10', '+4', '-10', '-4']);
});
