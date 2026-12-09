import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate } = CLASSES[5].exercises[1];
const fillAll = (sizes) =>
  practiceTemplate.cases.map((_, i) =>
    fillTemplate(practiceTemplate, { sizes }, i),
  );
const steps = fillAll([2, 7, 5, 9]);

test('convert: change, group, add; then all again with four numbers', () => {
  assert.deepEqual(
    steps.map(({ input, answer }) => [input, answer]),
    [
      ['flip', '(-2) + (+7) + (+5)'],
      ['boxes', 'done'],
      ['boxes', '+12,-2,+10'],
      ['flip', '(+2) + (-7) + (-5) + (+9)'],
      ['boxes', '+11,-12,-1'],
    ],
  );
});

test('convert: the boxes hold the numbers of the addition just made', () => {
  assert.deepEqual(steps[1].boxes?.numbers, [-2, 7, 5]);
  assert.deepEqual(steps[4].boxes?.numbers, [2, -7, -5, 9]);
});

test('convert: changing the subtractions must be right to go on', () => {
  assert.deepEqual(
    steps.map(({ mustBeRight }) => Boolean(mustBeRight)),
    [true, false, false, true, false],
  );
});

test('convert: the notebook shows the three moves from the sum as given', () => {
  assert.deepEqual(steps[2].notebook, [
    '(-2) + (+7) - (-5)',
    '= (-2) + (+7) + (+5)',
    '= [(+7) + (+5)] + [(-2)]',
    '= (+12) + (-2)',
    '= +10',
  ]);
});

test('convert: a result of zero grows the last number, in every step alike', () => {
  const [flip, , sums] = fillAll([7, 5, 2, 9]); // -7 + 5 + 2 = 0

  assert.equal(flip.answer, '(-7) + (+5) + (+3)');
  assert.equal(sums.answer, '+8,-7,+1');
});

test('convert: no blank is left', () => {
  for (const question of fillAll([9, 3, 7, 4])) {
    assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
  }
});
