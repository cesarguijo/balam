import { test } from 'node:test';
import assert from 'node:assert/strict';
import { veeCells } from '../../public/progress/js/vee.js';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 18,
);
const template = exercise.practiceTemplate;
const numbers = {
  bonus: 120,
  pays: [250, 340],
  expense: 80,
  base: 8,
  factor: 3,
  x: 5,
  base2: 11,
  factor2: 5,
  x2: 2,
};
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

const all = [0, 1, 2, 3, 4, 5];

test('negative substitute practice: exercise 1.18 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('negative substitute practice: positive x first, then negative x', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['8 − 3 × 5', '3 × 5', '−7', '8 − 3 × (−5)', '+15', '21'],
  );
});

test('negative substitute practice: the new ideas must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, false, true, true, false],
  );
});

test('negative substitute practice: no parentheses is a mistake', () => {
  assert.ok(ask(3).options.includes('8 − 3 × −5'));
});

test('negative substitute practice: three different options, the answer among them', () => {
  for (let index = 0; index < 6; index++) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('negative substitute practice: the negative number goes in with parentheses', () => {
  const { illustration, answeredIllustration } = ask(3);
  assert.equal(illustration.slot, 'x');
  assert.equal(answeredIllustration.slot, '(−5)');
  assert.equal(answeredIllustration.isNew, true);
});

test('negative substitute practice: the V solves the multiplication first', () => {
  const { illustration, answeredIllustration } = ask(4);
  assert.equal(illustration.name, 'vee');
  // The V with "?" points at the part that is asked
  assert.equal(illustration.shown, 1);
  assert.equal(illustration.unknown, true);
  // The minus goes with the number, as in the Teacher's Guide
  assert.equal(answeredIllustration.steps[0][0].takesSign, true);
  assert.equal(answeredIllustration.steps[0][0].result, '+15');
  assert.equal(answeredIllustration.shown, 2);
});

test('negative substitute practice: every V can be drawn', () => {
  for (let index = 0; index < 6; index++) {
    const { illustration, answeredIllustration } = ask(index);
    for (const drawing of [illustration, answeredIllustration]) {
      if (drawing.name !== 'vee') continue;
      const { tokens, steps, shown, unknown } = drawing;
      assert.doesNotThrow(() => veeCells(tokens, steps, { shown, unknown }));
    }
  }
});

test('negative substitute practice: no blank is left unfilled', () => {
  for (let index = 0; index < 6; index++) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\d?\}/);
  }
});
