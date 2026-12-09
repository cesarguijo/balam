import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES[3].exercises.find(({ number }) => number === 6);
const template = exercise.practiceTemplate;
// Four different letters, none of them "x"
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex, letters = numbers.letters) =>
  fillTemplate(template, { ...numbers, letters }, caseIndex);

test('product practice: exercise 1.6 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('product practice: the number goes before the letter', () => {
  assert.equal(ask(0).answer, '6n');
  assert.ok(ask(0).options.includes('n6'));
});

test('product practice: the letters are written in alphabetical order', () => {
  // n and p: the product is shown backwards (p × n) and the answer is np
  assert.equal(ask(1).answer, 'np');
  assert.ok(ask(1).ask.includes('p × n'));
  // The same when the fill gives the letters the other way round
  const backwards = ask(1, ['p', 'n', 'b', 'm']);
  assert.equal(backwards.answer, 'np');
  assert.ok(backwards.ask.includes('p × n'));
});

test('product practice: a repeated letter is a power, and 3k is a mistake', () => {
  assert.equal(ask(2).answer, 'b<sup>3</sup>');
  assert.ok(ask(2).options.includes('3b'));
  assert.equal(ask(5).answer, 'n<sup>2</sup>');
});

test('product practice: the parentheses stay', () => {
  assert.equal(ask(3).answer, '5(p + m)');
  assert.ok(ask(3).options.includes('5p + m'));
});

test('product practice: the last cases give no hint', () => {
  assert.equal(ask(4).hint, undefined);
  assert.equal(ask(5).hint, undefined);
});

test('product practice: three options, no repeats, the answer is among them', () => {
  for (let index = 0; index < 6; index++) {
    const { options, answer } = ask(index);
    assert.equal(options.length, 3);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('product practice: no blank is left in the texts', () => {
  for (let index = 0; index < 6; index++) {
    const { prompt, ifRight, solution, hint } = ask(index);
    for (const text of [prompt, ifRight, solution, hint ?? '']) {
      assert.ok(!/\{\w+\}/.test(text), text);
    }
  }
});
