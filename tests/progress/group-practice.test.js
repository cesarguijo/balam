import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { keepTogether } from '../../public/js/utils.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[10].exercises.find(({ number }) => number === 14);
const template = exercise.practiceTemplate;
// The repeated number 3, and the other two: 5 and 2
const numbers = { a: 3, b: 5, c: 2 };
const blue = (text) => `<mark class="notebook__sign">${text}</mark>`;
// An operation goes in a span that never breaks
const oneLine = (text) => `<span class="practice__math">${text}</span>`;

test('group practice: exercise 3.14 has a practice with six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('group practice: the dots show why, apart and then together', () => {
  const question = fillTemplate(template, numbers, 0);
  assert.equal(question.answer, '3 × (5 + 2)');
  assert.deepEqual(question.illustration, {
    name: 'dot-array',
    rows: 3,
    columns: 5,
    more: 2,
  });
  assert.equal(question.answeredIllustration.joined, true);
  // The repeated number is marked in blue, every time
  assert.ok(
    question.prompt.includes(oneLine(`${blue(3)} × 5 + ${blue(3)} × 2`)),
  );
});

test('group practice: which number repeats', () => {
  const { answer, options } = fillTemplate(template, numbers, 1);
  assert.equal(answer, '3');
  assert.deepEqual([...options].sort(), ['2', '3', '5']);
});

test('group practice: grouping, and forgetting the parentheses is a mistake', () => {
  const { answer, options } = fillTemplate(template, numbers, 2);
  assert.equal(answer, '3 × (5 + 2)');
  assert.ok(options.includes('3 × 5 + 2'));
  assert.equal(new Set(options).size, 3);
});

test('group practice: the repeated number at the end, and a subtraction', () => {
  const { prompt, answer, options } = fillTemplate(template, numbers, 3);
  assert.ok(prompt.includes(oneLine(`5 × ${blue(3)} - 2 × ${blue(3)}`)));
  assert.equal(answer, '(5 - 2) × 3');
  assert.ok(options.includes('(5 + 2) × 3')); // the sign changed
});

test('group practice: with decimals, the parentheses give a whole number', () => {
  // 4.8 × 3 + 0.2 × 3 = (4.8 + 0.2) × 3 = 5 × 3 = 15
  const question = fillTemplate(template, numbers, 4);
  assert.ok(question.prompt.includes('4.8'));
  assert.ok(question.prompt.includes('0.2'));
  assert.equal(question.answer, '15');
  // Answered, the V of the grouped operation
  const { name, tokens, steps } = question.answeredIllustration;
  assert.equal(name, 'vee');
  assert.deepEqual(tokens, ['(', '4.8', '+', '0.2', ')', '×', '3']);
  assert.equal(steps[0][0].result, '5');
});

test('group practice: the last one alone, and its real mistakes', () => {
  // 3 × 5 - 3 × 2 = 3 × 3 = 9
  const { answer, options } = fillTemplate(template, numbers, 5);
  assert.equal(answer, '9');
  assert.ok(options.includes('13')); // 3 × 5 - 2, without parentheses
  assert.ok(options.includes('21')); // 3 × (5 + 2), the sign changed
});

test('group practice: the answer equals the option the screen draws', () => {
  for (let i = 0; i < template.cases.length; i++) {
    const { answer, options } = fillTemplate(template, numbers, i);
    assert.ok(options.map(keepTogether).includes(answer));
  }
});

test('group practice: the operation of the question never breaks after "-"', () => {
  // "¿Cómo se agrupa 5 × 3 - 2 × 3?" must not leave "5 × 3 -" on one line
  const { ask } = fillTemplate(template, numbers, 3);
  assert.ok(ask.includes(oneLine('5 × 3 - 2 × 3')));
});
