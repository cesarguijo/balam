import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 14,
);
const template = exercise.practiceTemplate;
// Four different prices and four different letters
const numbers = { prices: [20, 90, 35, 60], letters: ['b', 'p', 'c', 't'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);
const sorted = (index) => [...ask(index).options].sort();

test('short product practice: exercise 1.14 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('short product practice: first a number, then n takes its place', () => {
  assert.equal(ask(0).answer, '3 × 3');
  assert.equal(ask(1).answer, '3 × n');
  assert.deepEqual(sorted(1), ['3', '3 + n', '3 × n']);
});

test('short product practice: adding is checked with a number', () => {
  assert.ok(ask(1).solution.includes('3 + 2 = 5'));
});

test('short product practice: without the sign the number goes first', () => {
  assert.equal(ask(2).answer, '3n');
  assert.deepEqual(sorted(2), ['3 + n', '3n', 'n3']);
});

test('short product practice: then other prices and letters', () => {
  assert.equal(ask(3).answer, '20b');
  assert.equal(ask(4).answer, '90p');
  assert.equal(ask(4).hint, undefined);
});

test('short product practice: letters have no box from exercise 1.6 on', () => {
  for (let index = 0; index < 5; index++) {
    assert.ok(!JSON.stringify(ask(index)).includes('<var>'));
  }
});
