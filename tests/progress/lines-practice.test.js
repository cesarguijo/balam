import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  guideTarget,
  isSameLine,
  lineNumbers,
} from '../../public/progress/js/geometry.js';
import {
  answerPractice,
  fillLinesTemplate,
  isRightAnswer,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-1.js';

const at = (x, y) => ({ x, y });

test('same line: any two of its points, in any order', () => {
  assert.equal(isSameLine(at(1, 1), at(3, 3), at(5, 5), at(2, 2)), true);
  assert.equal(isSameLine(at(1, 1), at(3, 3), at(1, 1), at(3, 4)), false);
  assert.equal(isSameLine(at(1, 4), at(5, 4), at(1, 5), at(5, 5)), false);
});

test('line numbers: three on a line, one clearly off, all on the board', () => {
  for (let seed = 1; seed < 500; seed += 1) {
    let state = seed;
    const { on, off, names } = lineNumbers((from, to) => {
      state = (state * 48271) % 2147483647;
      return from + (state % (to - from + 1));
    });
    for (const { x, y } of [...on, off]) {
      assert.ok(x >= 1 && x <= 7 && y >= 1 && y <= 7);
    }
    assert.equal(isSameLine(on[0], on[1], on[1], on[2]), true);
    assert.equal(isSameLine(on[0], on[1], on[0], off), false);
    assert.equal(new Set(names).size, 4);
  }
});

const template = CLASSES[0].introPractice.practiceTemplate;
const numbers = {
  on: [at(1, 4), at(3, 4), at(5, 4)],
  off: at(3, 1),
  names: ['A', 'B', 'C', 'D'],
};

test('drawing: a line through A and B finishes the question', () => {
  const question = fillLinesTemplate(template, numbers, 0);
  assert.equal(isRightAnswer(question, '3,4,1,4'), true);
  assert.equal(isRightAnswer(question, '1,4,3,1'), false);
  const item = { question, exercise: {}, template, caseIndex: 0 };
  assert.deepEqual(
    answerPractice([item], '3,4,1,4', () => numbers),
    [],
  );
});

test('names: any two points of the line, never a point off it', () => {
  const question = fillLinesTemplate(template, numbers, 2);
  assert.equal(question.answer, 'recta CA');
  assert.deepEqual([...question.options].sort(), [
    'recta A',
    'recta AD',
    'recta CA',
  ]);
});

test('guide: the first point, then the other one', () => {
  const [r, s] = [{ name: 'R' }, { name: 'S' }];
  assert.equal(guideTarget([r, s], undefined), r);
  assert.equal(guideTarget([r, s], r), s);
  assert.equal(guideTarget([r, s], s), r);
});
