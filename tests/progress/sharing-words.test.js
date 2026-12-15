import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  sharingCases,
  sharingEquations,
} from '../../public/progress/js/sharing.js';

// The task of the guide: 8 each, 3 short; 7 each, 4 over; 7 children, 53 in all
const task = { x: 7, a: 8, b: 7, s: 4, f: 3, bag: 53, shortFirst: true };
const overFirst = { ...task, shortFirst: false };
const plain = (text) => text.replaceAll(' ', ' ');

test('each case is the same bag: left over adds, short subtracts', () => {
  const { over, short } = sharingCases(task);
  assert.equal(plain(over.right), '7x + 4');
  assert.equal(plain(short.right), '8x − 3');
});

test('the wrong cases: the sign reversed and the numbers swapped', () => {
  const { over, short } = sharingCases(task);
  assert.deepEqual(over.wrong.map(plain), ['7x − 4', '4x + 7']);
  assert.deepEqual(short.wrong.map(plain), ['8x + 3', '3x − 8']);
});

test('the equation follows the order of the statement', () => {
  assert.equal(plain(sharingEquations(task).right), '8x − 3 = 7x + 4');
  assert.equal(plain(sharingEquations(overFirst).right), '7x + 4 = 8x − 3');
});

test('the wrong equations: signs reversed, both subtract, one case equal to a number', () => {
  assert.deepEqual(sharingEquations(task).wrong.map(plain), [
    '8x + 3 = 7x − 4',
    '8x − 3 = 7x − 4',
    '8x − 3 = 4',
  ]);
  assert.deepEqual(sharingEquations(overFirst).wrong.map(plain), [
    '7x − 4 = 8x + 3',
    '7x − 4 = 8x − 3',
    '7x + 4 = 3',
  ]);
});

test('a coefficient of 1 is written x, not 1x', () => {
  // s = 1 swaps to "x + 7"; f = 1 swaps to "x − 8"
  const { over, short } = sharingCases({ ...task, s: 1, f: 1 });
  assert.equal(plain(over.wrong[1]), 'x + 7');
  assert.equal(plain(short.wrong[1]), 'x − 8');
});
