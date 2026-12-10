import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

// Exercise 1.10: writing a fraction with the ÷ sign
const exercise = CLASSES[4].exercises.find(({ number }) => number === 10);
// Four different letters, none of them "x"
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);
const divided = (first, second) => `<math>${first}<mo>÷</mo>${second}</math>`;

test('division form: what is on top is written first', () => {
  const { answer, options } = ask(0);
  assert.ok(hasPractice(exercise));
  assert.equal(answer, divided('<mi>n</mi>', '<mn>5</mn>'));
  assert.ok(options.includes(divided('<mn>5</mn>', '<mi>n</mi>')));
  assert.equal(new Set(options).size, 3);
});

const mi = (letter) => `<mi>${letter}</mi>`;
const mn = (number) => `<mn>${number}</mn>`;
const grouped = (a, sign, b) =>
  `<mo>(</mo>${mi(a)}<mo>${sign}</mo>${mi(b)}<mo>)</mo>`;

test('division form: exercise 1.10 has four questions', () => {
  assert.equal(startPractice([exercise], () => numbers).length, 4);
});

test('division form: a number on top is also written first', () => {
  assert.equal(ask(1).answer, divided(mn(2), mi('b')));
  assert.ok(ask(1).options.includes(divided(mi('b'), mn(2))));
});

test('division form: a sum on top needs parentheses', () => {
  const { answer, options, mustBeRight, ifWrong } = ask(2);
  assert.equal(answer, divided(grouped('m', '+', 'p'), mn(2)));
  assert.ok(options.includes(divided('<mi>m</mi><mo>+</mo><mi>p</mi>', mn(2))));
  assert.equal(mustBeRight, true);
  assert.ok(ifWrong?.includes('m = 4'));
});

test('division form: a difference, with no hint', () => {
  assert.equal(ask(3).answer, divided(grouped('n', '−', 'b'), mn(5)));
  assert.equal(ask(3).hint, undefined);
});

test('division form: three different options and no blank left', () => {
  for (let index = 0; index < 4; index++) {
    const { prompt, ask: question, ifRight, solution, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(ask(index).answer));
    for (const text of [prompt, question, ifRight, solution]) {
      assert.ok(!/\{\w+\}/.test(String(text)), String(text));
    }
  }
});
