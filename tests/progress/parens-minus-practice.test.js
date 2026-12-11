import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[2].exercises[2];
const minusParens = {
  refA: 1,
  refK: 1,
  takeA: 4,
  takeK: 2,
  joinB: 3,
  joinC: 2,
  joinK: 1,
  openD: 4,
  openE: 2,
  openF: 3,
  loseG: 2,
  loseH: 3,
  plusI: 3,
  plusK: 2,
  zeroM: 2,
  zeroK: 3,
};
const numbers = { bonus: 120, pays: [250, 340], minusParens };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6];
const plain = (text) => text.replaceAll(' ', ' ');

test('minus parenthesis practice: exercise 2.5 has seven questions', () => {
  assert.equal(exercise.number, 5);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 7);
});

test('minus parenthesis practice: every sign inside changes', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['−x + 1', '3x + 2', '5y − 1', '4a − 2a + 3', 'x − 3', '4a − 2', '3'],
  );
});

test('minus parenthesis practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('minus parenthesis practice: the reflection is not named at first', () => {
  const { illustration, answeredIllustration } = ask(0);
  assert.equal(illustration.isMirrored, true);
  assert.equal(illustration.isUnnamed, true);
  assert.equal(answeredIllustration.isUnnamed, undefined);
});

test('minus parenthesis practice: a button puts the mirror in screen 1', () => {
  assert.equal(ask(0).mirror, true);
});

test('minus parenthesis practice: the step is written beside the mirror', () => {
  const { illustration, answeredIllustration } = ask(1);
  assert.equal(plain(illustration.equation), '4x − (x − 2) = 4x − x + 2');
  assert.equal(plain(answeredIllustration.result), '= 3x + 2');
});

test('minus parenthesis practice: the review has no mirror', () => {
  assert.equal(ask(5).answeredIllustration.isMirrored, undefined);
});

test('minus parenthesis practice: the blocks move in screens 2 and 3', () => {
  assert.deepEqual(
    all.filter((index) => ask(index).move),
    [1, 2],
  );
});
