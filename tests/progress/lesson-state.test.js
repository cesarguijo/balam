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
  test('is open when every class is pending, since they are already due', () => {
    assert.equal(lessonState(['pending', 'pending', 'pending']), 'open');
  });
  test('is coming-soon when no class has a task yet', () => {
    assert.equal(lessonState([]), 'coming-soon');
  });
});
