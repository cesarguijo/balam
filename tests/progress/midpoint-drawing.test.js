import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkDrawing,
  figureFromDrawing,
  figureStage,
  stageMistake,
} from '../../public/progress/js/segment-steps.js';

const LETTERS = ['A', 'M', 'B'];
/** RM = 2 cm: the whole measures 4 squares, one square for each cm. */
const MIDPOINT = { half: 2 };

/** A segment from x = 1 to `end`, with a third point at `at` if given. */
function drawing(end, at, names = [null, null, null]) {
  const xs = at === undefined ? [1, end] : [1, end, at];
  return {
    points: xs.map((x, index) => ({ name: names[index], x, y: 2 })),
    segments: [[0, 1]],
  };
}

test('one square is 1 cm: the segment measures twice the half', () => {
  for (const end of [3, 4, 7]) {
    assert.equal(figureStage(drawing(end), MIDPOINT), 'segment');
    assert.equal(stageMistake(drawing(end), MIDPOINT), 'wrong-length');
  }
  assert.equal(figureStage(drawing(5), MIDPOINT), 'point');
  // Exercise 2.2 takes any length
  assert.equal(figureStage(drawing(6)), 'point');
});

test('a point on the segment but not halfway is not the midpoint', () => {
  assert.equal(figureStage(drawing(5, 2), MIDPOINT), 'point');
  assert.equal(stageMistake(drawing(5, 2), MIDPOINT), 'not-middle');
  assert.equal(figureStage(drawing(5, 3), MIDPOINT), 'letters');
  assert.equal(stageMistake(drawing(5, 3), MIDPOINT), null);
});

test('the letters: M in the middle, A and B at either end', () => {
  const check = (names) =>
    checkDrawing(drawing(5, 3, names), LETTERS, MIDPOINT);
  assert.equal(check(['A', 'B', 'M']), 'right');
  assert.equal(check(['B', 'A', 'M']), 'right');
  assert.equal(check(['M', 'B', 'A']), 'letters-swapped');
});

test('the figure keeps each half with its letter, either way round', () => {
  const parts = ['known', 'unknown'];
  const figure = (names) =>
    figureFromDrawing(drawing(5, 3, names), LETTERS, parts);
  assert.deepEqual(figure(['A', 'B', 'M']).parts, ['known', 'unknown']);
  assert.deepEqual(figure(['B', 'A', 'M']), {
    points: ['B', 'M', 'A'],
    parts: ['unknown', 'known'],
    middle: 0.5,
  });
});
