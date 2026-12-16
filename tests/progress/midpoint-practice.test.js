import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  boardGoalMet,
  moveNumbers,
} from '../../public/progress/js/geometry.js';
import {
  answerPractice,
  fillMidpointTemplate,
  isRightAnswer,
  tryAgain,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

const A = { x: 1, y: 4 };
const B = { x: 5, y: 4 };

test('midpoint goal: only the middle of AB', () => {
  assert.equal(boardGoalMet('midpoint', A, B, { x: 3, y: 4 }), true);
  assert.equal(boardGoalMet('midpoint', A, B, { x: 3, y: 2 }), false);
  assert.equal(boardGoalMet('midpoint', A, B, { x: 2, y: 4 }), false);
});

test('bisector goal: PA = PB, away from AB', () => {
  assert.equal(boardGoalMet('bisector', A, B, { x: 3, y: 1 }), true);
  assert.equal(boardGoalMet('bisector', A, B, { x: 3, y: 6 }), true);
  assert.equal(boardGoalMet('bisector', A, B, { x: 3, y: 4 }), false);
  assert.equal(boardGoalMet('bisector', A, B, { x: 2, y: 1 }), false);
});

/** Every combination the generator can give. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 500; seed += 1) {
    let state = seed + 1;
    results.push(
      moveNumbers((from, to) => {
        state = (state * 48271) % 2147483647;
        return from + (state % (to - from + 1));
      }),
    );
  }
  return results;
}

test('move numbers: they fit the board and P starts unsolved', () => {
  for (const { a, b, start, half } of allNumbers()) {
    for (const point of [a, b, start]) {
      assert.ok(point.x >= 1 && point.x <= 7 && point.y >= 1 && point.y <= 7);
    }
    assert.ok(Number.isInteger((a.x + b.x) / 2));
    assert.ok(Number.isInteger((a.y + b.y) / 2));
    assert.equal(boardGoalMet('midpoint', a, b, start), false);
    assert.equal(boardGoalMet('bisector', a, b, start), false);
    // Never the 3 of the task
    assert.notEqual(half, 3);
  }
});

const template = [CLASSES[1].exercises[0].practiceTemplate].flat()[0];
const numbers = {
  a: A,
  b: B,
  start: { x: 1, y: 2 },
  ends: ['A', 'B'],
  half: 5,
};

test('bisector: any right point finishes the question', () => {
  const question = fillMidpointTemplate(template, numbers, 1);
  assert.equal(isRightAnswer(question, '3,6'), true);
  const item = { question, exercise: {}, template, caseIndex: 1 };
  assert.deepEqual(
    answerPractice([item], '3,6', () => numbers),
    [],
  );
});

test('middle: the step offers help and says its result by the figure', () => {
  const question = fillMidpointTemplate(template, numbers, 0);
  assert.equal(question.stepHelp, true);
  assert.equal(isRightAnswer(question, 'dont-know'), false);
});

test('bisector: same help, and the card says it is not the midpoint', () => {
  const question = fillMidpointTemplate(template, numbers, 1);
  assert.equal(question.stepHelp, true);
  assert.match(question.ifRight, /P <b>no<\/b> es punto medio/);
});

test('check numbers: M is the middle, off AB, or cuts it unevenly', () => {
  const kinds = new Set();
  for (const { a, b, check } of allNumbers()) {
    const { kind, m } = check;
    kinds.add(kind);
    assert.ok(m.x >= 1 && m.x <= 7 && m.y >= 1 && m.y <= 7);
    const toA = Math.hypot(m.x - a.x, m.y - a.y);
    const toB = Math.hypot(m.x - b.x, m.y - b.y);
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    const isOnSegment = Math.abs(toA + toB - length) < 0.001;
    assert.equal(isOnSegment, kind !== 'off');
    assert.equal(Math.abs(toA - toB) < 0.001, kind !== 'uneven');
    assert.ok(toA > 0 && toB > 0);
  }
  assert.equal(kinds.size, 3);
});

const checkOf = (kind, m) =>
  fillMidpointTemplate(template, { ...numbers, check: { kind, m } }, 2);

test('check: each figure has its right option and says why', () => {
  const yes = checkOf('yes', { x: 3, y: 4 });
  const off = checkOf('off', { x: 3, y: 2 });
  const uneven = checkOf('uneven', { x: 2, y: 4 });
  assert.equal(yes.answer, 'Sí');
  assert.equal(off.answer, 'No: no está sobre el segmento');
  assert.equal(uneven.answer, 'No: las partes no miden igual');
  assert.deepEqual(uneven.options, yes.options);
  assert.match(uneven.ifRight, /MA mide 1 y MB mide 3/);
  assert.deepEqual(off.boardFigure.moving, { name: 'M', x: 3, y: 2 });
  assert.equal(off.stepHelp, true);
});

test('check: after a mistake, trying again brings another figure', () => {
  const question = checkOf('yes', { x: 3, y: 4 });
  const item = { question, exercise: {}, template, caseIndex: 2 };
  const next = { ...numbers, check: { kind: 'off', m: { x: 3, y: 2 } } };
  const [first] = tryAgain([item], () => next);
  assert.equal(first.question.answer, 'No: no está sobre el segmento');
});

test('other steps: trying again keeps the same question', () => {
  const question = fillMidpointTemplate(template, numbers, 0);
  const item = { question, exercise: {}, template, caseIndex: 0 };
  const practice = [item];
  assert.equal(
    tryAgain(practice, () => numbers),
    practice,
  );
});

test('data: a step alone where the half goes on both halves', () => {
  const { guidedSteps, input } = fillMidpointTemplate(template, numbers, 3);
  assert.equal(input, 'steps');
  assert.deepEqual(guidedSteps.points, ['A', 'M', 'B']);
  assert.deepEqual(guidedSteps.names, {
    known: 'AM',
    unknown: 'MB',
    whole: 'AB',
  });
  const [step] = guidedSteps.steps;
  assert.equal(guidedSteps.steps.length, 1);
  assert.equal(step.times, 2);
  assert.match(step.ifMistake['one-half'], /AM y MB miden lo mismo/);
});

test('relation: the data is on both halves and the whole is asked', () => {
  const { guidedSteps } = fillMidpointTemplate(template, numbers, 4);
  const { half } = numbers;
  assert.deepEqual(guidedSteps.labels, {
    known: half,
    unknown: half,
    whole: null,
  });
  assert.equal(guidedSteps.asked, 'whole');
  assert.equal(guidedSteps.isHalved, true);
  const [step] = guidedSteps.steps;
  assert.equal(guidedSteps.steps.length, 1);
  assert.equal(step.input, 'tiles');
  // A tile that moves to the equation leaves its place: no copies
  assert.equal(step.moves, true);
  assert.equal(step.solution, 'AB\u00a0=\u00a0AM\u00a0+\u00a0MB');
});

test('substitute: the same figure as the relation, with boxes to fill', () => {
  const before = fillMidpointTemplate(template, numbers, 4).guidedSteps;
  const { guidedSteps } = fillMidpointTemplate(template, numbers, 5);
  assert.deepEqual(guidedSteps.labels, before.labels);
  assert.equal(guidedSteps.asked, 'whole');
  const [step] = guidedSteps.steps;
  assert.equal(step.step, 'substitute');
  assert.equal(step.input, 'number');
  const { half } = numbers;
  assert.equal(step.solution, `AB\u00a0=\u00a0${half}\u00a0+\u00a0${half}`);
  assert.match(step.ifMistake['not-equal'], /AM y MB miden lo mismo/);
});

test('total: how long is the whole, with the sum written on top', () => {
  const { guidedSteps } = fillMidpointTemplate(template, numbers, 6);
  const { half } = numbers;
  assert.deepEqual(guidedSteps.labels, {
    known: half,
    unknown: half,
    whole: null,
  });
  assert.deepEqual(guidedSteps.numbers, {
    known: half,
    unknown: half,
    whole: 2 * half,
  });
  const [step] = guidedSteps.steps;
  assert.equal(step.step, 'total');
  assert.equal(step.input, 'number');
  assert.equal(step.solution, `AB\u00a0=\u00a0${2 * half}`);
  assert.match(step.ifMistake.half, /solo una mitad/);
  assert.match(step.ifMistake['added-two'], /no se suma 2/);
});

test('whole: the drawing and then the four steps, from scratch', () => {
  const { guidedSteps, input, prompt } = fillMidpointTemplate(
    template,
    numbers,
    7,
  );
  assert.equal(input, 'steps');
  assert.match(prompt, /¿cuánto mide\sAB\?/);
  assert.deepEqual(
    guidedSteps.steps.map((step) => step.step),
    ['draw', 'halves', 'relation', 'substitute', 'total'],
  );
  assert.equal(guidedSteps.labels, undefined);
  assert.equal(guidedSteps.asked, 'whole');
  assert.match(guidedSteps.steps[0].ifMistake['not-middle'], /no miden igual/);
});

test('whole: the half is 2 or 3, so the figure fits on the grid', () => {
  for (const { drawn } of allNumbers()) assert.ok(drawn === 2 || drawn === 3);
  const { guidedSteps } = fillMidpointTemplate(
    template,
    { ...numbers, drawn: 2 },
    7,
  );
  assert.deepEqual(guidedSteps.numbers, { known: 2, unknown: 2, whole: 4 });
});

test('homework: each exercise has a guide example with other numbers', () => {
  const [third, fourth] = CLASSES[1].exercises;
  assert.equal(third.notebookExample.segment.isMidpoint, true);
  assert.equal(third.notebookExample.segment.known, 4);
  assert.equal(fourth.notebookExample.segment.places.length, 5);
  for (const { notebookExample } of [third, fourth]) {
    // A short expression never breaks: its spaces are hard ones
    for (const line of notebookExample.lines) {
      assert.doesNotMatch(line, / [=+−÷] /);
    }
  }
});
