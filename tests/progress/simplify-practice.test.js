import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-2.js';

const [exercise] = CLASSES[2].exercises;
const simplify = {
  sn: 3,
  sa: 2,
  sb: 3,
  ma: 3,
  mb: 2,
  mc: 1,
  md: 1,
  oa: 5,
  ob: 4,
  oc: 3,
  od: 1,
  za: 4,
  zb: 3,
  zc: 2,
  ga: 9,
  gb: 4,
  gc: 6,
  gd: 2,
  ha: 7,
  hb: 4,
  hc: 3,
};
const numbers = { bonus: 120, pays: [250, 340], simplify };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const all = [0, 1, 2, 3, 4, 5, 6, 7];
const plain = (text) => text.replaceAll(' ', ' ');

test('simplify practice: exercise 2.3 has eight questions', () => {
  assert.equal(exercise.number, 3);
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 8);
});

test('simplify practice: letters with letters and numbers with numbers', () => {
  assert.deepEqual(
    all.map((index) => plain(ask(index).answer)),
    [
      '3',
      'No, se queda 2x + 3',
      '4x + 3',
      '−5x + 3x + 4 − 1',
      '−2x + 3',
      '−5',
      '15y − 2',
      '2a − 3',
    ],
  );
});

test('simplify practice: three different options, the right one among them', () => {
  for (const index of all) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('simplify practice: no blank is left without its number', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\}/);
  }
});

test('simplify practice: the blocks move in screens 3, 5 and 6', () => {
  assert.deepEqual(
    all.filter((index) => ask(index).move),
    [2, 4, 5],
  );
});

test('simplify practice: the steps others build on stay until right', () => {
  for (const index of [0, 1, 2, 3, 4, 5]) {
    assert.equal(ask(index).mustBeRight, true);
  }
});

test('simplify practice: the feedback of 4, 7 and 8 shows the blocks', () => {
  for (const index of [3, 6, 7]) {
    const { illustration, answeredIllustration } = ask(index);
    assert.equal(illustration.name, 'slot-expression');
    assert.equal(answeredIllustration.name, 'piles-and-holes');
  }
});
