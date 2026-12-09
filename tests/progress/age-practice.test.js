import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[2].exercises.find(({ number }) => number === 4);
const template = exercise.practiceTemplate;
// Four different prices and four different letters
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('age practice: exercise 1.4 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('age practice: "in some years" adds; the mistakes multiply and subtract', () => {
  const { answer, options } = ask(0);
  assert.equal(answer, '<var>n</var> + 4');
  assert.deepEqual(
    [...options].sort(),
    ['<var>n</var> + 4', '4 × <var>n</var>', '<var>n</var> − 4'].sort(),
  );
});

test('age practice: "some years ago" subtracts; the mistakes turn it around and add', () => {
  const { answer, options } = ask(1);
  assert.equal(answer, '<var>p</var> − 5');
  assert.deepEqual(
    [...options].sort(),
    ['<var>p</var> − 5', '5 − <var>p</var>', '<var>p</var> + 5'].sort(),
  );
});

test('age practice: the price case multiplies, among adding and forgetting the amount', () => {
  const { answer, options } = ask(3);
  assert.equal(answer, '20 × <var>m</var>');
  assert.deepEqual(
    [...options].sort(),
    ['20 × <var>m</var>', '20 + <var>m</var>', '20'].sort(),
  );
});

test('age practice: the last cases give no hint', () => {
  assert.equal(ask(2).hint, undefined);
  assert.equal(ask(4).hint, undefined);
});

test('age practice: no question repeats an option and all include the answer', () => {
  for (let index = 0; index < 5; index++) {
    const { options, answer } = ask(index);
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
});

test('age practice: the letter is in one box only, in the texts and the options', () => {
  for (let index = 0; index < 5; index++) {
    const { prompt, ask: asked, options } = ask(index);
    for (const text of [prompt, asked, ...options]) {
      assert.ok(!text.includes('<var><var>'), text);
    }
  }
  assert.ok(ask(0).prompt.includes('<var>n</var>'));
});
