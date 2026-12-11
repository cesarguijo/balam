import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[3].exercises[0];
const column = {
  colA: 4,
  colB: 5,
  colC: 7,
  colD: 2,
  colE: 4,
  colF: 6,
  colG: 2,
  colH: 7,
  colI: 3,
  colK: 2,
  colL: 4,
  colM: 4,
  colN: 3,
};
const numbers = {
  bonus: 120,
  pays: [250, 340],
  column,
  minusParens: { takeA: 4, takeK: 2 },
};
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) => text.replaceAll(' ', ' ');

test('column sum practice: exercise 2.6 has seven questions', () => {
  assert.equal(exercise.number, 6);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('column sum practice: each column is added on its own', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['11x', '+3', '11x + 3', '7x − 2', '4x', '−7', '3x + 2'],
  );
});

test('column sum practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('column sum practice: the answered drawing is in columns', () => {
  for (const index of all) {
    assert.equal(ask(index).answeredIllustration.name, 'column-sum');
  }
});
