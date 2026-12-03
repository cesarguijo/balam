import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { lessonState } from '../../public/progress/js/lesson-state.js';

describe('lessonState', () => {
  test('is done when every class is mastered', () => {
    assert.equal(lessonState(['mastered', 'mastered', 'mastered']), 'done');
  });
  test('is open when some class is not mastered yet', () => {
    assert.equal(lessonState(['mastered', 'reviewed', 'pending']), 'open');
  });
  test('is coming-soon when every class is still pending', () => {
    assert.equal(lessonState(['pending', 'pending', 'pending']), 'coming-soon');
  });
});
