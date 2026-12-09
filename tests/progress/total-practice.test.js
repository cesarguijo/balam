import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[1].exercises.find(({ number }) => number === 3);
const template = exercise.practiceTemplate;
// Four different prices and four different letters
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('total practice: exercise 1.3 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('total practice: one item at a time, mistakes are adding and forgetting', () => {
  const first = ask(0);
  assert.equal(first.answer, '20 × <var>n</var>');
  assert.deepEqual(
    [...first.options].sort(),
    ['20', '20 + <var>n</var>', '20 × <var>n</var>'].sort(),
  );
  // The second item uses its own price and letter
  assert.equal(ask(1).answer, '90 × <var>p</var>');
});

test('total practice: the total adds the two prices', () => {
  const { answer, ifRight } = ask(2);
  assert.equal(answer, '20 × <var>n</var> + 90 × <var>p</var>');
  assert.ok(ifRight.includes('expresión algebraica'));
});

test('total practice: the mistakes are mixed letters and forgetting the second letter', () => {
  const { options } = ask(2);
  assert.deepEqual(
    [...options].sort(),
    [
      '20 × <var>n</var> + 90 × <var>p</var>',
      '20 × <var>p</var> + 90 × <var>n</var>',
      '20 × <var>n</var> + 90',
    ].sort(),
  );
});

test('total practice: the worked step shows both parts', () => {
  const { prompt } = ask(2);
  assert.ok(prompt.includes('20 × <var>n</var>'));
  assert.ok(prompt.includes('90 × <var>p</var>'));
});

test('total practice: other numbers give other questions, none is fixed', () => {
  const other = { prices: [15, 45, 70, 110], letters: ['c', 't', 'm', 'n'] };
  assert.equal(
    fillTemplate(template, other, 3).answer,
    '70 × <var>m</var> + 110 × <var>n</var>',
  );
  // The last one uses a price and a letter from different positions
  assert.equal(
    fillTemplate(template, other, 4).answer,
    '45 × <var>n</var> + 15 × <var>m</var>',
  );
});

test('total practice: the two items never share a letter or the options a repeat', () => {
  for (let index = 0; index < 5; index++) {
    const { options, answer } = ask(index);
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
    assert.ok(options.every((option) => !option.includes('"')));
  }
});
