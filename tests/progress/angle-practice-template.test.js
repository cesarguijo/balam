import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleKindTemplate } from '../../public/progress/js/practice.js';
import { crossingSectors } from '../../public/components/illustration/illustration.js';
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
      (o) => o.key === 'obtuse' && o.text === '90°\u00a0<\u00a0m∠A\u00a0<\u00a0180°',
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
  assert.ok(kind.question.includes('m∠A\u00a0=\u00a0125°'));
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

const crossingExercise = CLASSES[1].exercises.find((one) => one.number === 5);

test('the notebook example of exercise 5 draws three lines with other angles than the homework and the practice', () => {
  const { crossing } = crossingExercise.notebookExample;
  const sizes = crossingSectors(crossing.slants);
  const given = crossing.marks.filter(([, , kind]) => kind === 'given');
  assert.equal(given.length, 2);
  for (const [sector, text] of given) {
    // The number written on the figure is the size of that angle
    assert.equal(`${sizes[sector]}°`, text);
    // The homework has 35° and 80°; the practice only makes multiples of 5
    assert.ok(![35, 80].includes(sizes[sector]));
    assert.notEqual(sizes[sector] % 5, 0);
  }
});

test('the notebook example of exercise 5 solves a, b, c and d, each line with its reason, in the words of the practice', () => {
  const { lines, crossing } = crossingExercise.notebookExample;
  const sizes = crossingSectors(crossing.slants);
  const { steps } = crossingExercise.practiceTemplate;
  const vertical = steps.reason.solution.replace(/\.$/, '');
  const straight = steps['sum-reason'].solution.replace(/\.$/, '');
  const text = lines.map((line) => line.replace(/<[^>]+>/g, ''));
  // a, c and d: the measure of the angle in front, and why
  // b: what is left to 180° after the two given, and why
  assert.deepEqual(text, [
    `Afirmación: m∠a\u00a0=\u00a0${sizes[4]}°`,
    `Razón: ${vertical}`,
    `Afirmación: m∠b\u00a0+\u00a0${sizes[0]}°\u00a0+\u00a0${sizes[4]}°\u00a0=\u00a0180°`,
    `Razón: ${straight}`,
    `Resultado: m∠b\u00a0=\u00a0${sizes[2]}°`,
    `Afirmación: m∠c\u00a0=\u00a0${sizes[0]}°`,
    `Razón: ${vertical}`,
    `Afirmación: m∠d\u00a0=\u00a0${sizes[2]}°`,
    `Razón: ${vertical}`,
  ]);
});
