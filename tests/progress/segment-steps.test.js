import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  checkAnswer,
  checkIsolated,
  checkLabels,
  checkRelation,
  checkValues,
} from '../../public/progress/js/segment-steps.js';

// G is on FH: FH is the whole, GH the part we know, FG the part we look for
const numbers = { whole: 9, known: 2 };

test('step 1: the whole on FH and the known part on GH is right', () => {
  const labels = { whole: 9, known: 2, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'right');
});

test('step 1: the whole on FG is the known mistake', () => {
  const labels = { whole: null, known: 2, unknown: 9 };
  assert.equal(checkLabels(labels, numbers), 'whole-on-unknown');
});

test('step 1: any other number on the figure is just wrong', () => {
  const labels = { whole: 5, known: 2, unknown: null };
  assert.equal(checkLabels(labels, numbers), 'wrong');
});

test('step 1: FG stays empty, its length is what we look for', () => {
  const labels = { whole: 9, known: 2, unknown: 7 };
  assert.equal(checkLabels(labels, numbers), 'wrong');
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
