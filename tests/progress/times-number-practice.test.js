import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[4].exercises[0];
const times = {
  mulA: 4,
  mulB: 6,
  mulK: 5,
  mulC: 4,
  mulD: 3,
  mulE: 6,
  mulF: 5,
  mulG: 3,
};
const numbers = { bonus: 120, pays: [250, 340], times };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) => text.replaceAll(' ', ' ');

test('times practice: exercise 2.8 has seven questions', () => {
  assert.equal(exercise.number, 8);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('times practice: the numbers multiply and the letter stays', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['12a', '30x', '−8a', '3x y 6x', '6x', '6a', '8a'],
  );
});

test('times practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('times practice: only the negative factors use the mirror', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mirror)),
    [false, false, true, false, true, false, false],
  );
});

test('times practice: the copies are drawn one on top of the other', () => {
  for (const index of [0, 2, 4]) {
    assert.equal(ask(index).illustration.isStacked, true);
    assert.equal(ask(index).answeredIllustration.isStacked, true);
  }
});

test('times practice: the pattern comes right before minus times minus', () => {
  const { rows } = ask(3).illustration;
  assert.deepEqual(
    rows.map(([, result]) => result),
    ['−6x', '−3x', '0', '?', '?'],
  );
  assert.equal(ask(3).mustBeRight, true);
});

test('times practice: shows how to write it, with other numbers', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
