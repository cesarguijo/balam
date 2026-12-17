import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleKindTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = CLASSES[1].exercises.find(
  (exercise) => exercise.number === 3,
).practiceTemplate;
const numbers = { acute: 35, obtuse: 125 };

test('fillAngleKindTemplate: two steps, the kind and then its reason', () => {
  const question = fillAngleKindTemplate(template, numbers, 2);
  const names = question.guidedSteps.steps.map((step) => step.step);
  assert.deepEqual(names, ['kind', 'reason']);
  assert.equal(question.guidedSteps.angleDegrees, 125);
});

test('fillAngleKindTemplate: the kind has its four words; the reason has three definitions, the right one among them', () => {
  const question = fillAngleKindTemplate(template, numbers, 2);
  const [kind, reason] = question.guidedSteps.steps;
  assert.deepEqual(kind.options.map((o) => o.text).sort(), [
    'agudo',
    'llano',
    'obtuso',
    'recto',
  ]);
  assert.equal(reason.options.length, 3);
  assert.ok(
    reason.options.some(
      (o) => o.key === 'obtuse' && o.text === '90° < m∠A < 180°',
    ),
  );
});

test('fillAngleKindTemplate: a right angle is said to be exactly 90° when an obtuse is answered', () => {
  const right = fillAngleKindTemplate(template, numbers, 1);
  const kindStep = right.guidedSteps.steps[0];
  assert.equal(right.guidedSteps.angleDegrees, 90);
  assert.equal(
    kindStep.ifMistake.obtuse,
    'Obtuso es más de 90° y menos de 180°. Este mide exactamente 90°.',
  );
});

test('fillAngleKindTemplate: the statement keeps its expression on one line', () => {
  const question = fillAngleKindTemplate(template, numbers, 2);
  const [kind] = question.guidedSteps.steps;
  assert.ok(kind.question.includes('m∠A = 125°'));
  assert.doesNotMatch(kind.question, /m∠A = /);
});

test('the notebook example of exercise 3 uses another angle than the homework, in two lines', () => {
  const exercise = CLASSES[1].exercises.find((one) => one.number === 3);
  const { angle, lines } = exercise.notebookExample;
  // The homework has 180°, 30° and 150°: the example must be none of them
  assert.ok(![180, 30, 150].includes(angle.degrees));
  assert.equal(lines.length, 2);
  assert.match(lines[0], /Afirmación/);
  assert.match(lines[1], /Razón/);
});

test('the notebook example of exercise 4 uses other measures than the homework, with a reason per step', () => {
  const exercise = CLASSES[1].exercises.find((one) => one.number === 4);
  const { anglePairs } = exercise.notebookExample;
  assert.deepEqual(
    anglePairs.map((one) => one.figure.total),
    [90, 180],
  );
  assert.deepEqual(
    anglePairs.map((one) => one.title),
    ['Ejemplo 1', 'Ejemplo 2'],
  );
  for (const { figure, lines } of anglePairs) {
    // The homework has 25° and 50°; the practice only makes multiples of 5
    assert.ok(![25, 50].includes(figure.given));
    assert.notEqual(figure.given % 5, 0);
    assert.equal(lines.length, 5);
    assert.equal(lines.filter((line) => line.includes('Razón')).length, 2);
    // The sum, the rest and the "passes subtracting" reason name the given angle
    for (const index of [0, 2, 3]) {
      assert.ok(lines[index].includes(String(figure.given)));
    }
  }
});
