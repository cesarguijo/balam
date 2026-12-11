import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 22,
);
const letters = { xp: 3, ym: 5, xr: 4, ys: 1, half: 2 };
const numbers = { bonus: 120, pays: [250, 340], letters };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);

const all = [0, 1, 2, 3, 4, 5];

test('two letters practice: exercise 1.22 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('two letters practice: each letter gets its own number', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['2 × 3 + (−5)', '+1', '+10', '+13', '+5', '−6'],
  );
});

test('two letters practice: every question carries its data', () => {
  for (const index of [0, 1, 3]) {
    assert.match(ask(index).prompt, /x = 3, y = −5/);
  }
  assert.match(ask(4).prompt, /x = −4, y = 1/);
});

test('two letters practice: it never solves the task', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /a = −2(?!\d)|b = 6(?!\d)/);
  }
});

test('two letters practice: the steps others build on stay until right', () => {
  for (const index of [0, 2, 3]) assert.equal(ask(index).mustBeRight, true);
});

test('two letters practice: three options and a hint without the answer', () => {
  for (const index of all) {
    const { ifWrong, answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.ok(!ifWrong.includes(answer));
  }
});

test('two letters practice: the values are worked out with the V', () => {
  for (const index of [1, 3]) {
    const { illustration, answeredIllustration } = ask(index);
    assert.equal(illustration.name, 'vee');
    assert.equal(illustration.unknown, true);
    assert.equal(answeredIllustration.name, 'vee');
    assert.equal(answeredIllustration.unknown, undefined);
    assert.equal(
      answeredIllustration.steps.at(-1)[0].result,
      ask(index).answer,
    );
  }
  // In x − 2y the minus goes with the 2
  assert.equal(ask(3).illustration.steps[0][0].takesSign, true);
});

test('two letters practice: other numbers give other questions', () => {
  const other = {
    ...numbers,
    letters: { xp: 4, ym: 9, xr: 5, ys: 2, half: 3 },
  };
  const answers = all.map(
    (index) => fillTemplate(exercise.practiceTemplate, other, index).answer,
  );
  assert.deepEqual(answers, ['2 × 4 + (−9)', '−1', '+18', '+22', '+7', '−9']);
});
