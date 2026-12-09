import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const { practiceTemplate: template } = CLASSES[4].introPractice;
const plain = (text) =>
  String(text)
    .replaceAll(/<[^>]*>/g, '')
    .replaceAll(' ', ' ');
const fill = (caseIndex, sizes) => fillTemplate(template, { sizes }, caseIndex);

test('inverse: completing divides by the second factor', () => {
  // (+3) × (+4) = +12, so (+12) ÷ (+4) = +3
  assert.equal(fill(0, [3, 4]).answer, '+3');
  // (-3) × (+4) = -12, so (-12) ÷ (+4) = -3
  assert.equal(fill(1, [3, 4]).answer, '-3');
});

test('inverse: dividing by the first factor gives the second', () => {
  // (+3) × (-4) = -12, so (-12) ÷ (+3) = -4
  assert.equal(fill(3, [3, 4]).answer, '-4');
});

test('inverse: the question shows the multiplication and the division', () => {
  const question = fill(1, [3, 4]);
  assert.equal(plain(question.prompt), 'Sabemos que (-3) × (+4) = -12.');
  assert.equal(plain(question.ask), 'Entonces, ¿cuánto es (-12) ÷ (+4)?');
});

test('inverse: the wrong options are the opposite sign and the divisor', () => {
  assert.deepEqual([...fill(1, [3, 4]).options].sort(), ['+3', '+4', '-3']);
});

test('inverse: choosing offers the right division, the sign slip and × to ÷', () => {
  const { options, answer } = fill(2, [3, 4]);
  assert.equal(plain(answer), '(-12) ÷ (+4) = -3');
  assert.deepEqual(options.map(plain).sort(), [
    '(-12) ÷ (+4) = +3',
    '(-12) ÷ (+4) = -3',
    '(-3) ÷ (+4) = -12',
  ]);
});

test('inverse: the options differ and include the answer, for any sizes', () => {
  for (let a = 2; a <= 9; a++) {
    for (let b = 2; b <= 9; b++) {
      if (a === b) continue;
      template.cases.forEach((_, i) => {
        const { options, answer } = fill(i, [a, b]);
        assert.equal(new Set(options).size, 3, `${a},${b} case ${i}`);
        assert.ok(options.includes(answer));
      });
    }
  }
});

test('inverse: the division is true: quotient × divisor = dividend', () => {
  const question = fill(4, [6, 7]); // (-6) × (-7) = +42, by the first
  assert.equal(plain(question.answer), '(+42) ÷ (-6) = -7');
});
