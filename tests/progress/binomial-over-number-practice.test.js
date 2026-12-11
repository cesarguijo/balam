import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[8].exercises[0];
const over = {
  ovrA: [2, 3],
  ovrB: [3, 5, 2],
  ovrC: [4, 3, 5, 1],
  ovrD: [7, 2, 3, 5],
  ovrE: [4, 3, 5, 3],
  ovrF: [4, 3, 5],
  ovrReview: [2, 5, 4],
};
const numbers = { bonus: 120, pays: [250, 340], over };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) =>
  String(text)
    .replaceAll(' ', ' ')
    .replace(/<mfrac><mrow>(.*?)<\/mrow><mn>(\d+)<\/mn><\/mfrac>/g, '($1)/$2')
    .replace(/<[^>]+>/g, '');

test('binomial over a number: exercise 2.15 has seven questions', () => {
  assert.equal(exercise.number, 15);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('binomial over a number: simplify, then both terms', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    [
      '6x + 9',
      '6x + 10',
      '3(5x + 1)',
      '6x − 10',
      '−15x − 9',
      '(−3x−5)/2',
      '−2x − 5',
    ],
  );
});

test('binomial over a number: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('binomial over a number: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('binomial over a number: the notebook example is not in the task', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
