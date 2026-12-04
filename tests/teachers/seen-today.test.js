import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  dayKey,
  seenIds,
  markSeen,
} from '../../public/teachers/js/seen-today.js';

const DEC_4 = new Date(2026, 11, 4, 8, 30);
const DEC_5 = new Date(2026, 11, 5, 7, 0);

describe('dayKey', () => {
  test('writes the local day with two-digit month and day', () => {
    assert.equal(dayKey(new Date(2026, 0, 9)), '2026-01-09');
  });
});

describe('seenIds', () => {
  test('gives the students seen today', () => {
    const seen = { day: '2026-12-04', ids: ['child-1'] };
    assert.deepEqual(seenIds(seen, DEC_4), ['child-1']);
  });

  test('a list from another day is empty', () => {
    const seen = { day: '2026-12-04', ids: ['child-1'] };
    assert.deepEqual(seenIds(seen, DEC_5), []);
  });

  test('nothing stored is empty', () => {
    assert.deepEqual(seenIds(null, DEC_4), []);
  });
});

describe('markSeen', () => {
  test('adds a student to today', () => {
    assert.deepEqual(markSeen(null, 'child-1', DEC_4), {
      day: '2026-12-04',
      ids: ['child-1'],
    });
  });

  test('does not repeat a student', () => {
    const seen = { day: '2026-12-04', ids: ['child-1'] };
    assert.deepEqual(markSeen(seen, 'child-1', DEC_4), seen);
  });

  test('a new day starts a new list', () => {
    const seen = { day: '2026-12-04', ids: ['child-1'] };
    assert.deepEqual(markSeen(seen, 'child-2', DEC_5), {
      day: '2026-12-05',
      ids: ['child-2'],
    });
  });
});
