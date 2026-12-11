import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[7].exercises[1];
const split = {
  quoA: [2, 3],
  quoC: [3, 2],
  quoE: [4, 3, 2],
  quoG: [2, 3, 4, 3],
  quoH: [3, 4, 2, 1],
  quoI: [3, 5, 2, 3],
  quoReview: [2, 3, 4, 1],
};
const numbers = { bonus: 120, pays: [250, 340], split };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) =>
  String(text)
    .replaceAll(' ', ' ')
    .replace(/<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g, '$1/$2')
    .replace(/<[^>]+>/g, '');

test('two terms divided: exercise 2.14 has seven questions', () => {
  assert.equal(exercise.number, 14);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('two terms divided: the divisor goes to both terms', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['2x + 3', '−3x + 2', '−4x − 3', '× + 3/2', '8x − 4', '−10x + 15', '8x − 2'],
  );
});

test('two terms divided: the fourth is turned over with the buttons', () => {
  const question = ask(3);
  assert.equal(question.input, 'invert');
  assert.equal(plain(question.invert.term), '(8x − 6)');
});

test('two terms divided: three different options and no blanks', () => {
  for (const index of all.filter((i) => i !== 3)) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('two terms divided: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('two terms divided: the notebook example is not in the task', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
