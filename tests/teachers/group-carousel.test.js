import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { panelIndex } from '../../public/teachers/js/group-carousel.js';

describe('panelIndex', () => {
  test('gives the panel the carousel is on', () => {
    assert.equal(panelIndex(360, 360, 3), 1);
  });

  test('gives the closest panel while scrolling', () => {
    assert.equal(panelIndex(170, 360, 3), 0);
    assert.equal(panelIndex(190, 360, 3), 1);
  });

  test('stays inside the panels when the browser bounces past the ends', () => {
    assert.equal(panelIndex(-40, 360, 3), 0);
    assert.equal(panelIndex(900, 360, 3), 2);
  });

  test('a carousel not drawn yet is on the first panel', () => {
    assert.equal(panelIndex(0, 0, 3), 0);
  });
});
