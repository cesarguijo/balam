import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as degree from '../../public/progress/js/degree-steps.js';

test('checkFactors: each letter as many times as its exponent', () => {
  const letters = { x: 1, y: 2 };
  assert.equal(degree.checkFactors(['y', 'x', 'y'], letters), 'right');
  assert.equal(degree.checkFactors(['x', 'y'], letters), 'count');
  assert.equal(degree.checkFactors(['a', 'y', 'y'], letters), 'letter');
});

test('checkDegree names the usual mistakes', () => {
  const two = { x: 1, y: 2 };
  assert.equal(degree.checkDegree([3], two, 5), 'right');
  assert.equal(degree.checkDegree([5], two, 5), 'coefficient');
  assert.equal(degree.checkDegree([2], two, 5), 'exponent');
  assert.equal(degree.checkDegree([7], two, 5), 'count');
  assert.equal(degree.checkDegree([0], {}, 8), 'right');
});

test('writeProduct puts × between the letters', () => {
  assert.equal(
    degree.writeProduct(['x', 'x']),
    '<i>x</i>\u00a0×\u00a0<i>x</i>',
  );
});
