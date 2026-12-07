import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  dayFromText,
  formatDayLongMonth,
  formatWeekday,
  isRealDay,
  maskDayText,
  textFromDay,
  dayFromDate,
} from '../public/js/dates.js';

describe('formatDayLongMonth', () => {
  test('writes the day and the whole month name', () => {
    assert.equal(formatDayLongMonth(new Date(2026, 11, 4)), '4 de diciembre');
  });

  test('does not add a zero to one-digit days', () => {
    assert.equal(formatDayLongMonth(new Date(2027, 0, 1)), '1 de enero');
  });
});

describe('formatWeekday', () => {
  test('writes the weekday, the day and the whole month name', () => {
    assert.equal(
      formatWeekday(new Date(2026, 11, 4)),
      'viernes, 4 de diciembre',
    );
  });
});

describe('maskDayText', () => {
  test('puts the slashes in while the admin types', () => {
    assert.equal(maskDayText('0'), '0');
    assert.equal(maskDayText('041'), '04/1');
    assert.equal(maskDayText('04122026'), '04/12/2026');
  });

  test('keeps only digits and at most eight of them', () => {
    assert.equal(maskDayText('04/12/2026'), '04/12/2026');
    assert.equal(maskDayText('04a12-20269'), '04/12/2026');
  });
});

describe('dayFromText', () => {
  test('turns dd/mm/aaaa into the saved day', () => {
    assert.equal(dayFromText('04/12/2026'), '2026-12-04');
  });

  test('gives back any other text unchanged', () => {
    assert.equal(dayFromText('4/12'), '4/12');
    assert.equal(dayFromText(''), '');
  });
});

describe('textFromDay', () => {
  test('turns the saved day into dd/mm/aaaa', () => {
    assert.equal(textFromDay('2026-12-04'), '04/12/2026');
  });

  test('gives back any other text unchanged', () => {
    assert.equal(textFromDay(''), '');
  });
});

describe('isRealDay', () => {
  test('accepts a day that exists', () => {
    assert.equal(isRealDay('2024-02-29'), true);
  });

  test('rejects a day that does not exist or has the wrong shape', () => {
    assert.equal(isRealDay('2026-02-30'), false);
    assert.equal(isRealDay('04/12/2026'), false);
  });
});

test('dayFromDate uses the local day, also late in the evening', () => {
  assert.equal(dayFromDate(new Date(2026, 1, 3, 23, 30)), '2026-02-03');
});
