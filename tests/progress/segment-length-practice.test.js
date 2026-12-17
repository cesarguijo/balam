import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  keepRulerGrabbable,
  rulerNumberAt,
  segmentGoalMet,
  segmentNumbers,
  segmentOffByOne,
} from '../../public/progress/js/geometry.js';
import {
  fillSegmentLengthTemplate,
  isMissedByOne,
  isRightAnswer,
  rayHint,
} from '../../public/progress/js/practice.js';
import { rayNumbers } from '../../public/progress/js/rays.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

const A = { x: 2, y: 3 };

test('a segment from A with the length asked, in any direction', () => {
  assert.equal(segmentGoalMet(A, 5, A, { x: 7, y: 3 }), true);
  // Drawn towards A, and slanted 3 × 4: also 5
  assert.equal(segmentGoalMet(A, 5, { x: 5, y: 7 }, A), true);
  assert.equal(segmentGoalMet(A, 5, A, { x: 6, y: 3 }), false);
  // Right length, but it is not AB: it does not touch A
  assert.equal(segmentGoalMet(A, 5, { x: 1, y: 1 }, { x: 6, y: 1 }), false);
});

test('one square short or long is the counting mistake', () => {
  assert.equal(segmentOffByOne(A, 4, A, { x: 5, y: 3 }), true);
  assert.equal(segmentOffByOne(A, 4, { x: 7, y: 3 }, A), true);
  assert.equal(segmentOffByOne(A, 4, A, { x: 4, y: 3 }), false);
  assert.equal(segmentOffByOne(A, 4, A, { x: 6, y: 3 }), false);
});

// A square is 1 and a 320 px phone is 8.5 squares wide
const phone = { width: 8.5, height: 8.5 };
const grabbable = (ruler) => keepRulerGrabbable(ruler, 1, phone);

test('a turned ruler never stays on the first column', () => {
  assert.deepEqual(grabbable({ x: 1, y: 2, vertical: true }), {
    x: 2,
    y: 2,
    vertical: true,
  });
});

test('a flat ruler never stays on the last row', () => {
  assert.deepEqual(grabbable({ x: 1, y: 7 }), { x: 1, y: 6 });
  assert.deepEqual(grabbable({ x: 1, y: 6 }), { x: 1, y: 6 });
});

/** Every combination the generator can give. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 500; seed += 1) {
    let state = seed + 1;
    results.push(
      segmentNumbers((from, to) => {
        state = (state * 48271) % 2147483647;
        return from + (state % (to - from + 1));
      }),
    );
  }
  return results;
}

const fits = ({ x, y }) => x >= 1 && x <= 7 && y >= 1 && y <= 7;

test('guided: 0 on A, and B fits on the flat ruler', () => {
  for (const { guided } of allNumbers()) {
    const { a, length, ruler } = guided;
    assert.deepEqual(ruler, { x: a.x, y: a.y, vertical: false });
    assert.ok(length >= 2 && length <= 6);
    assert.ok(fits(a) && fits({ x: a.x + length, y: a.y }));
    assert.deepEqual(grabbable(ruler), ruler);
  }
});

test('line up: 0 away from A, turned the other way, and B fits', () => {
  for (const { lineUp } of allNumbers()) {
    const { a, length, ruler, isUpright } = lineUp;
    const end = isUpright
      ? { x: a.x, y: a.y + length }
      : { x: a.x + length, y: a.y };
    assert.ok(length >= 2 && length <= 6);
    assert.ok(fits(a) && fits(end));
    assert.notDeepEqual([ruler.x, ruler.y], [a.x, a.y]);
    assert.equal(ruler.vertical, !isUpright);
    assert.deepEqual(grabbable(ruler), ruler);
    // Upright needs A away from the first column, or the ruler cannot reach it
    if (isUpright) assert.ok(a.x >= 2);
    assert.deepEqual(grabbable({ ...a, vertical: isUpright }), {
      ...a,
      vertical: isUpright,
    });
  }
});

test('broken ruler: A is not on 0 and the three options differ', () => {
  for (const { broken } of allNumbers()) {
    const { a, b, ruler, from, length } = broken;
    assert.equal(rulerNumberAt(ruler, a, 1), from);
    assert.equal(rulerNumberAt(ruler, b, 1), from + length);
    // The length, the number under B and one too many
    assert.equal(new Set([length, from + length, length + 1]).size, 3);
    assert.ok(fits(a) && fits(b));
    assert.deepEqual(grabbable(ruler), ruler);
  }
});

const template = [CLASSES[0].exercises[0].practiceTemplate].flat()[0];
const numbers = {
  ...segmentNumbers((from) => from),
  ...rayNumbers((from) => from),
};
/** Position of a step in the template, so new screens do not move the tests. */
const at = (step) => template.cases.findIndex((one) => one.step === step);

