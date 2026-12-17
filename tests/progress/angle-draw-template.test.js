import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleDrawTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-1.js';

const template = CLASSES[1].exercises[0].practiceTemplate;
const numbers = { degrees: 65, slant: 20, start: 135 };

test('fillAngleDrawTemplate: one step that is a trace, with its line to write when it is right', () => {
  const question = fillAngleDrawTemplate(template, numbers, 0);
  const [step] = question.guidedSteps.steps;
  assert.equal(question.guidedSteps.steps.length, 1);
  assert.equal(step.input, 'trace');
  assert.equal(step.isAnswer, true);
  assert.deepEqual(step.line.equation, ['m∠PQR', '=', 'result', '°']);
});

test('fillAngleDrawTemplate: the board gets the target and the start; the check gets the measure', () => {
  const { guidedSteps } = fillAngleDrawTemplate(template, numbers, 0);
  assert.deepEqual(guidedSteps.board, {
    degrees: 65,
    slant: 20,
    letters: ['P', 'Q', 'R'],
    start: 135,
    target: 65,
  });
  assert.equal(guidedSteps.measure.degrees, 65);
  assert.equal(guidedSteps.traceStart, 135);
});

test('fillAngleDrawTemplate: the question says the angle to draw, and no blank is left', () => {
  const question = fillAngleDrawTemplate(template, numbers, 0);
  assert.match(question.guidedSteps.steps[0].question, /65°/);
  assert.ok(question.guidedSteps.steps[0].ifMistake['wrong-scale']);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/);
});

test("the book's 45°, 140° and 160° are not written in the practice", () => {
  const text = JSON.stringify(template);
  assert.doesNotMatch(text, /45°|140°|160°/);
});
