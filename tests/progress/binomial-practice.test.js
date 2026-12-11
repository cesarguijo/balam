import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[6].exercises[0];
const binomial = {
  binA: 2,
  binB: 3,
  binC: 3,
  binD: 4,
  binE: [4, 5, 3],
  binF: [3, 2, 4],
  binG: [5, 3, 6],
  binH: [3, 5, 4],
  binReview: 2,
};
const numbers = { bonus: 120, pays: [250, 340], binomial };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) =>
  String(text)
    .replaceAll(' ', ' ')
    .replace(/<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g, '$1/$2')
    .replace(/<[^>]+>/g, '');

test('binomial practice: exercise 2.11 has seven questions', () => {
  assert.equal(exercise.number, 11);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('binomial practice: the number multiplies both terms', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    [
      '4x + 6',
      '6x − 8',
      '3 × 4x + 3 × 5',
      '12x + 8',
      '30x − 18',
      '12x − 20',
      '6x',
    ],
  );
});

test('binomial practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('binomial practice: only the first two have copies drawn', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).illustration.isStacked)),
    [true, true, false, false, false, false, false],
  );
});

test('binomial practice: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('binomial practice: shows how to write it, with other numbers', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});

const oppositeExercise = CLASSES[6].exercises[1];
const mirrored = {
  oppA: 2,
  oppB: 3,
  oppC: 3,
  oppD: 5,
  oppE: [2, 5, 3],
  oppF: [4, 3, 5],
  oppG: [3, 2],
  oppH: [5, 4, 6],
  oppReview: [3, 2, 4],
};
const askOpposite = (caseIndex) =>
  fillTemplate(
    oppositeExercise.practiceTemplate,
    { ...numbers, mirrored },
    caseIndex,
  );

test('negative factor: both terms change sign', () => {
  assert.equal(oppositeExercise.number, 12);
  assert.deepEqual(
    all.map((index) => plain(askOpposite(index).answer)),
    [
      '−4x − 6',
      '−6x + 10',
      '(−3) × 2x + (−3) × (−5)',
      '−20x + 15',
      '−3x + 2',
      '−30x − 24',
      '12x − 8',
    ],
  );
});

test('negative factor: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = askOpposite(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(askOpposite(index)), /\{[a-zA-Z]+\}/);
  }
});

test('negative factor: the first two put a mirror on the copies', () => {
  for (const index of [0, 1]) {
    const { mirror, illustration } = askOpposite(index);
    assert.ok(mirror);
    assert.ok(illustration.isMirrored && illustration.isStacked);
    assert.ok(illustration.isUnnamed);
  }
  assert.deepEqual(
    all.map((index) => Boolean(askOpposite(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('negative factor: the notebook example is not in the task', () => {
  const { notebookExample, items } = oppositeExercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
