import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[8].exercises.find(({ number }) => number === 10);
const template = exercise.practiceTemplate;

test('power practice: exercise 3.10 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('power practice: 4 × 4 is written 4², counting the factors', () => {
  const question = fillTemplate(template, { base: 4, factors: 2 }, 0);
  assert.equal(question.answer, '4²');
  assert.ok(question.prompt.includes('4 × 4'));
  assert.ok(question.prompt.includes('aparece 2 veces'));
});

test('power practice: the wrong options are swapped and calculated', () => {
  const { options, answer } = fillTemplate(
    template,
    { base: 4, factors: 2 },
    0,
  );
  assert.equal(options.length, 3);
  assert.ok(options.includes(answer));
  assert.ok(options.includes('2⁴')); // base and exponent swapped
  assert.ok(options.includes('16')); // calculated, not written as a power
});

test('power practice: three factors give a cube', () => {
  const question = fillTemplate(template, { base: 5, factors: 3 }, 2);
  assert.equal(question.answer, '5³');
  assert.ok(question.prompt.includes('5 × 5 × 5'));
  assert.ok(question.ifRight.includes('al cubo'));
  assert.ok(question.options.includes('3⁵'));
  assert.ok(question.options.includes('125'));
});

test('power practice: the case decides the factors, not the app', () => {
  const question = fillTemplate(template, { base: 7, factors: 3 }, 1);
  assert.equal(question.answer, '7²');
});

test('power practice: a case with a hint gives it, the worked example does not', () => {
  const numbers = { base: 7, factors: 2 };
  assert.ok(fillTemplate(template, numbers, 1).hint);
  assert.equal(fillTemplate(template, numbers, 0).hint, undefined);
});

test('power practice: the case that goes backwards turns 5³ into 5 × 5 × 5', () => {
  const { prompt, answer, options } = fillTemplate(
    template,
    { base: 5, factors: 2 },
    4,
  );
  assert.ok(prompt.includes('5³'));
  assert.equal(answer, '5 × 5 × 5');
  assert.ok(options.includes('5 × 3')); // base times exponent
  assert.ok(options.includes('5 × 5 × 5 × 5')); // one factor too many
});

test('power practice: the last case uses the factors the app gives', () => {
  assert.equal(
    fillTemplate(template, { base: 6, factors: 2 }, 5).answer,
    '6²',
  );
  assert.equal(
    fillTemplate(template, { base: 6, factors: 3 }, 5).answer,
    '6³',
  );
});
