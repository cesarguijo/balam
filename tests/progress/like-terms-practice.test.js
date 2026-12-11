import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const [exercise] = CLASSES[1].exercises;
const like = {
  lj: 4,
  lk: 2,
  la: 5,
  lb: 2,
  lc: 3,
  ld: 2,
  le: 8,
  lf: 3,
  lg: 5,
  lh: 3,
  li: 8,
};
const numbers = { bonus: 120, pays: [250, 340], like };
const ask = (caseIndex, given = numbers) =>
  fillTemplate(exercise.practiceTemplate, given, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

test('like terms practice: exercise 2.2 has ten questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 10);
});

test('like terms practice: the coefficients add and the letter stays', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    [
      'x',
      '4x',
      '−2x',
      '7 bloques',
      '7x',
      'No, se queda 3x\u00a0+\u00a02y',
      '7 baches',
      '−7x',
      '−8a',
      '5y',
    ],
  );
});

test('like terms practice: other numbers give other questions', () => {
  const other = {
    ...numbers,
    like: {
      lj: 5,
      lk: 3,
      la: 3,
      lb: 4,
      lc: 5,
      ld: 3,
      le: 5,
      lf: 2,
      lg: 6,
      lh: 5,
      li: 7,
    },
  };
  assert.deepEqual(
    all.map((index) => ask(index, other).answer),
    [
      'x',
      '5x',
      '−3x',
      '7 bloques',
      '7x',
      'No, se queda 5x\u00a0+\u00a03y',
      '4 baches',
      '−4x',
      '−8a',
      '2y',
    ],
  );
});

test('like terms practice: the drawing has the numbers of the question', () => {
  const { terms } = ask(6).illustration;
  assert.deepEqual(
    terms.map(({ coefficient }) => Number(coefficient)),
    [1, -8],
  );
});

test('like terms practice: the steps others build on stay until right', () => {
  for (const index of [0, 1, 2, 3, 4, 5, 6, 7]) {
    assert.equal(ask(index).mustBeRight, true);
  }
});

test('like terms practice: three different options, the right one among them', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('like terms practice: only the first sum and fill move blocks', () => {
  assert.deepEqual(all.map((index) => ask(index).move).filter(Boolean), [
    'join',
    'fill',
  ]);
});

test('like terms practice: no "y" right before an expression', () => {
  for (const index of all) {
    const { prompt, solution } = ask(index);
    assert.doesNotMatch(`${prompt} ${solution}`, / y [−(]| x y y /);
  }
});
