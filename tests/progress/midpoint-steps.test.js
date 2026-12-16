import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkHalves,
  checkSubstitution,
  halvesMarks,
  substitutionMarks,
  checkTotal,
  totalMarks,
} from '../../public/progress/js/midpoint-steps.js';

const numbers = { known: 4 };
const labels = (known, unknown, whole = null) => ({ known, unknown, whole });

test('halves: right when the number is on both', () => {
  assert.equal(checkHalves(labels(4, 4), numbers), 'right');
});

test('halves: only one half is not enough', () => {
  assert.equal(checkHalves(labels(4, null), numbers), 'one-half');
  assert.equal(checkHalves(labels(null, 4), numbers), 'one-half');
});

test('halves: the number is not the length of the whole', () => {
  assert.equal(checkHalves(labels(4, 4, 4), numbers), 'whole-misplaced');
});

test('halves: marks each place with a number, never an empty one', () => {
  assert.deepEqual(halvesMarks(labels(4, null, 4), numbers), {
    known: 'right',
    unknown: null,
    whole: 'wrong',
  });
});

const boxes = (known, unknown) => ({ known, unknown });

test('substitute: right when both boxes have the half', () => {
  assert.equal(checkSubstitution(boxes(4, 4), numbers), 'right');
});

test('substitute: the total is not the length of a half', () => {
  assert.equal(checkSubstitution(boxes(4, 8), numbers), 'whole-as-part');
});

test('substitute: any other number is wrong', () => {
  assert.equal(checkSubstitution(boxes(4, 2), numbers), 'not-equal');
});

test('substitute: marks only the wrong box', () => {
  assert.deepEqual(substitutionMarks(boxes(4, 8), numbers), {
    known: null,
    unknown: 'wrong',
  });
});

test('total: the whole is twice the half', () => {
  assert.equal(checkTotal(8, { known: 4 }), 'right');
});

test('total: answering the half, or adding 2, is its own mistake', () => {
  assert.equal(checkTotal(4, { known: 4 }), 'half');
  assert.equal(checkTotal(6, { known: 4 }), 'added-two');
  assert.equal(checkTotal(9, { known: 4 }), 'wrong');
  // With a half of 2, adding 2 and doubling give the same: it is right
  assert.equal(checkTotal(4, { known: 2 }), 'right');
});

test('total: only a wrong number is marked', () => {
  assert.deepEqual(totalMarks(8, { known: 4 }), { result: null });
  assert.deepEqual(totalMarks(4, { known: 4 }), { result: 'wrong' });
});
