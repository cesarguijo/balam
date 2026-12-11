import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[5].exercises[0];
const division = {
  divA: 2,
  divB: 3,
  divK: 5,
  divC: 2,
  divD: 3,
  divJ: 4,
  divE: 7,
  divF: 3,
  divG: 4,
};
const numbers = { bonus: 120, pays: [250, 340], division };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) => text.replaceAll('\u00a0', ' ');

test('divide practice: exercise 2.9 has seven questions', () => {
  assert.equal(exercise.number, 9);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('divide practice: the numbers divide and the letter stays', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['2x', '2x × 3', '3a', '−2x', '3a', '−t', '−12x'],
  );
});

test('divide practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('divide practice: only the negative divisor uses the mirror', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mirror)),
    [false, false, false, true, false, false, false],
  );
});

test('divide practice: the drawing shows the total, then the layers', () => {
  assert.equal(plain(ask(0).illustration.stackName), '6x');
  assert.equal(ask(0).answeredIllustration.stackName, undefined);
});

test('divide practice: the first five must be right', () => {
  assert.deepEqual(
    all.map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, true, true, true, false, false],
  );
});

test('divide practice: shows how to write it, with other numbers', () => {
  const { notebookExample, items } = exercise;
  assert.ok(!notebookExample.some((line) => items.includes(line)));
});