test('drawing questions: right, one short and the texts filled', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('guided'));
  // With the smallest numbers: A(1, 1) and 2 squares
  assert.equal(isRightAnswer(question, '1,1,3,1'), true);
  assert.equal(isRightAnswer(question, '1,1,4,1'), false);
  assert.equal(isMissedByOne(question, '1,1,4,1'), true);
  assert.equal(isMissedByOne(question, '1,1,6,1'), false);
  assert.doesNotMatch(JSON.stringify(question), /\{(a|b|n)\}/);
});

test('broken ruler: the length, not the number under B', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('broken'));
  assert.equal(question.answer, '2\u00a0cm');
  assert.deepEqual([...question.options].sort(), [
    '2\u00a0cm',
    '3\u00a0cm',
    '4\u00a0cm',
  ]);
});

test('place the ruler: right only with its 0 on A, either way up', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('place'));
  const { a, ruler } = question.boardPlay;
  assert.equal(isRightAnswer(question, `${a.x},${a.y},0`), true);
  assert.equal(isRightAnswer(question, `${a.x},${a.y},1`), true);
  // The edge of the ruler on A, not its 0
  assert.equal(isRightAnswer(question, `${a.x + 1},${a.y},0`), false);
  // It never starts already solved
  assert.notDeepEqual([ruler.x, ruler.y], [a.x, a.y]);
});

test('draw ray CD: right from C, and «backwards» from D', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('ray'));
  const { a, b } = question.boardPlay;
  assert.equal(question.boardPlay.goal, 'ray');
  assert.equal(isRightAnswer(question, `${a.x},${a.y},${b.x},${b.y}`), true);
  const backwards = `${b.x},${b.y},${a.x},${a.y}`;
  assert.equal(isRightAnswer(question, backwards), false);
  assert.equal(rayHint(question, backwards), question.ifMistake.backwards);
  assert.equal(
    rayHint(question, `${a.x},${a.y},${a.x},${a.y + 1}`),
    question.ifMistake.other,
  );
  assert.doesNotMatch(JSON.stringify(question), /\{(a|b)\}/);
});

test('name the ray: its start first, not the reverse, not a line', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('ray-name'));
  const [a, b] = numbers.rayName.ends;
  assert.equal(question.answer, `rayo\u00a0${a}${b}`);
  assert.deepEqual([...question.options].sort(), [
    `rayo\u00a0${a}${b}`,
    `rayo\u00a0${b}${a}`,
    `recta\u00a0${a}${b}`,
  ]);
  assert.deepEqual(question.boardFigure.ray, [0, 1]);
});

test('the shortest way is the segment, and its length is the distance', () => {
  const question = fillSegmentLengthTemplate(template, numbers, at('shortest'));
  const [a, b] = numbers.shortest.ends;
  assert.equal(question.answer, `El segmento ${a}${b}`);
  assert.equal(question.options.length, 3);
  const labels = question.boardFigure.paths.map(({ label }) => label);
  const length = numbers.shortest.paths[0].length;
  assert.equal(labels[0], `${length}\u00a0cm`);
  assert.match(question.ifRight, new RegExp(`${a}${b}\u00a0=\u00a0${length}`));
  assert.doesNotMatch(JSON.stringify(question), /\{(a|b|n)\}/);
});

test('shortest way: each option knows its way, in any order', () => {
  const [a, b] = numbers.shortest.ends;
  const wayOf = {
    [`El segmento ${a}${b}`]: 'segment',
    'El camino de arriba': 'above',
    'El camino de abajo': 'below',
  };
  // Three starting points turn the options three different ways
  for (const x of [1, 2, 3]) {
    const moved = { ...numbers, shortest: { ...numbers.shortest, a: { x, y: 0 } } };
    const question = fillSegmentLengthTemplate(template, moved, at('shortest'));
    assert.deepEqual(
      question.optionKinds,
      question.options.map((option) => wayOf[option]),
    );
  }
});
