import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { entryPoint } from '../../public/progress/js/entry-point.js';

// Four partials of two weeks each: 10 class days, then the exam week.
const year = {
  startDate: '2027-02-01',
  lastDay: '2027-04-23',
  offWeeks: [
    { monday: '2027-02-15', kind: 'exam' },
    { monday: '2027-03-08', kind: 'exam' },
    { monday: '2027-03-29', kind: 'exam' },
  ],
};

describe('entryPoint', () => {
  test('is 0 without a date, before the year or on the first day', () => {
    assert.equal(entryPoint(null, year), 0);
    assert.equal(entryPoint('2027-01-15', year), 0);
    assert.equal(entryPoint('2027-02-01', year), 0);
  });

  test('is 2.5 in the middle of the third partial (ADR 0048)', () => {
    // Third partial: March 15 to 26. March 22 has 5 of its 10 days before.
    assert.equal(entryPoint('2027-03-22', year), 2.5);
  });

  test('counts the whole partial when entering in its exam week', () => {
    assert.equal(entryPoint('2027-02-16', year), 1);
  });

  test('is 4 after the last day', () => {
    assert.equal(entryPoint('2027-05-03', year), 4);
  });
});
