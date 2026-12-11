import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 23,
);
const hidden = { ux: 4, uy: 5, uh: 2 };
const numbers = { bonus: 120, pays: [250, 340], hidden };
const ask = (caseIndex, given = numbers) =>
  fillTemplate(exercise.practiceTemplate, given, caseIndex);

const all = [0, 1, 2, 3, 4, 5];

test('hidden one practice: exercise 1.23 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('hidden one practice: the minus before a letter is a −1', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['−1', '+5', '+9', '+14', '−7', '−10'],
  );
});

test('hidden one practice: other numbers give other questions', () => {
  const other = { ...numbers, hidden: { ux: 2, uy: 9, uh: 4 } };
  assert.deepEqual(
    all.map((index) => ask(index, other).answer),
    ['−1', '+9', '+11', '+20', '−23', '−8'],
  );
});

test('hidden one practice: the steps others build on stay until right', () => {
  for (const index of [0, 1, 2, 3]) {
    assert.equal(ask(index).mustBeRight, true);
  }
});

test('hidden one practice: three options and a hint without the answer', () => {
  for (const index of all) {
    const { ifWrong, answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.ok(!ifWrong.includes(answer));
  }
});
