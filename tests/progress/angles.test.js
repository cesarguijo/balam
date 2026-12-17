import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyAngle,
  complement,
  supplement,
  verticalAngle,
  angleMistake,
  angleBetween,
  protractorTurn,
  markUnderFinger,
  scaleToRead,
} from '../../public/progress/js/angles.js';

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

// Protractor (ADR 0165). Points are screen points { x, y }: y grows downward.

test('angleBetween: P to the right and R straight above the vertex make 90', () => {
  const vertex = { x: 100, y: 100 };
  const p = { x: 200, y: 100 };
  const r = { x: 100, y: 0 };
  assert.equal(angleBetween(vertex, p, r), 90);
});

test('angleBetween: the angle is the short way round, across the right-hand axis', () => {
  const vertex = { x: 0, y: 0 };
  const slightlyBelow = { x: 100, y: 17.63 }; // about 10° below the axis
  const slightlyAbove = { x: 100, y: -17.63 }; // about 10° above the axis
  assert.equal(Math.round(angleBetween(vertex, slightlyBelow, slightlyAbove)), 20);
});


test('protractorTurn: side to the right and the other side above: no turn', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 50 };
  assert.equal(protractorTurn(vertex, side, other), 0);
});

test('protractorTurn: other side below: the protractor is turned over', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 150 };
  assert.equal(protractorTurn(vertex, side, other), 180);
});


test('markUnderFinger: a finger at about 62° snaps to the 60 mark', () => {
  const vertex = { x: 0, y: 0 };
  const rad = (62 * Math.PI) / 180;
  const finger = { x: 100 * Math.cos(rad), y: -100 * Math.sin(rad) };
  assert.equal(markUnderFinger(vertex, 0, finger), 60);
});

test('markUnderFinger: a finger below the baseline goes to the nearer end', () => {
  const vertex = { x: 0, y: 0 };
  assert.equal(markUnderFinger(vertex, 0, { x: 100, y: 20 }), 0); // below, right
  assert.equal(markUnderFinger(vertex, 0, { x: -100, y: 20 }), 180); // below, left
});

test('markUnderFinger: counts from the turned baseline, not from the right', () => {
  const vertex = { x: 0, y: 0 };
  // Baseline turned to 90° (pointing up): a finger to the left is at 90 from it.
  assert.equal(markUnderFinger(vertex, 90, { x: -100, y: 0 }), 90);
});


test('scaleToRead: other side above the tapped one: the outer scale', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 50 };
  assert.equal(scaleToRead(vertex, side, other), 'outer');
});

test('scaleToRead: other side below the tapped one: the inner scale', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 150 };
  assert.equal(scaleToRead(vertex, side, other), 'inner');
});
