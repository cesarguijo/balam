import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { yearEndOfGrade } from '../../public/progress/js/year-end.js';

describe('yearEndOfGrade', () => {
  const cases = [
    { grade: 7, expected: 115 },
    { grade: 8, expected: 233 },
    { grade: 9, expected: 358 },
  ];

  for (const { grade, expected } of cases) {
    test(`grade ${grade} ends at class ${expected}`, () => {
      assert.equal(yearEndOfGrade(grade), expected);
    });
  }
});
