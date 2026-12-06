import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  monthReport,
  parseSchoolDays,
  schoolDaysOfMonth,
} from '../../public/admin/js/attendance-report.js';

/** A small school year, so the tests do not depend on the real one. */
const schoolYear = {
  startDate: '2027-02-01',
  lastDay: '2027-10-29',
  offWeeks: [{ monday: '2027-03-22', kind: 'holiday', name: 'Semana Santa' }],
};

describe('schoolDaysOfMonth', () => {
  test('counts Monday to Friday in a normal month', () => {
    // March 2027 has 23 weekdays; the week of the 22nd is off (5 days)
    assert.equal(schoolDaysOfMonth(2027, 3, schoolYear).length, 18);
  });

  test('leaves out the days before the school year starts', () => {
    // February 2027 has 20 weekdays and all are after Feb 1st
    assert.equal(schoolDaysOfMonth(2027, 2, schoolYear).length, 20);
    assert.equal(schoolDaysOfMonth(2027, 1, schoolYear).length, 0);
  });

  test('leaves out the days after the last day of classes', () => {
    assert.equal(schoolDaysOfMonth(2027, 11, schoolYear).length, 0);
  });

  test('gives the days as YYYY-MM-DD text, oldest first', () => {
    const days = schoolDaysOfMonth(2027, 2, schoolYear);
    assert.equal(days[0], '2027-02-01');
    assert.equal(days[1], '2027-02-02');
  });
});

describe('parseSchoolDays', () => {
  test('accepts a whole number from 1 to 31', () => {
    assert.equal(parseSchoolDays('18'), 18);
    assert.equal(parseSchoolDays(' 7 '), 7);
  });

  test('refuses empty text, zero, decimals and big numbers', () => {
    for (const text of ['', '0', '18.5', '32', 'abc', '-3']) {
      assert.equal(parseSchoolDays(text), null);
    }
  });
});

describe('monthReport', () => {
  const students = [
    { id: 'a', sex: 'F', absences: ['2027-02-02', '2027-02-03'] },
    { id: 'b', sex: 'F', absences: [] },
    { id: 'c', sex: 'M', absences: ['2027-02-02', '2027-03-01'] },
  ];

  test('splits the students and absences by sex', () => {
    const report = monthReport(students, 2027, 2, 20);
    assert.equal(report.schoolDays, 20);
    assert.deepEqual(report.girls, { students: 2, absences: 2, percent: 95 });
    assert.deepEqual(report.boys, { students: 1, absences: 1, percent: 95 });
  });

  test('uses the school days it is given, not a calculated number', () => {
    const report = monthReport(students, 2027, 2, 10);
    assert.deepEqual(report.girls, { students: 2, absences: 2, percent: 90 });
  });

  test('ignores absences of other months', () => {
    const other = [{ id: 'a', sex: 'F', absences: ['2027-03-05'] }];
    assert.equal(monthReport(other, 2027, 2, 20).girls.absences, 0);
  });
});
