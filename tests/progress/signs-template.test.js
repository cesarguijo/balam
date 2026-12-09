import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const { practiceTemplate } = CLASSES[1].exercises[0];
const steps = practiceTemplate.cases.map((_, i) =>
  fillTemplate(practiceTemplate, 0, i),
);
// Non-breaking spaces as normal ones, to read the test
const plain = (text) => String(text).replaceAll('\u00a0', ' ');

test('signs: the line, the law, then the numbers', () => {
  assert.deepEqual(
    steps.map(({ answer }) => plain(answer)),
    [
      'En el Este (+)', // East and after
      'En el Este (+)', // West and before
      '(+) × (+) = (+)',
      '(-) × (-) = (+)',
      '(+)',
      '+12',
      '+15',
      '+18',
      '+32',
    ],
  );
});

test('signs: the side is direction × time, West always on the left', () => {
  for (const { options } of steps.slice(0, 2)) {
    assert.deepEqual(options, ['En el Oeste (-)', 'En el Este (+)']);
  }
  assert.equal(steps[1].illustration.direction, -1);
  assert.equal(steps[1].illustration.side, undefined);
  assert.equal(steps[1].solutionIllustration.side, 1);
});

test('signs: (-) × (-) must be right on the line and as a law', () => {
  assert.ok(practiceTemplate.cases[1].mustBeRight);
  assert.ok(practiceTemplate.cases[3].mustBeRight);
});

test('signs: the options differ and include the answer', () => {
  for (const { options, answer } of steps) {
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
});

test('signs: a product offers the other sign and the sum as mistakes', () => {
  assert.deepEqual([...steps[5].options].sort(), ['+12', '-12', '-7']);
  assert.equal(steps[5].illustration, undefined);
});

test('signs: the law shows a word under each sign', () => {
  assert.deepEqual(steps[4].illustration.words, ['Oeste', 'antes', '?']);
  assert.deepEqual(steps[4].solutionIllustration.words, [
    'Oeste',
    'antes',
    'Este',
  ]);
});

test('signs: each law option keeps its words when the options turn', () => {
  for (const turn of [0, 1, 2]) {
    const law = fillTemplate(practiceTemplate, turn, 3);
    const right = law.options.indexOf(law.answer);
    assert.deepEqual(law.optionWords[right], ['Oeste', 'antes', 'Este']);
  }
  const sign = fillTemplate(practiceTemplate, 1, 4);
  assert.deepEqual(sign.optionWords[sign.options.indexOf('(+)')], ['Este']);
});
