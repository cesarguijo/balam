import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  groupsAfter,
  heightGroups,
  moveCount,
  pileColumns,
} from '../../public/progress/js/piles.js';

const piles = (columns) => columns.filter(({ pile }) => pile !== null).length;
const holes = (columns) => columns.filter(({ hole }) => hole !== null).length;
const left = (columns) => columns.filter(({ isCancelled }) => !isCancelled);

test('piles: two positive terms join, one after the other', () => {
  const columns = pileColumns([5, 2]);
  assert.equal(columns.length, 7);
  assert.equal(holes(columns), 0);
  assert.deepEqual(
    columns.map(({ pile }) => pile),
    [0, 0, 0, 0, 0, 1, 1],
  );
});

test('piles: two negative terms are all holes, nothing cancels', () => {
  const columns = pileColumns([-3, -5]);
  assert.equal(columns.length, 8);
  assert.equal(piles(columns), 0);
  assert.equal(left(columns).length, 8);
});

test('piles: x − 6x leaves five holes', () => {
  const columns = pileColumns([1, -6]);
  assert.deepEqual(columns[0], { pile: 0, hole: 1, isCancelled: true });
  assert.equal(left(columns).length, 5);
  assert.equal(piles(left(columns)), 0);
});

test('piles: −2y + 9y leaves seven piles', () => {
  const columns = pileColumns([-2, 9]);
  assert.equal(columns.length, 9);
  assert.equal(left(columns).length, 7);
  assert.equal(holes(left(columns)), 0);
});

test('piles: as many piles as holes leave flat ground', () => {
  assert.equal(left(pileColumns([4, -4])).length, 0);
});

test('piles: joining takes one tap per block of the second group', () => {
  assert.equal(moveCount([4, 3]), 3);
  assert.equal(moveCount([-3, -5]), 5);
});

test('piles: filling ends when no block stands over a hole', () => {
  assert.equal(moveCount([1, -5]), 1);
  assert.equal(moveCount([-3, 8]), 3);
});

test('piles: each tap moves one block into the first group', () => {
  assert.deepEqual(groupsAfter([4, 3], 0), [4, 3]);
  assert.deepEqual(groupsAfter([4, 3], 1), [5, 2]);
  assert.deepEqual(groupsAfter([4, 3], 3), [7]);
  assert.deepEqual(groupsAfter([-3, -2], 1), [-4, -1]);
});

// 3x + 2 + x + 1: a number is a block of height 1, with no letter
const terms = (list, letters = ['x', '', 'x', '']) =>
  list.map((coefficient, index) => ({ coefficient, letter: letters[index] }));

test('heights: only terms with the same letter go together', () => {
  assert.deepEqual(
    heightGroups(terms([3, 2, 1, 1]), 0).map(({ indices }) => indices),
    [
      [0, 2],
      [1, 3],
    ],
  );
});

test('heights: the taps finish one height before the next one', () => {
  const taps = (moved) =>
    heightGroups(terms([-5, 4, 3, -1]), moved).map((group) => group.taps);
  assert.deepEqual(taps(0), [0, 0]);
  assert.deepEqual(taps(2), [2, 0]);
  assert.deepEqual(taps(4), [3, 1]);
  assert.deepEqual(taps('all'), [3, 1]);
});

test('heights: a term alone has nothing to move', () => {
  assert.deepEqual(
    heightGroups(terms([2, 3], ['x', '']), 'all').map((group) => group.taps),
    [0, 0],
  );
});
