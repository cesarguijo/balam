import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const [exercise] = CLASSES[0].exercises;
const terms = { ta: 5, tb: 7, tc: 6, td: 3, tn: 5 };
const numbers = { bonus: 120, pays: [250, 340], terms };
const ask = (caseIndex, given = numbers) =>
  fillTemplate(exercise.practiceTemplate, given, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const half = (n) => `<math><mfrac><mn>1</mn><mn>${n}</mn></mfrac></math>`;

test('terms practice: exercise 2.1 has seven questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 7);
});

test('terms practice: the minus goes with its term', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['5x, −7', '5', '1', '−6', '−1', half(5), 'x, −6y, 3'],
  );
});

test('terms practice: other numbers give other questions', () => {
  const other = { ...numbers, terms: { ta: 8, tb: 4, tc: 5, td: 7, tn: 2 } };
  assert.deepEqual(
    all.map((index) => ask(index, other).answer),
    ['8x, −4', '8', '1', '−5', '−1', half(2), 'x, −5y, 7'],
  );
});

test('terms practice: the steps others build on stay until right', () => {
  for (const index of [0, 1, 2, 3]) {
    assert.equal(ask(index).mustBeRight, true);
  }
});

test('terms practice: three different options, the right one among them', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});
