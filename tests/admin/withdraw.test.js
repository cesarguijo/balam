import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkLastDay,
  isEarlierMonth,
  suggestLastDay,
} from '../../public/admin/js/withdraw.js';

// 2027-02-08 is a Monday; the week of 2027-03-22 is a holiday
const schoolYear = {
  startDate: '2027-02-08',
  lastDay: '2027-10-30',
  offWeeks: [
    {
      monday: '2027-03-22',
      kind: /** @type {const} */ ('holiday'),
      name: 'Semana Santa',
    },
  ],
};
const suggest = (student, until) => suggestLastDay(student, until, schoolYear);

describe('suggestLastDay', () => {
  const present = { enrolledOn: null, absences: [] };

  test('is today if the student came today', () => {
    assert.equal(suggest(present, '2027-02-10').day, '2027-02-10');
  });

  test('skips the last absences', () => {
    const student = { ...present, absences: ['2027-02-11', '2027-02-12'] };
    assert.equal(suggest(student, '2027-02-12').day, '2027-02-10');
  });

  test('skips weekends and holiday weeks, across months', () => {
    assert.equal(suggest(present, '2027-03-28').day, '2027-03-19');
    const student = { ...present, absences: ['2027-03-01'] };
    assert.equal(suggest(student, '2027-03-01').day, '2027-02-26');
  });

  test('is null if the student never came after enrolling', () => {
    const student = { enrolledOn: '2027-02-11', absences: ['2027-02-11'] };
    assert.equal(suggest(student, '2027-02-11').day, null);
  });

  test('is null before the school year starts', () => {
    assert.deepEqual(suggest(present, '2027-01-15'), {
      day: null,
      recentDays: [],
    });
  });

  test('works when the school year crosses December', () => {
    const crossing = { ...schoolYear, startDate: '2026-11-23' };
    const student = { ...present, absences: ['2027-01-01'] };
    assert.equal(
      suggestLastDay(student, '2027-01-01', crossing).day,
      '2026-12-31',
    );
  });

  test('lists the days from the suggestion back, so a forgotten day shows', () => {
    const absences = ['2027-02-09', '2027-02-10', '2027-02-12'];
    assert.deepEqual(suggest({ ...present, absences }, '2027-02-12'), {
      day: '2027-02-11',
      recentDays: [
        { day: '2027-02-11', absent: false },
        { day: '2027-02-10', absent: true },
        { day: '2027-02-09', absent: true },
        { day: '2027-02-08', absent: false },
      ],
    });
  });

  test('lists at most ten days', () => {
    assert.equal(suggest(present, '2027-03-19').recentDays.length, 10);
  });
});

describe('checkLastDay', () => {
  const today = '2027-03-10';

  test('accepts a past day and today', () => {
    assert.deepEqual(checkLastDay('05/03/2027', today, null), {
      valid: true,
      day: '2027-03-05',
    });
    assert.equal(checkLastDay('10/03/2027', today, null).valid, true);
  });

  for (const [text, error] of [
    ['', 'empty'],
    ['30/02/2027', 'date'],
    ['11/03/2027', 'future'],
    ['28/02/2027', 'before-enrolled'],
  ]) {
    test(`rejects "${text}" with ${error}`, () => {
      assert.deepEqual(checkLastDay(text, today, '2027-03-01'), {
        valid: false,
        error,
      });
    });
  }
});

describe('isEarlierMonth', () => {
  test('compares months, also across years', () => {
    assert.equal(isEarlierMonth('2027-03-31', '2027-04-01'), true);
    assert.equal(isEarlierMonth('2026-12-31', '2027-01-01'), true);
    assert.equal(isEarlierMonth('2027-04-01', '2027-04-30'), false);
  });
});
