import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[2].exercises[1];
const parens = {
  pa: 3,
  pb: 2,
  ya: 5,
  yb: 1,
  yc: 2,
  yd: 3,
  qa: 4,
  qb: 1,
  qc: 3,
  ra: 5,
  rb: 2,
  rc: 3,
};
const numbers = { bonus: 120, pays: [250, 340], parens };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4];
const plain = (text) => text.replaceAll(' ', ' ');

test('plus parenthesis practice: exercise 2.4 has five questions', () => {
  assert.equal(exercise.number, 4);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 5);
});

test('plus parenthesis practice: the signs inside do not change', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['3x + 2 − x', '2x + 2', '3y − 4', 'a + 1', '2y − 3'],
  );
});

test('plus parenthesis practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('plus parenthesis practice: the tray is emptied in screen 1', () => {
  const { illustration, answeredIllustration } = ask(0);
  assert.equal(illustration.trayFrom, 1);
  assert.equal(answeredIllustration.trayFrom, undefined);
  assert.equal(answeredIllustration.isApart, true);
});

test('plus parenthesis practice: the blocks move in screens 2 and 3', () => {
  assert.deepEqual(
    all.filter((index) => ask(index).move),
    [1, 2],
  );
});
