import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 17,
);
const template = exercise.practiceTemplate;
const numbers = { bonus: 120, pays: [250, 340], expense: 80 };
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('substitute practice: exercise 1.17 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('substitute practice: from the expression to its value', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((index) => ask(index).answer),
    ['a + 120', '250 + 120', '370', '460', '170'],
  );
});

test('substitute practice: the first two steps must be right', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((index) => Boolean(ask(index).mustBeRight)),
    [true, true, false, false, false],
  );
});

test('substitute practice: writing the number next to the letter is a mistake', () => {
  assert.ok(ask(1).options.includes('250a + 120'));
  assert.ok(ask(2).options.includes('250120'));
});

test('substitute practice: three different options, the answer among them', () => {
  for (let index = 0; index < 5; index++) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('substitute practice: the number takes the place of the letter, marked', () => {
  const { illustration, answeredIllustration } = ask(1);
  assert.deepEqual(illustration.parts[0], {
    text: 'a',
    label: 'pago',
    isVariable: true,
  });
  assert.deepEqual(answeredIllustration.parts[0], {
    text: '250',
    label: 'pago',
    isNew: true,
  });
  assert.equal(answeredIllustration.result, undefined);
});

test('substitute practice: a wrong try does not show the number placed', () => {
  const { illustration, solutionIllustration } = ask(1);
  assert.deepEqual(solutionIllustration, illustration);
});

test('substitute practice: the table compares the two values at the end', () => {
  const { answeredIllustration } = ask(3);
  assert.equal(answeredIllustration.name, 'value-table');
  assert.deepEqual(answeredIllustration.rows, [
    ['250', '370'],
    ['340', '460'],
  ]);
});

test('substitute practice: the last one has no hint', () => {
  assert.equal(ask(4).hint, undefined);
});

test('substitute practice: no blank is left unfilled', () => {
  for (let index = 0; index < 5; index++) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\d?\}/);
  }
});
