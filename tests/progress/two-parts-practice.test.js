import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-2-lesson-1.js';

const exercise = CLASSES.flatMap(({ exercises }) => exercises).find(
  ({ number }) => number === 16,
);
const template = exercise.practiceTemplate;
const numbers = {
  counts: [2, 5],
  prices: [4, 3],
  letters: ['m', 'n', 'p', 't'],
  length: 60,
  pieces: 4,
  digits: [3, 7],
  tickets: [100, 80],
};
const ask = (caseIndex) => fillTemplate(template, numbers, caseIndex);

test('two-parts practice: exercise 1.16 has five questions', () => {
  assert.ok(hasPractice(exercise));
  assert.equal(startPractice([exercise], () => numbers).length, 5);
});

test('two-parts practice: from numbers to letters', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((index) => ask(index).answer),
    ['4 × 2 + 3 × 5', '4m + 3n', '60 − 4p', '10m + n', '100p + 80t'],
  );
});

test('two-parts practice: the subtraction order is a mistake', () => {
  assert.ok(ask(2).options.includes('4p − 60'));
});

test('two-parts practice: joining the letters is the trap of tens and units', () => {
  const question = ask(3);
  assert.ok(question.options.includes('mn'));
  assert.ok(question.mustBeRight);
  assert.ok(question.ifWrong.includes('m × n'));
  assert.ok(!question.ifWrong.includes('10m + n'));
});

test('two-parts practice: the last one has no hint', () => {
  assert.equal(ask(4).hint, undefined);
});

test('two-parts practice: three different options, the answer among them', () => {
  for (let index = 0; index < 5; index++) {
    const { answer, options } = ask(index);
    assert.equal(new Set(options).size, 3);
    assert.ok(options.includes(answer));
  }
});

test('two-parts practice: every question has its bars', () => {
  for (let index = 0; index < 5; index++) {
    assert.equal(ask(index).illustration.name, 'part-bars');
  }
});

test('two-parts practice: the expression appears only once it is solved', () => {
  const { illustration, answeredIllustration } = ask(1);
  assert.deepEqual(
    illustration.rows.map((row) => row.caption),
    ['m azules', 'n rojos'],
  );
  assert.deepEqual(
    answeredIllustration.rows.map((row) => row.caption),
    ['4m', '3n'],
  );
});

test('two-parts practice: a wrong try does not show the solved bars', () => {
  const { illustration, solutionIllustration } = ask(1);
  assert.deepEqual(solutionIllustration, illustration);
});

test('two-parts practice: letters are not drawn as a known number of cells', () => {
  assert.equal(ask(0).illustration.rows[1].cells.length, 5);
  assert.ok(ask(1).illustration.rows[0].cells.includes('···'));
});

test('two-parts practice: other numbers change texts, options and bars', () => {
  const other = {
    ...numbers,
    counts: [3, 4],
    prices: [6, 7],
    letters: ['b', 'c', 'm', 'n'],
  };
  const question = fillTemplate(template, other, 0);
  assert.equal(question.answer, '6 × 3 + 7 × 4');
  assert.deepEqual(question.illustration.rows[1].cells, ['7', '7', '7', '7']);
  assert.ok(!JSON.stringify(question).includes('{'.concat('count')));
});

test('two-parts practice: no blank is left unfilled', () => {
  for (let index = 0; index < 5; index++) {
    assert.doesNotMatch(JSON.stringify(ask(index)), /\{[a-zA-Z]+\d?\}/);
  }
});
