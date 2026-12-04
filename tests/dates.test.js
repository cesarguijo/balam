import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { formatDayLongMonth } from '../public/js/dates.js';

describe('formatDayLongMonth', () => {
  test('writes the day and the whole month name', () => {
    assert.equal(formatDayLongMonth(new Date(2026, 11, 4)), '4 de diciembre');
  });

  test('does not add a zero to one-digit days', () => {
    assert.equal(formatDayLongMonth(new Date(2027, 0, 1)), '1 de enero');
  });
});
