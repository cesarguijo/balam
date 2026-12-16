import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  answerMarks,
  checkAnswer,
  checkDrawing,
  checkIsolated,
  checkLabels,
  checkRelation,
  checkValues,
  givenLabels,
  isolatedMarks,
  labelMarks,
  relationMarks,
  valueMarks,
} from '../../public/progress/js/segment-steps.js';

// G is on FH: FH is the whole, GH the part we know, FG the part we look for
const numbers = { whole: 9, known: 2 };

test('step 1: the whole on FH and the known part on GH is right', () => {
  const labels = { whole: 9, known: 2, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'right');
});

test('step 1: the whole on FG is out of its place', () => {
  const labels = { whole: null, known: 2, unknown: 9 };
  assert.equal(checkLabels(labels, numbers), 'whole-misplaced');
});

test('step 1: the whole on GH is out of its place too', () => {
  const labels = { whole: 2, known: 9, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'whole-misplaced');
});

test('step 1: the known part on FG is out of its place', () => {
  const labels = { whole: 9, known: null, unknown: 2 };
  assert.equal(checkLabels(labels, numbers), 'known-misplaced');
});

test('step 1: a number still in the row is missing', () => {
  const labels = { whole: 9, known: null, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'missing');
});

test('step 1: the other number missing says the same', () => {
  const labels = { whole: null, known: 2, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'missing');
});

test('step 2 marks: FH added as a part is the only tile marked', () => {
  const tiles = ['unknown', '+', 'whole', '=', 'known'];
  assert.deepEqual(relationMarks(tiles), [null, null, 'wrong', null, null]);
});

test('step 2 marks: FH is marked on whichever side the + is', () => {
  const tiles = ['unknown', '=', 'known', '+', 'whole'];
  assert.deepEqual(relationMarks(tiles), [null, null, null, null, 'wrong']);
});

test('step 2 marks: FH alone on its side is not marked', () => {
  const tiles = ['unknown', '+', 'known', '=', 'whole'];
  assert.deepEqual(relationMarks(tiles), [null, null, null, null, null]);
});

test('step 2 marks: with no + nothing is marked', () => {
  const tiles = ['whole', '=', 'known'];
  assert.deepEqual(relationMarks(tiles), [null, null, null]);
});

test('step 2: FG + GH = FH is right', () => {
  const tiles = ['unknown', '+', 'known', '=', 'whole'];
  assert.equal(checkRelation(tiles), 'right');
});

test('step 2: FH added as if it were a part is the known mistake', () => {
  const tiles = ['unknown', '+', 'whole', '=', 'known'];
  assert.equal(checkRelation(tiles), 'whole-as-part');
});

test('step 2: any right order is right, like FH = GH + FG', () => {
  const tiles = ['whole', '=', 'known', '+', 'unknown'];
  assert.equal(checkRelation(tiles), 'right');
});

test('step 2: a relation that leaves out GH is just wrong', () => {
  const tiles = ['unknown', '=', 'whole'];
  assert.equal(checkRelation(tiles), 'wrong');
});

test('step 3: GH and FH changed for their lengths is right', () => {
  assert.equal(checkValues({ known: 2, whole: 9 }, numbers), 'right');
});

test('step 3: the two lengths swapped is the known mistake', () => {
  assert.equal(checkValues({ known: 9, whole: 2 }, numbers), 'swapped');
});

test('step 3: any other number is just wrong', () => {
  assert.equal(checkValues({ known: 2, whole: 7 }, numbers), 'wrong');
});

test('step 4: FG = 9 − 2 is right', () => {
  const tiles = ['unknown', '=', 9, '−', 2];
  assert.equal(checkIsolated(tiles, numbers), 'right');
});

test('step 4: FG alone on the right side is right too', () => {
  const tiles = [9, '−', 2, '=', 'unknown'];
  assert.equal(checkIsolated(tiles, numbers), 'right');
});

test('step 4: the 2 still adding is the known mistake', () => {
  const tiles = ['unknown', '=', 9, '+', 2];
  assert.equal(checkIsolated(tiles, numbers), 'kept-plus');
});

test('step 4: 2 − 9 is just wrong', () => {
  const tiles = ['unknown', '=', 2, '−', 9];
  assert.equal(checkIsolated(tiles, numbers), 'wrong');
});

