import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { partialGrade } from '../../public/progress/js/partial-grade.js';

// Luis (ADR 0032): his path in 8.º has 175 classes.
describe('partialGrade', () => {
  test('is 100 when the student finished exactly the classes expected', () => {
    assert.equal(
      partialGrade({ finished: 44, pathLength: 175, partial: 1 }),
      100,
    );
  });
  test('is finished ÷ expected × 100, rounded to a whole number', () => {
    // 35 ÷ 44 × 100 = 79.5…
    assert.equal(
      partialGrade({ finished: 35, pathLength: 175, partial: 1 }),
      80,
    );
  });
  test('is never above 100 when the student is ahead', () => {
    assert.equal(
      partialGrade({ finished: 60, pathLength: 175, partial: 1 }),
      100,
    );
  });
  test('expects a growing share of the path in each partial', () => {
    // Expected classes: 44, 88, 131, 175.
    assert.equal(
      partialGrade({ finished: 70, pathLength: 175, partial: 2 }),
      80,
    );
    assert.equal(
      partialGrade({ finished: 105, pathLength: 175, partial: 3 }),
      80,
    );
    assert.equal(
      partialGrade({ finished: 140, pathLength: 175, partial: 4 }),
      80,
    );
  });
});
