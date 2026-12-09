import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[5].exercises.find(({ number }) => number === 7);
const template = exercise.practiceTemplate;
// Sizes are [quotient, divisor]
const fill = (caseIndex, sizes) =>
  fillTemplate(template, { sizes }, caseIndex);

test('quotient 3.7: exercise 3.7 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('quotient 3.7: different signs give a negative answer', () => {
  assert.equal(fill(0, [3, 4]).answer, '-3'); // (+12) ÷ (-4)
  assert.equal(fill(1, [3, 4]).answer, '-3'); // (-12) ÷ (+4)
  assert.equal(fill(4, [5, 6]).answer, '-5'); // (-30) ÷ (+6)
});

test('quotient 3.7: the wrong options are the opposite sign and the divisor', () => {
  assert.deepEqual([...fill(0, [3, 4]).options].sort(), ['+3', '-3', '-4']);
  assert.deepEqual([...fill(1, [3, 4]).options].sort(), ['+3', '+4', '-3']);
});

test('quotient 3.7: the mixed-in case multiplies different signs', () => {
  const question = fill(3, [3, 4]); // (+4) × (-3) = -12
  assert.equal(question.answer, '-12');
  assert.ok(question.options.includes('+12'));
});

test('quotient 3.7: the options differ and include the answer, for any sizes', () => {
  for (let q = 2; q <= 9; q++) {
    for (let d = 2; d <= 9; d++) {
      if (q === d) continue;
      template.cases.forEach((_, i) => {
        const { options, answer } = fill(i, [q, d]);
        assert.equal(new Set(options).size, 3, `${q},${d} case ${i}`);
        assert.ok(options.includes(answer));
      });
    }
  }
});
