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
  ({ number }) => number === 19,
);
const template = exercise.practiceTemplate;
const numbers = {
  bonus: 120,
  pays: [250, 340],
  pos: 5,
  neg: 6,
  take: 2,
};
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

const all = [0, 1, 2, 3, 4, 5];

test('opposite practice: exercise 1.19 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('opposite practice: positive a first, then negative a', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['(−1) × a', '(−1) × 5 − 2', '−7', '(−1) × (−6) − 2', '+6', '4'],
  );
});

test('opposite practice: every question starts with the same sentence', () => {
  for (const index of all) {
    const a = index < 3 ? '5' : '−6';
    assert.equal(
      ask(index).prompt,
      `Queremos el valor de −a − 2 cuando a = ${a}.`,
    );
  }
});

test('opposite practice: the drawing does not repeat the data', () => {
  for (const index of [0, 1, 3]) {
    assert.equal(ask(index).illustration.title, undefined);
  }
});

test('opposite practice: no clue comes before the question', () => {
  for (const index of all) assert.equal(ask(index).hint, undefined);
});

test('opposite practice: a question that stays helps without the answer', () => {
  for (const index of all) {
    const { mustBeRight, ifWrong, answer } = ask(index);
    assert.equal(Boolean(ifWrong), Boolean(mustBeRight));
    if (ifWrong) assert.ok(!ifWrong.includes(answer));
  }
});

test('opposite practice: the common mistakes are offered', () => {
  // Two negatives that "cancel" or are subtracted
  assert.ok(ask(2).options.includes('−3'));
  // A negative number without parentheses
  assert.ok(ask(3).options.includes('(−1) × −6 − 2'));
});

test('opposite practice: three different options, even with a = take', () => {
  for (const values of [numbers, { ...numbers, pos: 2 }]) {
    for (const index of all) {
      const { answer, options } = fillTemplate(template, values, index);
      assert.equal(new Set(options).size, 3);
      assert.ok(options.includes(answer));
    }
  }
});

test('opposite practice: every V can be drawn', () => {
  for (const index of all) {
    const { illustration, answeredIllustration } = ask(index);
    for (const drawing of [illustration, answeredIllustration]) {
      if (drawing.name !== 'vee') continue;
      const { tokens, steps, shown, unknown } = drawing;
      assert.doesNotThrow(() => veeCells(tokens, steps, { shown, unknown }));
    }
  }
});

test('opposite practice: no blank is left unfilled', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\d?\}/);
  }
});
