import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  answerPractice,
  fillJumpsTemplate,
} from '../../public/progress/js/practice.js';

const sizes = { first: 3, second: 2 };

/** A template with one case of the step under test. */
function templateOf(step, signs = ['+', '+']) {
  const texts = {
    prompt: '{operation}',
    ifRight: '{result}',
    solution: '{first} y {second}',
  };
  return { type: 'jumps', cases: [{ step, signs, ...texts }] };
}

test('read: one arrow without its number, to choose it', () => {
  const question = fillJumpsTemplate(templateOf('read', ['-', '-']), sizes, 0);

  assert.equal(question.answer, '-3');
  assert.deepEqual([...question.options].sort(), ['+3', '-2', '-3']);
  assert.deepEqual(question.illustration.jumps, [-3]);
  assert.equal(question.illustration.unknown, 0);
});

test('second: the total is one of the wrong options', () => {
  const question = fillJumpsTemplate(templateOf('second'), sizes, 0);

  assert.equal(question.answer, '+2');
  assert.deepEqual([...question.options].sort(), ['+2', '+5', '-2']);
  assert.equal(question.illustration.unknown, 1);
});

test('sum: both arrows drawn, choose where they end', () => {
  const question = fillJumpsTemplate(templateOf('sum'), sizes, 0);

  assert.equal(question.answer, '+5');
  assert.deepEqual([...question.options].sort(), ['+4', '+5', '-5']);
  assert.deepEqual(question.illustration.jumps, [3, 2]);
});

test('finish: the first arrow is given, the child draws the second', () => {
  const question = fillJumpsTemplate(
    templateOf('finish', ['-', '+']),
    sizes,
    0,
  );

  assert.equal(question.input, 'jumps');
  assert.equal(question.answer, '-3,2');
  assert.equal(question.illustration.given, -3);
});

test('draw: other arrows with the same sum are wrong', () => {
  const template = templateOf('draw');
  const question = fillJumpsTemplate(template, sizes, 0);
  const practice = [{ question, exercise: {}, template, caseIndex: 0 }];
  const next = () => sizes;

  assert.equal(question.illustration.given, undefined);
  assert.deepEqual(answerPractice(practice, '3,2', next), []);
  assert.equal(answerPractice(practice, '4,1', next).length, 1);
});
