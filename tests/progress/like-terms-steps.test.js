import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as like from '../../public/progress/js/like-terms-steps.js';

// 8x − 5y − 3x + 2y
const terms = [
  [8, 'x'],
  [-5, 'y'],
  [-3, 'x'],
  [2, 'y'],
];

test('checkGroups: each parenthesis holds one letter, in any order', () => {
  assert.equal(like.checkGroups(['t0', 't2', 't1', 't3'], terms), 'right');
  assert.equal(like.checkGroups(['t3', 't1', 't2', 't0'], terms), 'right');
  assert.equal(like.checkGroups(['t0', 't1', 't2', 't3'], terms), 'mixed');
  assert.equal(like.checkGroups(['t0', 't2'], terms), 'incomplete');
});

test('groupMarks marks the parenthesis that mixes letters', () => {
  assert.deepEqual(like.groupMarks(['t0', 't2', 't1', 't3'], terms), [
    null,
    null,
    null,
    null,
  ]);
  assert.deepEqual(like.groupMarks(['t0', 't1', 't2', 't3'], terms), [
    'wrong',
    'wrong',
    'wrong',
    'wrong',
  ]);
});

const typed = (text) => [...text];

test('checkWritten takes the right answer in any order', () => {
  assert.equal(like.checkWritten(typed('5x−3y'), terms), 'right');
  assert.equal(like.checkWritten(typed('−3y+5x'), terms), 'right');
});

test('checkWritten names the real mistake', () => {
  assert.equal(like.checkWritten(typed('5x+3y'), terms), 'sign');
  assert.equal(like.checkWritten(typed('11x−3y'), terms), 'number');
  assert.equal(like.checkWritten(typed('2xy'), terms), 'letter');
  assert.equal(like.checkWritten(typed('5−3y'), terms), 'letter');
  assert.equal(like.checkWritten(typed('8x−3x−3y'), terms), 'unfinished');
  assert.equal(like.checkWritten(typed('5x−'), terms), 'form');
});

test('writeGroups: a box for each term, the next one stands out', () => {
  const boxes = (written) =>
    [
      ...like
        .writeGroups(written)
        .matchAll(/class="(guided-steps__place[^"]*)">([^<]*)</g),
    ].map(([, classes, text]) => [classes.includes('--next'), text]);
  assert.deepEqual(boxes([]), [
    [true, ''],
    [false, ''],
    [false, ''],
    [false, ''],
  ]);
  // The «+» is not written first in a parenthesis
  assert.deepEqual(boxes(['+2y', '−5y', '+8x']), [
    [false, '2y'],
    [false, '−5y'],
    [false, '8x'],
    [true, ''],
  ]);
});

test('writeTyped spaces the signs between terms only', () => {
  const written = like.writeTyped(typed('−3y+15x'));
  assert.equal(written, '−3<i>y</i>\u00a0+\u00a015<i>x</i>');
});

test('writeSolvedGroups spaces the sign of each term', () => {
  const written = like.writeSolvedGroups(['7x', '−3x', '−6y', '+2y']);
  const plain = written.replace(/<[^>]+>/g, '').replaceAll('\u00a0', ' ');
  assert.equal(plain, '(7x − 3x) + (−6y + 2y)');
});

// (8x − 5y) + (−3x + 2y)
test('checkOpened: a sum keeps the signs of the second parenthesis', () => {
  assert.equal(like.checkOpened(['m2', 'p3'], terms), 'right');
  assert.equal(like.checkOpened(['p3', 'm2'], terms), 'right');
  assert.equal(like.checkOpened(['p2', 'p3'], terms), 'sign');
  assert.equal(like.checkOpened(['m2', 'p2'], terms), 'repeated');
  assert.equal(like.checkOpened(['m2'], terms), 'incomplete');
  assert.deepEqual(like.openMarks(['p2', 'p3'], terms), ['wrong', null]);
});

test('writeSolvedOpened writes the signs apart', () => {
  const written = like.writeSolvedOpened('8x − 5y', ['−3x', '+2y']);
  const plain = written.replace(/<[^>]+>/g, '').replaceAll('\u00a0', ' ');
  assert.equal(plain, '8x − 5y − 3x + 2y');
});
