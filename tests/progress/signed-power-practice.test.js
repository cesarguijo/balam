import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { keepTogether } from '../../public/js/utils.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[8].exercises.find(({ number }) => number === 11);
const template = exercise.practiceTemplate;

test('signed power practice: exercise 3.11 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('signed power practice: a positive base is written as a product', () => {
  const question = fillTemplate(template, { size: 4, parens: true }, 0);
  assert.equal(question.answer, '4 × 4 × 4');
  assert.ok(question.prompt.includes('4³'));
});

test('signed power practice: the result of a positive power', () => {
  const question = fillTemplate(template, { size: 3, parens: true }, 1);
  assert.equal(question.answer, '27');
  assert.ok(question.options.includes('9')); // base times exponent
});

test('signed power practice: with parentheses the sign is part of the base', () => {
  const question = fillTemplate(template, { size: 3, parens: true }, 2);
  assert.ok(question.prompt.includes('(-3)³'));
  assert.equal(question.answer, keepTogether('(-3) × (-3) × (-3)'));
  assert.ok(question.options.includes(keepTogether('-(3 × 3 × 3)'))); // sign left outside
});

test('signed power practice: two negative factors give a positive result', () => {
  const question = fillTemplate(template, { size: 4, parens: true }, 3);
  assert.equal(question.answer, keepTogether('(-4) × (-4)'));
  assert.ok(question.ifRight.includes('16'));
});

test('signed power practice: without parentheses the exponent is only for the number', () => {
  const question = fillTemplate(template, { size: 3, parens: true }, 4);
  assert.ok(question.prompt.includes('-3²'));
  assert.equal(question.answer, '-(3 × 3)');
  assert.ok(question.options.includes(keepTogether('(-3) × (-3)'))); // the sign taken in
  assert.ok(question.ifRight.includes('-9'));
});

test('signed power practice: the last case uses the parentheses the app gives', () => {
  const withParens = fillTemplate(template, { size: 6, parens: true }, 5);
  assert.equal(withParens.answer, '36');
  assert.ok(withParens.prompt.includes('(-6)²'));
  const without = fillTemplate(template, { size: 6, parens: false }, 5);
  assert.equal(without.answer, '-36');
  assert.ok(without.prompt.includes('-6²'));
});

test('signed power practice: the wrong results are the sign and base times exponent', () => {
  const { options } = fillTemplate(template, { size: 7, parens: false }, 5);
  assert.equal(options.length, 3);
  assert.ok(options.includes('49')); // the sign lost
  assert.ok(options.includes('-14')); // base times exponent
});

test('signed power practice: the answer equals the option the screen draws', () => {
  // The screen applies keepTogether to every option; the answer must match it
  const { answer, options } = fillTemplate(
    template,
    { size: 7, parens: true },
    2,
  );
  assert.ok(options.map(keepTogether).includes(answer));
  assert.equal(keepTogether(answer), answer);
});
