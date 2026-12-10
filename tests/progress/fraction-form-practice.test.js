import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

// Exercise 1.9: writing a division as a fraction
const exercise = CLASSES[4].exercises.find(({ number }) => number === 9);
// Four different letters, none of them "x"
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const over = (top, bottom) =>
  `<math><mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac></math>`;
const mi = (letter) => `<mi>${letter}</mi>`;
const mn = (number) => `<mn>${number}</mn>`;
const sum = (a, b) => `${mi(a)}<mo>+</mo>${mi(b)}`;

test('fraction form: exercise 1.9 has six questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 6);
});

test('fraction form: what is divided goes on top', () => {
  assert.equal(ask(0).answer, over(mi('n'), mn(5)));
  assert.ok(ask(0).options.includes(over(mn(5), mi('n'))));
  assert.ok(ask(0).ask.includes('n ÷ 5'));
});

test('fraction form: a number divided by a letter', () => {
  assert.equal(ask(1).answer, over(mn(5), mi('n')));
  assert.ok(ask(1).options.includes(over(mi('n'), mn(5))));
});

test('fraction form: two letters keep their order', () => {
  assert.equal(ask(2).answer, over(mi('b'), mi('m')));
  assert.ok(ask(2).options.includes(over(mi('m'), mi('b'))));
});

test('fraction form: the bar groups the whole sum', () => {
  assert.equal(ask(3).answer, over(sum('m', 'p'), mn(6)));
  assert.ok(ask(3).ask.includes('(m + p) ÷ 6'));
});

test('fraction form: dividing is multiplying by one over the number', () => {
  assert.equal(ask(4).answer, `${over(mn(1), mn(7))}<math><mi>n</mi></math>`);
});

test('fraction form: the last question has no hint', () => {
  assert.equal(ask(5).hint, undefined);
});

test('fraction form: three different options and no blank left', () => {
  for (let index = 0; index < 6; index++) {
    const {
      prompt,
      ask: question,
      ifRight,
      solution,
      hint,
      options,
      answer,
    } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
    for (const text of [prompt, question, ifRight, solution, hint ?? '']) {
      assert.ok(!/\{\w+\}/.test(text), text);
    }
  }
});
