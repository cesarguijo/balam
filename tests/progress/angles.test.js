import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyAngle, complement, supplement, verticalAngle, angleMistake } from '../../public/progress/js/angles.js';

test('classifyAngle: less than 90 is acute', () => {
  assert.equal(classifyAngle(35), 'acute');
});

test('classifyAngle: exactly 90 is right', () => {
  assert.equal(classifyAngle(90), 'right');
});

test('classifyAngle: between 90 and 180 is obtuse', () => {
  assert.equal(classifyAngle(140), 'obtuse');
});

test('classifyAngle: exactly 180 is straight, not obtuse', () => {
  assert.equal(classifyAngle(180), 'straight');
});

test('classifyAngle: outside 0–180 or not a number is an error', () => {
  for (const bad of [0, -20, 181, NaN, '90']) {
    assert.throws(() => classifyAngle(bad), RangeError, String(bad));
  }
});

test('complement: what is missing to reach 90', () => {
  assert.equal(complement(35), 55);
});

test('complement: 90 or more has no complement', () => {
  for (const bad of [90, 120, 0, -5, NaN]) {
    assert.throws(() => complement(bad), RangeError, String(bad));
  }
});

test('supplement: what is missing to reach 180', () => {
  assert.equal(supplement(35), 145);
  assert.equal(supplement(90), 90);
});

test('supplement: 180 or more has no supplement', () => {
  for (const bad of [180, 200, 0, -5, NaN]) {
    assert.throws(() => supplement(bad), RangeError, String(bad));
  }
});

test('verticalAngle: the opposite angle measures the same', () => {
  assert.equal(verticalAngle(35), 35);
  assert.equal(verticalAngle(90), 90);
});

test('verticalAngle: 180 or more has no vertical angle', () => {
  for (const bad of [180, 0, -5, NaN]) {
    assert.throws(() => verticalAngle(bad), RangeError, String(bad));
  }
});

test('angleMistake: complement answered with 180 instead of 90', () => {
  assert.equal(angleMistake('complement', 35, 145), 'used-180');
});

test('angleMistake: the right answer is no mistake', () => {
  assert.equal(angleMistake('complement', 35, 55), null);
});

test('angleMistake: a wrong answer that is not a known mistake', () => {
  assert.equal(angleMistake('complement', 35, 20), null);
});

test('angleMistake: measuring with the wrong scale of the protractor', () => {
  assert.equal(angleMistake('measure', 40, 140), 'wrong-scale');
  assert.equal(angleMistake('measure', 90, 90), null);
});

test('angleMistake: vertical angles added up to 180', () => {
  assert.equal(angleMistake('vertical', 35, 145), 'added-to-180');
  assert.equal(angleMistake('vertical', 90, 90), null);
});

test('angleMistake: the supplement has no 180 mistake', () => {
  assert.equal(angleMistake('supplement', 35, 145), null);
  assert.equal(angleMistake('supplement', 35, 55), null);
});
