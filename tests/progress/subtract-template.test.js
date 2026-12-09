import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate } = CLASSES[4].exercises[0];
const fillAll = (sizes) =>
  practiceTemplate.cases.map((_, i) =>
    fillTemplate(practiceTemplate, sizes, i),
  );
const steps = fillAll({ first: 2, second: 3 });
/** Non-breaking spaces as normal ones, to read the test. */
const plain = (text) => text.replaceAll(' ', ' ');

test('subtract: the right answer of each step, in order', () => {
  assert.deepEqual(
    steps.map(({ answer }) => plain(String(answer))),
    [
      '(+3)',
      '(-2) + (+3)',
      '(-2) + (-3)',
      'La resta pasa a suma y el segundo número a su opuesto.',
      '-1',
      '-5',
    ],
  );
});

test('subtract: options are never repeated and no blank is left', () => {
  for (let first = 2; first <= 9; first += 1) {
    for (let second = 2; second <= 9; second += 1) {
      if (first === second) continue;
      for (const question of fillAll({ first, second })) {
        const { options, answer } = question;
        assert.equal(new Set(options).size, options.length);
        assert.ok(options.includes(answer));
        assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
      }
    }
  }
});

test('subtract: only the rule must be right to go on', () => {
  assert.deepEqual(
    steps.map(({ mustBeRight }) => Boolean(mustBeRight)),
    [false, false, false, true, false, false],
  );
});

test('subtract: the rule compares the three subtractions just rewritten', () => {
  const read = steps[3].illustration.lines.map((pair) =>
    pair.map((line) => line.replace(/<[^>]*>/g, '')),
  );

  assert.deepEqual(read, [
    ['(+2) - (-3)', '= (+2) + (+3)'],
    ['(-2) - (-3)', '= (-2) + (+3)'],
    ['(-2) - (+3)', '= (-2) + (-3)'],
  ]);
});

const withZero = CLASSES[4].exercises[1].practiceTemplate;
const zeroSteps = (sizes) =>
  withZero.cases.map((_, i) => fillTemplate(withZero, sizes, i));

test('subtract with zero: the right answer of each step, in order', () => {
  assert.deepEqual(
    zeroSteps({ first: 4, second: 6 }).map(({ answer }) =>
      plain(String(answer)),
    ),
    ['+4', '0 + (-4)', '-4', '+6', 'El número queda igual.', 'Da su opuesto.'],
  );
});

test('subtract with zero: each rule is asked over its own case', () => {
  const read = zeroSteps({ first: 4, second: 6 })
    .slice(4)
    .map(({ illustration }) =>
      illustration.lines.map((pair) => pair.map(plain)),
    );

  assert.deepEqual(read, [[['(+4) - 0', '= +4']], [['0 - (+4)', '= -4']]]);
});

test('subtract with zero: options are never repeated and no blank is left', () => {
  for (let first = 2; first <= 9; first += 1) {
    for (let second = 2; second <= 9; second += 1) {
      if (first === second) continue;
      for (const { options, answer, ...rest } of zeroSteps({ first, second })) {
        assert.equal(new Set(options).size, options.length);
        assert.ok(options.includes(answer));
        assert.doesNotMatch(JSON.stringify(rest), /\{\w+\}/);
      }
    }
  }
});
