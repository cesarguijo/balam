import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  SCHOOL_YEAR,
  SCHOOL_CALENDAR,
  LAST_DAY_OF_CLASSES,
  toDay,
  schoolYearProblems,
} from '../public/js/school-calendar.js';
import { expectedLesson } from '../public/js/lessons.js';

/** A small valid school year to break one field at a time. */
const validYear = {
  startDate: '2027-02-08',
  lastDay: '2027-10-30',
  offWeeks: [{ monday: '2027-03-22', kind: 'holiday', name: 'Semana Santa' }],
};

describe('toDay', () => {
  test('reads the text as a local day, not the day before', () => {
    const day = toDay('2027-02-08');
    assert.deepEqual(
      [day.getFullYear(), day.getMonth(), day.getDate(), day.getHours()],
      [2027, 1, 8, 0],
    );
  });
});

describe('schoolYearProblems', () => {
  test('a valid year has no problems', () => {
    assert.deepEqual(schoolYearProblems(validYear), []);
  });

  test('finds a start date that is not a Monday', () => {
    const year = { ...validYear, startDate: '2027-02-10' };
    assert.equal(schoolYearProblems(year).length, 1);
  });

  test('finds a last day before the start', () => {
    const year = { ...validYear, lastDay: '2027-01-01' };
    assert.equal(schoolYearProblems(year).length, 1);
  });

  test('finds a week off that is not a Monday, repeated, without kind or name', () => {
    const week = validYear.offWeeks[0];
    const cases = [
      { ...week, monday: '2027-03-24' },
      { ...week, kind: 'party' },
      { ...week, name: '  ' },
    ];
    for (const broken of cases) {
      const year = { ...validYear, offWeeks: [broken] };
      assert.equal(schoolYearProblems(year).length, 1, JSON.stringify(broken));
    }
    const repeated = { ...validYear, offWeeks: [week, week] };
    assert.equal(schoolYearProblems(repeated).length, 1);
  });
});

describe('SCHOOL_YEAR (the saved dates)', () => {
  test('has no problems', () => {
    assert.deepEqual(schoolYearProblems(SCHOOL_YEAR), []);
  });

  test('the 115 classes of 7th grade fit before the last day of classes', () => {
    const expected = expectedLesson({
      ...SCHOOL_CALENDAR,
      // A week counts as finished from the Monday after it
      today: new Date(
        LAST_DAY_OF_CLASSES.getFullYear(),
        LAST_DAY_OF_CLASSES.getMonth(),
        LAST_DAY_OF_CLASSES.getDate() + 7,
      ),
      totalLessons: Infinity,
    });
    assert.ok(expected >= 115, `only ${expected} classes fit`);
  });
});
