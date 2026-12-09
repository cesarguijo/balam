import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate } = CLASSES[6].exercises[0];
const fillAll = (sizes) =>
  practiceTemplate.cases.map((_, i) =>
    fillTemplate(practiceTemplate, { sizes }, i),
  );
const steps = fillAll([2, 7, 5]);

test('unparen: change, remove parentheses, calculate; then with less help', () => {
  assert.deepEqual(
    steps.map(({ answer }) => answer),
    ['(+2) + (-7)', '2 - 7', '-5', '-2 + 7', '-2 + 7 + 5', '+10', '+14'],
  );
});

test('unparen: the options are different and hold the answer', () => {
  for (const sizes of [
    [2, 7, 5],
    [7, 5, 2],
    [4, 4, 4],
    [9, 2, 7],
  ]) {
    for (const { options, answer } of fillAll(sizes)) {
      if (!options) continue;
      assert.equal(new Set(options).size, 3);
      assert.ok(options.includes(String(answer)));
    }
  }
});

test('unparen: the notebook goes from the sum as given to the result', () => {
  assert.deepEqual(steps[5].notebook, [
    '(-2) + (+7) - (-5)',
    '= -2 + 7 + 5',
    '= 5 + 5',
    '= +10',
  ]);
});

test('unparen: a result of zero grows the last number', () => {
  const result = fillAll([7, 5, 2])[5]; // -7 + 5 + 2 = 0

  assert.equal(result.answer, '+1');
});

test('unparen: no blank is left', () => {
  for (const question of fillAll([9, 3, 7])) {
    assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
  }
});
