import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { keepTogether } from '../../public/js/utils.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[9].exercises.find(({ number }) => number === 13);
// The first ideas, one operation in three steps, and one with signs
const [first, steps, signs] = exercise.practiceTemplate;
const numbers = { sizes: [2, 3, 4, 2, 5] };
// An operation goes in a span that never breaks
const oneLine = (text) => `<span class="practice__math">${text}</span>`;

test('order practice: exercise 3.13 has a practice with seven questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 7);
});

test('order practice: × goes before +, and left to right is a mistake', () => {
  // 2 + 3 × 4 = 14, not 20
  const question = fillTemplate(first, numbers, 0);
  assert.equal(question.answer, '14');
  assert.ok(question.options.includes('20'));
  // A worked example draws the whole V before asking
  assert.equal(question.illustration.name, 'vee');
  assert.equal(question.illustration.shown, question.illustration.steps.length);
  assert.deepEqual(question.illustration.tokens, ['2', '+', '3', '×', '4']);
});

test('order practice: which operation goes first', () => {
  // 14 - 3 × 4: the subtraction never goes below zero
  const question = fillTemplate(first, numbers, 1);
  assert.ok(question.prompt.includes(oneLine('14 - 3 × 4')));
  assert.equal(question.answer, '3 × 4');
  assert.ok(question.options.includes('14 - 3'));
  // Only the operation to begin with; the first step shows once answered
  assert.equal(question.illustration.shown, 0);
  assert.equal(question.answeredIllustration.shown, 1);
});

test('order practice: the parentheses go first, even at the end', () => {
  // 4 × (2 + 3) = 20, not 4 × 2 + 3
  const question = fillTemplate(first, numbers, 2);
  assert.equal(question.answer, '20');
  assert.ok(question.options.includes('11'));
  assert.deepEqual(question.illustration.steps[0], [
    { op: 4, wrap: 1, result: '5' },
  ]);
});

test('order practice: one operation in three steps, each with "?" at the tip', () => {
  // 8 ÷ (5 - 3) + 2 × 5: 2 → 4 + 10 → 14
  const one = fillTemplate(steps, numbers, 0);
  assert.equal(one.answer, '2');
  assert.equal(one.illustration.shown, 1);
  assert.equal(one.illustration.unknown, true);
  assert.equal(one.answeredIllustration.unknown, undefined);
  const two = fillTemplate(steps, numbers, 1);
  assert.equal(two.answer, '4 + 10');
  assert.equal(two.illustration.shown, 2);
  assert.ok(two.options.includes('6 × 5')); // left to right
  const three = fillTemplate(steps, numbers, 2);
  assert.equal(three.answer, '14');
  assert.equal(three.illustration.shown, 3);
});

test('order practice: the V of each step ends in the answer', () => {
  // The answer the child chooses is what the solved drawing writes
  const { steps: joins } = fillTemplate(steps, numbers, 0).answeredIllustration;
  assert.equal(joins[0][0].result, '2');
  assert.deepEqual(
    joins[1].map(({ result }) => result),
    ['4', '10'],
  );
  assert.equal(joins[2][0].result, '14');
});

test('order practice: the operation to do first is not at the start', () => {
  // The first operation written (the sign at position 1) is not the first done
  const position = (template, index) =>
    fillTemplate(template, numbers, index).illustration.steps[0][0].op;
  assert.ok(position(first, 0) > 1); // 2 + 3 × 4
  assert.ok(position(first, 2) > 1); // 4 × (2 + 3)
  assert.ok(position(steps, 0) > 1); // 8 ÷ (5 - 3) + 2 × 5
});

test('order practice: the parentheses of the steps are a real difference', () => {
  // a is bigger than b, so the difference is positive
  for (const size of [2, 3, 4, 5, 6]) {
    const { answer } = fillTemplate(steps, { sizes: [size, 6, 2, 2, 2] }, 0);
    assert.equal(answer, String(size));
  }
});

test('order practice: with brackets and a negative number', () => {
  // [6 ÷ (-2)] + 4 × 2 - 15 ÷ 5 = -3 + 8 - 3 = 2
  const question = fillTemplate(signs, numbers, 0);
  assert.ok(question.prompt.includes(oneLine('[6 ÷ (-2)] + 4 × 2 - 15 ÷ 5')));
  assert.equal(question.answer, '2');
  assert.ok(question.options.includes('8')); // the sign lost
  // The negative goes in parentheses when it is operated again
  const [, , third] = question.answeredIllustration.steps;
  assert.equal(third[0].result, '5');
});

test('order practice: the answer equals the option the screen draws', () => {
  for (const [template, count] of [
    [first, 3],
    [steps, 3],
    [signs, 1],
  ]) {
    for (let i = 0; i < count; i++) {
      const { answer, options } = fillTemplate(template, numbers, i);
      // No option repeated
      assert.equal(new Set(options).size, options.length);
      assert.ok(options.map(keepTogether).includes(answer));
    }
  }
});

test('order practice: an operation never breaks across two lines', () => {
  const { prompt } = fillTemplate(signs, numbers, 0);
  assert.ok(prompt.includes(oneLine('[6 ÷ (-2)] + 4 × 2 - 15 ÷ 5')));
});

test('order practice: the example of the task is a V that ends in its result', () => {
  const { tokens, steps } = exercise.notebookExample.vee;
  // 18 ÷ (7 - 4) + 3 × 5 = 21; not the numbers of the task
  assert.equal(tokens.join(' '), '18 ÷ ( 7 - 4 ) + 3 × 5');
  assert.equal(steps.at(-1)[0].result, '21');
  assert.equal(steps.length, 3);
});
