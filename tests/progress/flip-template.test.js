import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  asAddition,
  flipMistake,
  writeSum,
} from '../../public/progress/js/flip.js';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-2.js';

const { practiceTemplate } = CLASSES[5].exercises[0];
const fillAll = (sizes) =>
  practiceTemplate.cases.map((_, i) =>
    fillTemplate(practiceTemplate, { sizes }, i),
  );
const steps = fillAll([4, 6, 2]);

test('flip: a subtraction becomes the addition of the opposite', () => {
  const sum = {
    signs: ['+', '+', '-'],
    operations: ['-', '-'],
    sizes: [4, 6, 2],
  };

  assert.equal(writeSum(sum), '(+4) - (+6) - (-2)');
  assert.equal(writeSum(asAddition(sum)), '(+4) + (-6) + (+2)');
});

test('flip: an addition does not change', () => {
  const sum = { signs: ['-', '+'], operations: ['+'], sizes: [3, 5] };

  assert.deepEqual(asAddition(sum), sum);
});

test('flip: the right answer of each step, in order', () => {
  assert.deepEqual(
    steps.map(({ answer }) => answer),
    ['(+4) + (-6) + (-2)', '+4, -6, -2', '(+4) + (-6) + (+2)', '-4, -6, -2'],
  );
});

test('flip: the terms step uses the sum just converted, so it must be right', () => {
  assert.deepEqual(
    steps.map(({ mustBeRight }) => Boolean(mustBeRight)),
    [true, false, false, false],
  );
  assert.ok(steps[1].prompt.includes(String(steps[0].answer)));
});

test('flip: only what changes is marked in the notebook', () => {
  assert.deepEqual(steps[0].notebook, [
    '(+4) + (-6) <mark>-</mark> (<mark class="notebook__sign">+</mark>2)',
    '= (+4) + (-6) <mark>+</mark> (<mark class="notebook__sign">-</mark>2)',
  ]);
});

test('flip: options are never repeated and no blank is left', () => {
  for (const question of fillAll([9, 3, 7])) {
    const { options, answer } = question;
    if (options) {
      assert.equal(new Set(options).size, options.length);
      assert.ok(options.includes(String(answer)));
    }
    assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
  }
});

test('flip: the question keeps the sum as given, to compare with', () => {
  for (const { prompt, flip } of steps.filter(
    ({ input }) => input === 'flip',
  )) {
    assert.ok(prompt.includes(writeSum(flip)));
  }
});

test('flip: says which change is wrong', () => {
  const sum = {
    signs: ['+', '+', '-'],
    operations: ['-', '-'],
    sizes: [4, 6, 2],
  };
  const mistake = (chosen) => flipMistake(sum, chosen);

  assert.equal(mistake('(+4) + (+6) - (-2)'), 'number');
  assert.equal(mistake('(+4) - (-6) - (-2)'), 'operation');
  assert.equal(mistake('(+4) + (-6) - (-2)'), 'both');
  assert.equal(mistake('(+4) - (+6) - (-2)'), 'both');
  assert.equal(mistake('(-4) + (-6) + (+2)'), 'extra');
});
