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

// Exercise 1.7: the rules for 1 and −1
const ruleExercise = CLASSES[3].exercises.find(({ number }) => number === 7);
const askRule = (caseIndex) =>
  fillTemplate(ruleExercise.practiceTemplate, numbers, caseIndex);

test('product practice: exercise 1.7 has six questions', () => {
  assert.equal(startPractice([ruleExercise], () => numbers).length, 6);
});

test('product practice: the 1 is not written', () => {
  assert.equal(askRule(0).answer, 'n');
  assert.ok(askRule(0).options.includes('1n'));
  assert.ok(askRule(0).ask.includes('1 × n'));
  // The same rule with the 1 on the right side
  assert.equal(askRule(1).answer, 'p');
  assert.ok(askRule(1).ask.includes('p × 1'));
});

test('product practice: from −1 only the sign is left', () => {
  assert.equal(askRule(2).answer, '−b');
  assert.ok(askRule(2).options.includes('−1b'));
  assert.equal(askRule(3).answer, '−m');
  assert.ok(askRule(3).ask.includes('m × (−1)'));
});

test('product practice: 1.7 ends without hints and leaves no blank', () => {
  assert.equal(askRule(4).hint, undefined);
  assert.equal(askRule(5).hint, undefined);
  for (let index = 0; index < 6; index++) {
    const {
      prompt,
      ask: question,
      ifRight,
      solution,
      hint,
      options,
    } = askRule(index);
    assert.equal(new Set(options).size, 3);
    for (const text of [prompt, question, ifRight, solution, hint ?? '']) {
      assert.ok(!/\{\w+\}/.test(text), text);
    }
  }
});

// Exercise 1.8: the way back, putting the × sign again
const expandExercise = CLASSES[3].exercises.find(({ number }) => number === 8);
const askExpand = (caseIndex) =>
  fillTemplate(expandExercise.practiceTemplate, numbers, caseIndex);

test('product practice: exercise 1.8 has seven questions', () => {
  assert.equal(startPractice([expandExercise], () => numbers).length, 7);
});

test('product practice: the × sign comes back', () => {
  assert.equal(askExpand(0).answer, '7 × n');
  assert.ok(askExpand(0).options.includes('7 + n'));
  assert.ok(askExpand(0).ask.includes('7n'));
});

test('product practice: a power is the letter repeated, not times 2', () => {
  assert.equal(askExpand(1).answer, 'p × p');
  assert.ok(askExpand(1).options.includes('p × 2'));
});

test('product practice: a lone sign is a hidden −1', () => {
  assert.equal(askExpand(2).answer, '−1 × b');
  assert.ok(askExpand(2).options.includes('1 × b'));
});

test('product practice: 2y² is done in two steps', () => {
  assert.equal(askExpand(3).answer, '4 × m<sup>2</sup>');
  assert.equal(askExpand(3).mustBeRight, true);
  assert.equal(askExpand(4).answer, '4 × m × m');
  assert.ok(askExpand(4).options.includes('4 × m × 4'));
});

test('product practice: 1.8 ends without hints and leaves no blank', () => {
  assert.equal(askExpand(5).hint, undefined);
  assert.equal(askExpand(6).hint, undefined);
  for (let index = 0; index < 7; index++) {
    const {
      prompt,
      ask: question,
      ifRight,
      solution,
      hint,
      options,
    } = askExpand(index);
    assert.equal(new Set(options).size, 3);
    for (const text of [prompt, question, ifRight, solution, hint ?? '']) {
      assert.ok(!/\{\w+\}/.test(text), text);
    }
  }
});
