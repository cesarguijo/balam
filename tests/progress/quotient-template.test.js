import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[5].exercises.find(({ number }) => number === 6);
const template = exercise.practiceTemplate;
const plain = (text) =>
  String(text)
    .replaceAll(/<[^>]*>/g, '')
    .replaceAll(' ', ' ');
// Sizes are [quotient, divisor]
const fill = (caseIndex, sizes) =>
  fillTemplate(template, { sizes }, caseIndex);

test('quotient: exercise 3.6 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('quotient: same signs give a positive answer', () => {
  assert.equal(fill(0, [3, 4]).answer, '+3'); // (+12) ÷ (+4)
  assert.equal(fill(1, [3, 4]).answer, '+3'); // (-12) ÷ (-4)
  assert.equal(fill(4, [5, 6]).answer, '+5'); // (-30) ÷ (-6)
});

test('quotient: the question shows the division', () => {
  const question = fill(1, [3, 4]);
  assert.equal(plain(question.prompt), 'Ahora con negativos:(-12) ÷ (-4)');
});

test('quotient: the check multiplies the divisor by the answer', () => {
  assert.equal(
    plain(fill(1, [3, 4]).solution),
    '(-4) × (+3) = -12, entonces (-12) ÷ (-4) = +3.',
  );
});

test('quotient: the wrong options are the opposite sign and the divisor', () => {
  assert.deepEqual([...fill(1, [3, 4]).options].sort(), ['+3', '-3', '-4']);
});

test('quotient: the mixed-in case multiplies the same signs', () => {
  const question = fill(3, [3, 4]); // (-4) × (+3) = -12
  assert.equal(question.answer, '-12');
  assert.deepEqual([...question.options].sort(), ['+12', '-1', '-12']);
});

test('quotient: the options differ and include the answer, for any sizes', () => {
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
