import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { lessonOnTop } from '../../public/progress/js/lesson-on-top.js';

describe('lessonOnTop', () => {
  test('gives the first lesson before any other reaches the banner', () => {
    assert.equal(lessonOnTop([150, 900], 140), 0);
  });

  test('gives the next lesson when its start reaches the banner', () => {
    assert.equal(lessonOnTop([-600, 140], 140), 1);
  });

  test('keeps the last lesson that went under the banner', () => {
    assert.equal(lessonOnTop([-900, -200, 600], 140), 1);
  });
});
