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
    assert.equal(report.girls.final, 2);
    assert.equal(report.girls.absences, 2);
    assert.equal(report.girls.percent, 95);
    assert.equal(report.boys.final, 1);
    assert.equal(report.boys.absences, 1);
    assert.equal(report.boys.percent, 95);
  });

  test('uses the school days it is given, not a calculated number', () => {
    const report = monthReport(students, 2027, 2, 10);
    assert.equal(report.girls.percent, 90);
  });

  test('ignores absences of other months', () => {
    const other = [{ id: 'a', sex: 'F', absences: ['2027-03-05'] }];
    assert.equal(monthReport(other, 2027, 2, 20).girls.absences, 0);
  });
});

describe('monthReport: enrollment (ADR 0048)', () => {
  /** The girls' numbers when the group has only this girl. */
  const girl = (dates, month, schoolDays = 20) =>
    monthReport(
      [{ id: 'a', sex: 'F', absences: [], ...dates }],
      2027,
      month,
      schoolDays,
      schoolYear,
    ).girls;
  /** Only the enrollment numbers: initial, entered, withdrew, final. */
  const enrollment = (dates, month) => {
    const { initial, entered, withdrew, final } = girl(dates, month);
    return [initial, entered, withdrew, final];
  };

  test('without dates, the student is there every month', () => {
    assert.deepEqual(enrollment({}, 2), [1, 0, 0, 1]);
    assert.deepEqual(enrollment({}, 5), [1, 0, 0, 1]);
  });

  test('enrolling up to the first day of the year is not an entry', () => {
    assert.deepEqual(enrollment({ enrolledOn: '2027-01-15' }, 2), [1, 0, 0, 1]);
    assert.deepEqual(enrollment({ enrolledOn: '2027-02-01' }, 2), [1, 0, 0, 1]);
  });

  test('a late student: not there, then enters, then initial', () => {
    const late = { enrolledOn: '2027-04-12' };
    assert.deepEqual(enrollment(late, 3), [0, 0, 0, 0]);
    assert.deepEqual(enrollment(late, 4), [0, 1, 0, 1]);
    assert.deepEqual(enrollment(late, 5), [1, 0, 0, 1]);
  });

  test('a withdrawn student: there, then withdraws, then gone', () => {
    const gone = { withdrawnOn: '2027-04-15' };
    assert.deepEqual(enrollment(gone, 3), [1, 0, 0, 1]);
    assert.deepEqual(enrollment(gone, 4), [1, 0, 1, 0]);
    assert.deepEqual(enrollment(gone, 5), [0, 0, 0, 0]);
  });

  test('entering and withdrawing in the same month counts in both', () => {
    const brief = { enrolledOn: '2027-04-05', withdrawnOn: '2027-04-15' };
    assert.deepEqual(enrollment(brief, 4), [0, 1, 1, 0]);
  });

  test('the attendance counts only the days in the group', () => {
    // February 2027: the 20 weekdays end on the 26th; from the 15th there are 10
    const late = {
      enrolledOn: '2027-02-15',
      absences: ['2027-02-12', '2027-02-15'],
    };
    assert.equal(girl(late, 2).absences, 1);
    assert.equal(girl(late, 2).percent, 90); // 9 of 10 days
  });

  test('the first and the last day are both included', () => {
    const brief = {
      enrolledOn: '2027-02-08',
      withdrawnOn: '2027-02-12',
      absences: ['2027-02-05', '2027-02-08', '2027-02-12', '2027-02-15'],
    };
    assert.equal(girl(brief, 2).absences, 2);
    assert.equal(girl(brief, 2).percent, 60); // 3 of 5 days
  });

  test("part of a month takes the same part of the principal's days", () => {
    // Half of the calendar's 20 days, so half of the principal's 18: 9
    const late = {
      enrolledOn: '2027-02-15',
      absences: ['2027-02-15', '2027-02-16', '2027-02-17'],
    };
    assert.equal(girl(late, 2, 18).percent, 67); // 6 of 9 days
  });

  test('the percent never goes below 0', () => {
    const late = {
      enrolledOn: '2027-02-25',
      absences: ['2027-02-25', '2027-02-26'],
    };
    assert.equal(girl(late, 2, 10).percent, 0);
  });
});
