import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { absenceDays } from '../../public/families/js/absences.js';

describe('absenceDays', () => {
  test('no absences gives an empty list', () => {
    assert.deepEqual(absenceDays([]), []);
  });

  test('puts the newest absence first', () => {
    const days = absenceDays(['2026-11-30', '2026-12-04', '2026-12-02']);
    assert.deepEqual(
      days.map((day) => day.getDate()),
      [4, 2, 30],
    );
  });

  test('reads the date as a local day, not as midnight in London', () => {
    const [day] = absenceDays(['2026-12-04']);
    assert.equal(day.getFullYear(), 2026);
    assert.equal(day.getMonth(), 11); // December: months count from 0
    assert.equal(day.getDate(), 4);
  });

  test('does not change the list it receives', () => {
    const absences = ['2026-12-02', '2026-12-04'];
    absenceDays(absences);
    assert.deepEqual(absences, ['2026-12-02', '2026-12-04']);
  });
});
