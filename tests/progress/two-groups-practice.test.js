import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[8].exercises[1];
const twoGroups = {
  twoA: [3, 2, 4, 2, 5],
  twoB: [3, 2, 4, 5, 3],
  twoC: [4, 3, 2, 5, 2],
  twoD: [5, 2, 7, 3],
  twoE: [6, 3, 5],
  twoF: [4, 3, 2, 6],
  twoReview: [5, 3, 4, 3],
};
const numbers = { bonus: 120, pays: [250, 340], twoGroups };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) => String(text).replaceAll(' ', ' ');

test('two groups: exercise 2.16 has seven questions', () => {
  assert.equal(exercise.number, 16);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('two groups: open both parentheses, then join like terms', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    [
      '11x + 14',
      '3x + 6 + 20x + 12',
      '14x + 16',
      '−2x + 11',
      '5x − 23',
      '6a',
      '12x + 9',
    ],
  );
});

test('two groups: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('two groups: a coefficient of 1 is not written', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /(?<!\d)1[xa]/);
  }
});

test('two groups: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('two groups: the notebook example is not in the task', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
