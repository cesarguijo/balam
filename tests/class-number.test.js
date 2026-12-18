import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classNumber } from '../public/js/lessons.js';

test('classNumber keeps counting from one lesson to the next', () => {
  assert.equal(classNumber('g7-c008'), 8);
  assert.equal(classNumber('g7-c009'), 9);
});

test('classNumber of 8th grade continues after the 115 classes of 7th', () => {
  assert.equal(classNumber('g8-c001'), 116);
  assert.equal(classNumber('g8-c005'), 120);
});
