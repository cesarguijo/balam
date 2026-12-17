import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angleNumbers, checkAngleChoice, measureOf, measureWords, reasonChoices } from '../../public/progress/js/angle-practice.js';

test('angleNumbers: acute from 5° to 85°, obtuse from 95° to 175°, in steps of 5', () => {
  const low = angleNumbers((from) => from);
  const high = angleNumbers((_from, to) => to);
  assert.deepEqual(low, { acute: 5, obtuse: 95 });
  assert.deepEqual(high, { acute: 85, obtuse: 175 });
});

test('measureOf: right is always 90° and straight always 180°', () => {
  const numbers = { acute: 35, obtuse: 125 };
  assert.equal(measureOf('right', numbers), 90);
  assert.equal(measureOf('straight', numbers), 180);
});

test('measureOf: acute and obtuse come from the generated numbers', () => {
  const numbers = { acute: 35, obtuse: 125 };
  assert.equal(measureOf('acute', numbers), 35);
  assert.equal(measureOf('obtuse', numbers), 125);
});

test('reasonChoices: the right kind and its two nearest, never more than three', () => {
  assert.deepEqual(reasonChoices('acute'), ['acute', 'right', 'obtuse']);
  assert.deepEqual(reasonChoices('right'), ['acute', 'right', 'obtuse']);
  assert.deepEqual(reasonChoices('obtuse'), ['right', 'obtuse', 'straight']);
  assert.deepEqual(reasonChoices('straight'), ['right', 'obtuse', 'straight']);
});

test('checkAngleChoice: the right kind is "right"; any other is the kind chosen', () => {
  assert.equal(checkAngleChoice('obtuse', 125), 'right');
  assert.equal(checkAngleChoice('acute', 125), 'acute');
  assert.equal(checkAngleChoice('right', 90), 'right');
  assert.equal(checkAngleChoice('obtuse', 90), 'obtuse');
});

test('measureWords: 90° and 180° are said as exact, the rest as a number', () => {
  assert.equal(measureWords(90), 'exactamente 90°');
  assert.equal(measureWords(180), 'exactamente 180°');
  assert.equal(measureWords(125), '125°');
});
