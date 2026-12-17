import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAnglePairTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = CLASSES[1].exercises.find(
  (exercise) => exercise.number === 4,
).practiceTemplate;
const numbers = { complement: 35, supplement: 120 };

test('fillAnglePairTemplate: five steps, three lines and two reasons between them', () => {
  const question = fillAnglePairTemplate(template, numbers, 0);
  const names = question.guidedSteps.steps.map((step) => step.step);
  assert.deepEqual(names, [
    'total',
    'sum-reason',
    'rest',
    'rest-reason',
    'result',
  ]);
});

test('fillAnglePairTemplate: the number comes from the numbers, never written in the lesson', () => {
  const question = fillAnglePairTemplate(template, numbers, 1);
  assert.equal(question.guidedSteps.pair.given, 120);
  assert.equal(question.guidedSteps.pair.task, 'supplement');
  assert.match(question.prompt, /120°/);
  assert.doesNotMatch(JSON.stringify(question), /\{\w+\}/);
});

test('fillAnglePairTemplate: the figure shows both angles, to scale', () => {
  const complement = fillAnglePairTemplate(template, numbers, 0);
  assert.deepEqual(complement.guidedSteps.illustration, {
    name: 'angle-pair',
    given: 35,
    total: 90,
    label: '35°',
  });
  const supplement = fillAnglePairTemplate(template, numbers, 1);
  assert.equal(supplement.guidedSteps.illustration.total, 180);
});

test('fillAnglePairTemplate: the lines are written with the number and never break', () => {
  const question = fillAnglePairTemplate(template, numbers, 0);
  const [total, , rest] = question.guidedSteps.steps;
  assert.deepEqual(total.line.equation, ['m∠x + 35°', '=', 'result', '°']);
  assert.deepEqual(rest.line.equation, ['m∠x', '=', 'result', '° − 35°']);
  assert.equal(question.guidedSteps.steps[4].solution, 'm∠x = 55°');
});

test('fillAnglePairTemplate: the first reason offers both, the second three, and the hint of 180 in a complement says why', () => {
  const question = fillAnglePairTemplate(template, numbers, 0);
  const [total, sumReason, , restReason] = question.guidedSteps.steps;
  assert.deepEqual(sumReason.options.map((o) => o.key).sort(), [
    'complement',
    'supplement',
  ]);
  assert.equal(restReason.options.length, 3);
  assert.ok(
    restReason.options.some(
      (o) => o.text === 'Transponer: el 35 que suma pasa restando',
    ),
  );
  assert.match(
    total.ifMistake['used-180'],
    /35° forman una esquina de escuadra, 90°/,
  );
});

test('fillAnglePairTemplate: the last step is the answer, so level 3 asks only for it', () => {
  const question = fillAnglePairTemplate(template, numbers, 0);
  const answers = question.guidedSteps.steps.filter((step) => step.isAnswer);
  assert.deepEqual(
    answers.map((step) => step.step),
    ['result'],
  );
});

test('fillAnglePairTemplate: names is there (empty), so the boxes can be drawn', () => {
  const question = fillAnglePairTemplate(template, numbers, 0);
  assert.deepEqual(question.guidedSteps.names, {});
});
