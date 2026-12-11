import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const exercise = CLASSES[3].exercises[1];
const difference = {
  difA: 3,
  difB: 1,
  difE: 4,
  difF: 3,
  difH: 2,
  difI: 4,
};
const numbers = { bonus: 120, pays: [250, 340], difference };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5];
const plain = (text) => text.replaceAll(' ', ' ');

test('subtraction practice: exercise 2.7 has six questions', () => {
  assert.equal(exercise.number, 7);
  assert.ok(hasPractice(exercise));
  assert.equal(exercise.practiceTemplate.cases.length, 6);
});

test('subtraction practice: only the second parenthesis changes', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    ['Al segundo', '3x + 1 − 2x + 2', 'x + 3', '3x + 5', '5x − 3', '5x + 1'],
  );
});

test('subtraction practice: three different options and no blanks', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('subtraction practice: only the second parenthesis is in the tray', () => {
  assert.equal(ask(1).illustration.trayFrom, 2);
  assert.equal(ask(1).mirror, true);
  assert.ok(ask(2).move);
});

test('subtraction practice: the review adds, with no mirror', () => {
  assert.equal(ask(5).answeredIllustration.isMirrored, undefined);
});

test('subtraction practice: only the signs that change are marked', () => {
  const { equation } = ask(2).illustration;
  assert.equal(
    plain(equation).split(' = ')[1],
    "3x + 1 <mark>−</mark> 2x <mark class='notebook__sign'>+</mark> 2",
  );
});

test('subtraction practice: the options give nothing away', () => {
  for (const index of all) {
    assert.doesNotMatch(ask(index).options.join(), /<mark/);
  }
});
