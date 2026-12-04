import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { currentPartial } from '../../public/progress/js/current-partial.js';
import { toDay } from '../../public/js/school-calendar.js';

const offWeeks = [
  { monday: '2027-03-22', kind: 'holiday' },
  { monday: '2027-04-05', kind: 'exam' },
  { monday: '2027-06-14', kind: 'exam' },
  { monday: '2027-08-30', kind: 'exam' },
];

describe('currentPartial', () => {
  test('is 1 before the first exam week', () => {
    assert.equal(currentPartial(toDay('2027-03-01'), offWeeks), 1);
  });
  test('is still 1 during the first exam week', () => {
    assert.equal(currentPartial(toDay('2027-04-09'), offWeeks), 1);
  });
  test('is 2 from the Monday after the first exam week', () => {
    assert.equal(currentPartial(toDay('2027-04-12'), offWeeks), 2);
  });
  test('does not count holidays as exam weeks', () => {
    // After Semana Santa but before the first exam week
    assert.equal(currentPartial(toDay('2027-03-29'), offWeeks), 1);
  });
  test('is 4 after the third exam week', () => {
    assert.equal(currentPartial(toDay('2027-09-06'), offWeeks), 4);
  });
  test('is never above 4, even with a fourth exam week', () => {
    const withFourth = [...offWeeks, { monday: '2027-10-25', kind: 'exam' }];
    assert.equal(currentPartial(toDay('2027-11-01'), withFourth), 4);
  });
});
