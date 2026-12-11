import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 20,
);
const template = exercise.practiceTemplate;
const numbers = {
  bonus: 120,
  pays: [250, 340],
  n: 3,
  q1: 5,
  q2: 6,
};
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

const all = [0, 1, 2, 3, 4];
const fraction = (top, bottom) =>
  `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`;

test('quotient practice: exercise 1.20 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('quotient practice: first a positive top, then a negative one', () => {
  assert.deepEqual(
    all.map((index) => ask(index).answer),
    ['15 ÷ x', fraction(15, '−3'), '−5', fraction('−18', '−3'), '+6'],
  );
});

test('quotient practice: every question carries its data', () => {
  for (const index of all) {
    const { prompt } = ask(index);
    assert.match(prompt, /^Queremos el valor de <math>/);
    assert.match(prompt, /cuando x = −3\.$/);
    assert.ok(prompt.includes(index < 3 ? '15' : '18'));
  }
});

test('quotient practice: the letter is marked until the number goes in', () => {
  assert.deepEqual(ask(1).illustration, {
    name: 'slot-fraction',
    top: '15',
    slot: 'x',
  });
  assert.equal(ask(1).answeredIllustration.slot, '−3');
});

test('quotient practice: every question stays until it is right', () => {
  for (const index of all) {
    const { mustBeRight, ifWrong, answer, hint } = ask(index);
    assert.equal(mustBeRight, true);
    assert.equal(hint, undefined);
    assert.ok(!ifWrong.includes(answer));
  }
});

test('quotient practice: the common mistakes are offered', () => {
  // Multiplying or adding instead of dividing
  assert.ok(ask(2).options.includes('−45'));
  assert.ok(ask(4).options.includes('−21'));
  // The sign of the number gets lost
  assert.ok(ask(1).options.includes(fraction(15, 3)));
});

test('quotient practice: three different options with any numbers', () => {
  for (let n = 3; n <= 5; n++) {
    for (let q1 = 2; q1 <= 6; q1++) {
      for (let q2 = 2; q2 <= 6; q2++) {
        for (const index of all) {
          const values = { ...numbers, n, q1, q2 };
          const { answer, options } = fillTemplate(template, values, index);
          assert.equal(new Set(options).size, 3);
          assert.ok(options.includes(answer));
        }
      }
    }
  }
});

test('quotient practice: no blank is left unfilled', () => {
  for (const index of all) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\d?\}/);
  }
});
