import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { arrowDirection } from '../../public/progress/js/arrow-direction.js';

const view = { top: 150, bottom: 700 };

describe('arrowDirection', () => {
  test('points up when the class is above what is seen', () => {
    assert.equal(arrowDirection({ top: 20, bottom: 100 }, view), 'up');
  });

  test('points down when the class is below what is seen', () => {
    assert.equal(arrowDirection({ top: 720, bottom: 800 }, view), 'down');
  });

  test('gives nothing while some of the class is seen', () => {
    assert.equal(arrowDirection({ top: 100, bottom: 180 }, view), null);
  });
});