test('step 4: only the + of the known mistake is marked', () => {
  const tiles = ['unknown', '=', 9, '+', 2];
  assert.deepEqual(isolatedMarks(tiles, numbers), [
    null,
    null,
    null,
    'wrong',
    null,
  ]);
});

test('step 4: any other mistake marks no tile', () => {
  const tiles = ['unknown', '=', 2, '−', 9];
  assert.deepEqual(isolatedMarks(tiles, numbers), Array(5).fill(null));
});

test('step 5: FG = 7 is right', () => {
  assert.equal(checkAnswer(7, numbers), 'right');
});

test('step 5: 9 + 2 = 11 is the known mistake', () => {
  assert.equal(checkAnswer(11, numbers), 'too-long');
});

test('step 5: any length longer than FH gets the same feedback', () => {
  assert.equal(checkAnswer(12, numbers), 'too-long');
});

test('step 5: a wrong length shorter than FH is just wrong', () => {
  assert.equal(checkAnswer(6, numbers), 'wrong');
});

test('each number on its place is marked right', () => {
  const labels = { whole: 9, known: 2, unknown: null };
  assert.deepEqual(labelMarks(labels, numbers), {
    whole: 'right',
    known: 'right',
    unknown: null,
  });
});

test('a number on the wrong place is marked wrong, the right one stays right', () => {
  const labels = { whole: null, known: 2, unknown: 9 };
  assert.deepEqual(labelMarks(labels, numbers), {
    whole: null,
    known: 'right',
    unknown: 'wrong',
  });
});

test('the two numbers swapped are both marked wrong', () => {
  const labels = { whole: 2, known: 9, unknown: null };
  assert.deepEqual(labelMarks(labels, numbers), {
    whole: 'wrong',
    known: 'wrong',
    unknown: null,
  });
});

// Drawing: points in squares of the grid; a segment joins two of them by index
const letters = ['P', 'Q', 'R'];
const point = (name, x, y) => ({ name, x, y });

test('a horizontal segment with the middle point on it, all named, is right', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 2), point('Q', 3, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'right');
});

test('the segment drawn from right to left is still right', () => {
  const drawing = {
    points: [point('R', 1, 2), point('P', 7, 2), point('Q', 3, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'right');
});

test('points with no segment between them is no segment', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 2), point('Q', 3, 2)],
    segments: [],
  };
  assert.equal(checkDrawing(drawing, letters), 'no-segment');
});

test('a segment that goes up or down is slanted', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 3), point('Q', 3, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'slanted');
});

test('a point above the segment is off it', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 2), point('Q', 3, 1)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'point-off');
});

test('a point on the line but past an end is off the segment', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 2), point('Q', 8, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'point-off');
});

test('a point with no letter yet is unnamed', () => {
  const drawing = {
    points: [point('P', 1, 2), point('R', 7, 2), point(null, 3, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'unnamed');
});

test('the middle letter on an end is letters swapped', () => {
  const drawing = {
    points: [point('P', 1, 2), point('Q', 7, 2), point('R', 3, 2)],
    segments: [[0, 1]],
  };
  assert.equal(checkDrawing(drawing, letters), 'letters-swapped');
});

// A step alone starts from what the steps before it give (ADR 0152)

test('step 1 alone starts with an empty figure', () => {
  assert.deepEqual(givenLabels('labels', numbers), {
    unknown: null,
    known: null,
    whole: null,
  });
});

test('step 2 alone starts with the lengths already on the figure', () => {
  assert.deepEqual(givenLabels('relation', numbers), {
    unknown: null,
    known: 2,
    whole: 9,
  });
});

test('step 3: only the wrong number is marked', () => {
  assert.deepEqual(valueMarks({ known: 2, whole: 7 }, numbers), {
    known: null,
    whole: 'wrong',
  });
});

test('step 3: swapped numbers are marked on both boxes', () => {
  assert.deepEqual(valueMarks({ known: 9, whole: 2 }, numbers), {
    known: 'wrong',
    whole: 'wrong',
  });
});

test('step 5: a right result has no mark', () => {
  assert.deepEqual(answerMarks(7, numbers), { result: null });
});

test('step 5: a wrong result marks its box', () => {
  assert.deepEqual(answerMarks(11, numbers), { result: 'wrong' });
  assert.deepEqual(answerMarks(5, numbers), { result: 'wrong' });
});
