import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleNameTemplate } from '../../public/progress/js/practice.js';
import { NAME_AN_ANGLE } from '../../public/js/lessons/warm-ups.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = {
  type: 'angle-name',
  step: {
    question: '¿Cómo se nombra este ángulo?',
    label: 'Nombre',
    solution: '∠{name}.',
    ifMistake: {
      'vertex-first': 'El vértice va en medio: {vertex} está al principio.',
      'vertex-last': 'El vértice va en medio: {vertex} está al final.',
    },
  },
  cases: [
    {
      prompt: 'Elija el nombre del ángulo.',
      ifRight: 'Sí: {vertex} está en medio.',
      solution: '∠{name}.',
    },
  ],
};
const numbers = { vertex: 'Q', sides: ['P', 'R'], degrees: 50 };

test('fillAngleNameTemplate: one step with the three names, the right one among them', () => {
  const question = fillAngleNameTemplate(template, numbers, 0);
  const [step] = question.guidedSteps.steps;
  assert.deepEqual(step.options.map((o) => o.text).sort(), [
    '∠PQR',
    '∠PRQ',
    '∠QPR',
  ]);
  assert.equal(question.guidedSteps.name.vertex, 'Q');
});

test('fillAngleNameTemplate: the figure shows the letters in order, with the vertex marked', () => {
  const question = fillAngleNameTemplate(template, numbers, 0);
  assert.deepEqual(question.guidedSteps.illustration, {
    name: 'angle',
    letters: ['P', 'Q', 'R'],
    degrees: 50,
    slant: 0,
    marked: true,
  });
});

test('fillAngleNameTemplate: the mistake texts name the vertex', () => {
  const [step] = fillAngleNameTemplate(template, numbers, 0).guidedSteps.steps;
  assert.equal(
    step.ifMistake['vertex-first'],
    'El vértice va en medio: Q está al principio.',
  );
});

test('fillAngleNameTemplate: the options turn with the angle, so the right one is not always first', () => {
  const first = fillAngleNameTemplate(template, numbers, 0);
  const other = fillAngleNameTemplate(template, { ...numbers, degrees: 60 }, 0);
  const keys = (question) =>
    question.guidedSteps.steps[0].options.map((o) => o.key);
  assert.notDeepEqual(keys(first), keys(other));
});

test('the real template fills with no blank left, and class 75 asks it before the measure', () => {
  const real = NAME_AN_ANGLE.practiceTemplate;
  for (const [index] of real.cases.entries()) {
    const question = fillAngleNameTemplate(real, numbers, index);
    const texts = JSON.stringify(question);
    assert.doesNotMatch(texts, /\{[a-z]+\}/);
  }
  assert.equal(CLASSES[0].exercises[0].warmUp, NAME_AN_ANGLE);
});
