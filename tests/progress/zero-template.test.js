import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[2].exercises.find(({ number }) => number === 4);
const { practiceTemplate } = exercise;
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 0, i),
);
const plain = (text) => String(text).replaceAll(' ', ' ');

test('zero: exercise 3.4 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('zero: the right answer of each step, in order', () => {
  assert.deepEqual(
    steps.map(({ answer }) => plain(answer)),
    ['0', '0', '0', '0', '0', '-5'],
  );
});

test('zero: the options are 0 and the other number with both signs', () => {
  assert.deepEqual(steps[0].options.map(plain).sort(), ['+2', '-2', '0']);
  assert.deepEqual(steps[3].options.map(plain).sort(), ['+8', '-8', '0']);
});

test('zero: the options of every step differ and include the answer', () => {
  for (const { options, answer } of steps) {
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
});

test('zero: a quiet walker is tapped for each minute and never moves', () => {
  assert.equal(steps[0].taps, 2);
  assert.deepEqual(steps[0].illustration.jumps, [0, 0]);
});

test('zero: with no minutes there is nothing to tap', () => {
  assert.equal(steps[1].taps, 0);
  assert.deepEqual(steps[1].illustration.jumps, []);
});

test('zero: a quiet walker "before" is not rewound over empty arrows', () => {
  assert.equal(steps[4].solutionIllustration.rewind, undefined);
});
