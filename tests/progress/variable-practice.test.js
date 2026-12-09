import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[2].exercises.find(({ number }) => number === 5);
const template = exercise.practiceTemplate;
// Four different letters (prices are not used here)
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('variable practice: exercise 1.5 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('variable practice: the answer is the letter, in its box', () => {
  assert.equal(ask(0).answer, '<var>n</var>');
  assert.equal(ask(1).answer, '<var>p</var>');
  assert.equal(ask(3).answer, '<var>m</var>');
});

test('variable practice: the × sign is one of the mistakes (it looks like an x)', () => {
  assert.ok(ask(1).options.includes('×'));
});

test('variable practice: a fraction is one of the mistakes', () => {
  assert.ok(ask(2).options.some((option) => option.includes('<mfrac>')));
});

test('variable practice: the last cases give no hint', () => {
  assert.equal(ask(3).hint, undefined);
  assert.equal(ask(4).hint, undefined);
});

test('variable practice: three options, no repeats, the answer is among them', () => {
  for (let index = 0; index < 5; index++) {
    const { options, answer } = ask(index);
    assert.equal(options.length, 3);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('variable practice: the letter is in one box only', () => {
  for (let index = 0; index < 5; index++) {
    const { prompt, ifRight, solution } = ask(index);
    for (const text of [prompt, ifRight, solution]) {
      assert.ok(!text.includes('<var><var>'), text);
      assert.ok(!text.includes('{letter}'), text);
    }
  }
});
