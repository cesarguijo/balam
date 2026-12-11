import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[7].exercises[0];
const portion = {
  parA: [2, 3],
  parC: [3, 2],
  parE: [2, 3],
  parG: [3, 4, 2, 3],
  parH: [3, 4, 4, 1],
  parI: [2, 5, 3, 2],
  parReview: [3, 2, 5],
};
const numbers = { bonus: 120, pays: [250, 340], portion };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) =>
  String(text)
    .replaceAll('\u00a0', ' ')
    .replace(/<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g, '$1/$2')
    .replace(/<[^>]+>/g, '');

test('fraction times two terms: exercise 2.13 has seven questions', () => {
  assert.equal(exercise.number, 13);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('fraction times two terms: divide by the bottom, multiply by the top', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    [
      '2x + 3',
      '6x + 4',
      '4x − 6',
      '(8x ÷ 4) × 3 − (12 ÷ 4) × 3',
      '−12x + 3',
      '6x − 4',
      '−6x − 15',
    ],
  );
});

test('fraction times two terms: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('fraction times two terms: the first three have layers drawn', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).illustration.isStacked)),
    [true, true, true, false, false, false, false],
  );
  assert.equal(ask(1).illustration.terms.length, 6);
});

test('fraction times two terms: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('fraction times two terms: the notebook example is not in the task', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
