import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleMeasureTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = CLASSES[0].exercises[0].practiceTemplate;
const numbers = { degrees: 40, slant: 20 };

test('fillAngleMeasureTemplate: one step with a box for the degrees', () => {
  const question = fillAngleMeasureTemplate(template, numbers, 0);
  const [step] = question.guidedSteps.steps;
  assert.equal(question.guidedSteps.steps.length, 1);
  assert.equal(step.input, 'number');
  assert.equal(step.isAnswer, true);
  assert.deepEqual(step.line.boxes, ['result']);
  assert.deepEqual(step.line.equation, ['m∠PQR', '=', 'result', '°']);
});

test('fillAngleMeasureTemplate: the board gets the angle, its slant and the letters; the check gets the measure', () => {
  const { guidedSteps } = fillAngleMeasureTemplate(template, numbers, 0);
  assert.deepEqual(guidedSteps.board, {
    degrees: 40,
    slant: 20,
    letters: ['P', 'Q', 'R'],
  });
  assert.equal(guidedSteps.measure.degrees, 40);
});

test('fillAngleMeasureTemplate: it names the other scale as a known mistake, with no blank left', () => {
  const question = fillAngleMeasureTemplate(template, numbers, 0);
  const [step] = question.guidedSteps.steps;
  assert.ok(step.ifMistake['wrong-scale']);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/);
});
