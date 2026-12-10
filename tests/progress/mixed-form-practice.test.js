import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

// Exercise 1.11: leaving out both × and ÷ in the same expression
const exercise = CLASSES[4].exercises.find(({ number }) => number === 11);
// Four different letters, none of them "x"
const numbers = { prices: [20, 90, 35, 60], letters: ['n', 'p', 'b', 'm'] };
const ask = (caseIndex) =>
  fillTemplate(exercise.practiceTemplate, numbers, caseIndex);

const mi = (letter) => `<mi>${letter}</mi>`;
const mn = (number) => `<mn>${number}</mn>`;
const mo = (sign) => `<mo>${sign}</mo>`;
const frac = (top, bottom) =>
  `<mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac>`;
const math = (...parts) => `<math>${parts.join('')}</math>`;

test('mixed form: each side of the + changes on its own', () => {
  const { answer, options, mustBeRight, ifWrong } = ask(0);
  assert.ok(hasPractice(exercise));
  assert.equal(answer, math(mn(10), mi('n'), mo('+'), frac(mi('p'), mn(5))));
  // The real mistake: dividing everything
  const all = frac(mn(10) + mi('n') + mo('+') + mi('p'), mn(5));
  assert.ok(options.includes(math(all)));
  assert.equal(mustBeRight, true);
  assert.ok(ifWrong?.includes('10 + 1 = 11'));
});

test('mixed form: with the − the number still goes first', () => {
  const { answer, options } = ask(1);
  assert.equal(answer, math(frac(mi('b'), mn(2)), mo('−'), mn(2), mi('m')));
  assert.ok(
    options.includes(math(frac(mi('b'), mn(2)), mo('−'), mi('m'), mn(2))),
  );
});

test('mixed form: the last one has no hint', () => {
  assert.equal(
    ask(2).answer,
    math(mn(3), mi('p'), mo('−'), frac(mi('n'), mn(4))),
  );
  assert.equal(ask(2).hint, undefined);
});

test('mixed form: three different options and no blank left', () => {
  assert.equal(startPractice([exercise], () => numbers).length, 3);
  for (let index = 0; index < 3; index++) {
    const { prompt, ask: question, ifRight, solution, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(ask(index).answer));
    for (const text of [prompt, question, ifRight, solution]) {
      assert.ok(!/\{\w+\}/.test(String(text)), String(text));
    }
  }
});
