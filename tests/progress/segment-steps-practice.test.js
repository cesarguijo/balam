import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

// Exercise 2.2 of class 71: first the drawing, then each step alone (ADR 0152)

const exercise = CLASSES[0].exercises.find(({ number }) => number === 2);
const template = exercise.practiceTemplate;

// P, Q and R as F, G and H: PR = 12 is the whole, QR = 5 the known part
const numbers = { whole: 12, known: 5, points: ['P', 'Q', 'R'] };
const labelsAlone = fillTemplate(template, numbers, 1);
const relationAlone = fillTemplate(template, numbers, 2);
const valuesAlone = fillTemplate(template, numbers, 3);
const isolateAlone = fillTemplate(template, numbers, 4);
const answerAlone = fillTemplate(template, numbers, 5);
const alone = [
  labelsAlone,
  relationAlone,
  valuesAlone,
  isolateAlone,
  answerAlone,
];

/** Every text of a question, to look inside all of them at once. */
function allTexts(filled) {
  const { guidedSteps, ...rest } = filled;
  const texts = Object.values(rest).filter(
    (value) => typeof value === 'string',
  );
  for (const step of guidedSteps.steps) {
    texts.push(
      step.question,
      step.label,
      ...Object.values(step.ifMistake),
      ...(step.solution ? [step.solution] : []),
    );
  }
  return texts;
}

test('the practice: draw, steps 1 to 5 alone, then the whole problem', () => {
  assert.deepEqual(
    template.cases.map(({ step }) => step),
    ['draw', 'labels', 'relation', 'values', 'isolate', 'answer', 'whole'],
  );
});

test('the five steps of the whole problem are kept, in order', () => {
  assert.deepEqual(
    template.steps.map(({ step, input }) => [step, input]),
    [
      ['labels', 'label'],
      ['relation', 'tiles'],
      ['values', 'number'],
      ['isolate', 'tiles'],
      ['answer', 'number'],
    ],
  );
});

test('a step alone gives the data but not the final question', () => {
  for (const question of alone) {
    assert.match(question.prompt, /Q está en el segmento PR/);
    assert.match(question.prompt, /PR\u00a0=\u00a012/);
    assert.match(question.prompt, /QR\u00a0=\u00a05/);
    // It is not answered on this screen (ADR 0152)
    assert.doesNotMatch(question.prompt, /[¿?]/);
    assert.equal(question.input, 'steps');
    assert.deepEqual(question.guidedSteps.names, {
      whole: 'PR',
      known: 'QR',
      unknown: 'PQ',
    });
    assert.deepEqual(question.guidedSteps.numbers, { whole: 12, known: 5 });
  }
});

test('a step alone has only that step, with its input', () => {
  const only = (question) =>
    question.guidedSteps.steps.map(({ step, input }) => [step, input]);
  assert.deepEqual(only(labelsAlone), [['labels', 'label']]);
  assert.deepEqual(only(relationAlone), [['relation', 'tiles']]);
  assert.deepEqual(only(valuesAlone), [['values', 'number']]);
  assert.deepEqual(only(isolateAlone), [['isolate', 'tiles']]);
  assert.deepEqual(only(answerAlone), [['answer', 'number']]);
});

test('step 1 alone starts with an empty figure', () => {
  assert.deepEqual(labelsAlone.guidedSteps.labels, {
    unknown: null,
    known: null,
    whole: null,
  });
});

test('step 2 alone brings the lengths already on the figure', () => {
  assert.deepEqual(relationAlone.guidedSteps.labels, {
    unknown: null,
    known: 5,
    whole: 12,
  });
});

test('step 1 says which segment the misplaced number measures', () => {
  const { ifMistake } = labelsAlone.guidedSteps.steps[0];
  assert.equal(ifMistake['whole-misplaced'], '12 es todo PR, de P a R.');
  assert.equal(ifMistake['known-misplaced'], '5 es QR, de Q a R.');
  assert.ok(ifMistake.missing);
});

test('each step has a question, a label, a solved step and its mistake', () => {
  for (const question of alone) {
    const [step] = question.guidedSteps.steps;
    assert.ok(step.question && step.label && step.ifMistake, step.step);
    assert.ok(step.solution, step.step);
  }
});

test('the solved step 2 is the relation written', () => {
  const [step] = relationAlone.guidedSteps.steps;
  assert.equal(step.solution, 'PQ + QR = PR');
});

test('no blank is left and no number is fixed', () => {
  for (const question of alone) {
    for (const text of allTexts(question)) {
      assert.doesNotMatch(text, /\{\w+\}/, text);
      // Only the numbers drawn: 12, 5 and 7
      assert.doesNotMatch(text.replace(/12|5|7/g, ''), /\d/, text);
    }
  }
});

test('no expression breaks: no plain space around =, + or −', () => {
  for (const question of alone) {
    for (const text of allTexts(question)) {
      assert.doesNotMatch(text, / [=+−]|[=+−] /, text);
    }
  }
});

test('step 3 alone brings the lengths already on the figure', () => {
  assert.deepEqual(valuesAlone.guidedSteps.labels, {
    unknown: null,
    known: 5,
    whole: 12,
  });
});

test('step 4 alone says which number was adding', () => {
  const [step] = isolateAlone.guidedSteps.steps;
  assert.equal(step.ifMistake['kept-plus'], 'El 5 sumaba: pasa restando.');
  assert.equal(step.solution, 'PQ\u00a0=\u00a012\u00a0−\u00a05');
});

test('step 5 alone says why the result cannot pass the whole', () => {
  const [step] = answerAlone.guidedSteps.steps;
  assert.equal(
    step.ifMistake['too-long'],
    'PQ es parte de PR: no puede pasar de 12.',
  );
  assert.equal(step.solution, 'PQ\u00a0=\u00a07');
});

test('the whole problem draws first, then every step, from scratch', () => {
  const whole = fillTemplate(template, numbers, 6);
  assert.match(whole.prompt, /¿cuál es la longitud del segmento PQ\?/);
  assert.equal(whole.input, 'steps');
  assert.deepEqual(
    whole.guidedSteps.steps.map(({ step, input }) => [step, input]),
    [
      ['draw', 'figure'],
      ['labels', 'label'],
      ['relation', 'tiles'],
      ['values', 'number'],
      ['isolate', 'tiles'],
      ['answer', 'number'],
    ],
  );
  assert.deepEqual(whole.guidedSteps.labels, {
    unknown: null,
    known: null,
    whole: null,
  });
  const [draw] = whole.guidedSteps.steps;
  assert.equal(draw.solution, undefined);
  assert.match(draw.ifMistake['letters-swapped'], /Q va entre P y R/);
  for (const text of allTexts(whole)) assert.doesNotMatch(text, /\{\w+\}/);
});
