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
  assert.deepEqual(answerPractice([item], '3,6', () => numbers), []);
});

test('length: the whole segment is twice the half', () => {
  const question = fillMidpointTemplate(template, numbers, 2);
  assert.equal(question.answer, '10 cm');
  assert.deepEqual([...question.options].sort(), ['10 cm', '5 cm', '7 cm']);
});
