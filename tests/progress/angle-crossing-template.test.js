import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleCrossingTemplate } from '../../public/progress/js/practice.js';
import { stepsForLevel } from '../../public/progress/js/guided-steps.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = CLASSES[1].exercises.find(
  (exercise) => exercise.number === 5,
).practiceTemplate;
const numbers = { opposite: 55, beside: 55, three: { first: 55, second: 60 } };

test('fillAngleCrossingTemplate: opposite has two steps, beside and three lines have three', () => {
  const stepsOf = (index) =>
    fillAngleCrossingTemplate(template, numbers, index).guidedSteps.steps.map(
      (step) => step.step,
    );
  assert.deepEqual(stepsOf(0), ['statement', 'reason']);
  assert.deepEqual(stepsOf(1), ['total', 'sum-reason', 'result']);
  assert.deepEqual(stepsOf(2), ['total', 'sum-reason', 'result']);
});

test('fillAngleCrossingTemplate: the figure marks the given angles and the one asked, to scale', () => {
  const figure = (index) =>
    fillAngleCrossingTemplate(template, numbers, index).guidedSteps
      .illustration;
  assert.deepEqual(figure(0), {
    name: 'crossing-lines',
    slants: [20, 75],
    marks: [
      [0, '55°', 'given'],
      [2, 'a', 'asked'],
    ],
  });
  assert.deepEqual(figure(1).marks, [
    [0, '55°', 'given'],
    [1, 'b', 'asked'],
  ]);
  assert.deepEqual(figure(2), {
    name: 'crossing-lines',
    slants: [20, 75, 135],
    marks: [
      [0, '55°', 'given'],
      [1, '60°', 'given'],
      [2, 'c', 'asked'],
    ],
  });
});

test('fillAngleCrossingTemplate: the numbers come from the numbers; no blank is left and the boxes have names: {}', () => {
  for (const index of [0, 1, 2]) {
    const question = fillAngleCrossingTemplate(template, numbers, index);
    assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
    assert.deepEqual(question.guidedSteps.names, {});
    assert.equal(question.changesOnMistake, true);
  }
  const three = fillAngleCrossingTemplate(template, numbers, 2).guidedSteps;
  assert.deepEqual(three.steps[0].line.equation, [
    'm∠c + 55° + 60°',
    '=',
    'result',
    '°',
  ]);
  assert.equal(three.steps[2].solution, 'm∠c = 65°');
});

test('fillAngleCrossingTemplate: the added-to-180 hint names the angle and the given number', () => {
  const [statement] = fillAngleCrossingTemplate(template, numbers, 0)
    .guidedSteps.steps;
  assert.equal(
    statement.ifMistake['added-to-180'],
    'a y 55° no forman una recta: están uno frente al otro.',
  );
});

test('fillAngleCrossingTemplate: the right reason is offered with its two wrong ones', () => {
  const [, reason] = fillAngleCrossingTemplate(template, numbers, 0).guidedSteps
    .steps;
  assert.deepEqual(reason.options.map((option) => option.key).sort(), [
    'complement',
    'straight',
    'vertical',
  ]);
  const [, sumReason] = fillAngleCrossingTemplate(template, numbers, 1)
    .guidedSteps.steps;
  assert.equal(sumReason.options.length, 3);
});

test("the book's figure of exercise 5 has the angles 35°, 80° and 65° in the places the marks say", async () => {
  const { crossingSectors } =
    await import('../../public/components/illustration/illustration.js');
  const exercise = CLASSES[1].exercises.find((one) => one.number === 5);
  const { slants, marks } = exercise.illustration;
  const sizes = crossingSectors(slants);
  // 35° and 80° are the given ones; a is opposite 80°, c opposite 35°
  assert.deepEqual(sizes, [35, 80, 65, 35, 80, 65]);
  assert.deepEqual(
    marks.map(([place, text]) => [text, sizes[place]]),
    [
      ['35°', 35],
      ['a', 80],
      ['b', 65],
      ['c', 35],
      ['80°', 80],
      ['d', 65],
    ],
  );
});

test('fillAngleCrossingTemplate: at level 3 the reason stays, the proof is the answer', () => {
  const shown = (index) =>
    stepsForLevel(
      fillAngleCrossingTemplate(template, numbers, index).guidedSteps.steps,
      3,
    ).map((step) => step.step);
  assert.deepEqual(shown(0), ['statement', 'reason']);
  assert.deepEqual(shown(1), ['sum-reason', 'result']);
  assert.deepEqual(shown(2), ['sum-reason', 'result']);
});
