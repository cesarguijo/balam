import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 21,
);
const numbers = { bonus: 120, pays: [250, 340], squares: { sp: 4, sm: 3 } };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);

const all = [0, 1, 2, 3, 4, 5];

test('square practice: exercise 1.21 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('square practice: the minus stays outside the square', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['a × a', '−(a × a)', '−16', '(−3) × (−3)', '+9', '−9'],
  );
});

test('square practice: every question carries its data', () => {
  assert.match(ask(2).prompt, /a = 4/);
  for (const index of [3, 4, 5]) assert.match(ask(index).prompt, /a = −3/);
});

test('square practice: it never solves the task', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /a = (2|−1)(?!\d)/);
  }
});

test('square practice: three options, and it stays until it is right', () => {
  for (const index of all) {
    const { mustBeRight, ifWrong, answer, options } = ask(index);
    assert.equal(mustBeRight, true);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.ok(!ifWrong.includes(answer));
  }
});

test('square practice: other numbers give other questions', () => {
  const other = { ...numbers, squares: { sp: 6, sm: 5 } };
  const answers = all.map(
    (index) => fillTemplate(exercise.practiceTemplate, other, index).answer,
  );
  assert.deepEqual(answers, [
    'a × a',
    '−(a × a)',
    '−36',
    '(−5) × (−5)',
    '+25',
    '−25',
  ]);
});
