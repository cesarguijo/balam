import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { yearPath } from '../../public/progress/js/year-path.js';

// 7.º has 115 classes and 8.º has 118, so 8.º ends at position 233.
describe('yearPath', () => {
  test('counts from the classes mastered at enrollment (Luis, ADR 0032)', () => {
    assert.deepEqual(
      yearPath({ masteredAtStart: 58, masteredNow: 149, yearEndPosition: 233 }),
      { finished: 91, pathLength: 175 },
    );
  });
  test('is only the current year when nothing is left from earlier years', () => {
    assert.deepEqual(
      yearPath({
        masteredAtStart: 115,
        masteredNow: 115,
        yearEndPosition: 233,
      }),
      { finished: 0, pathLength: 118 },
    );
  });
});
