import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  absentIds,
  queueAttendance,
  removeSentAttendance,
  toggleAbsent,
} from '../../public/teachers/js/attendance.js';

describe('absentIds', () => {
  test('gives an empty list when nobody is absent', () => {
    const students = [{ id: 'child-1', absences: [] }];
    assert.deepEqual(absentIds(students, '2026-12-04'), []);
  });
  test('gives the id of a student absent today', () => {
    const students = [
      { id: 'child-1', absences: [] },
      { id: 'child-2', absences: ['2026-12-04'] },
    ];
    assert.deepEqual(absentIds(students, '2026-12-04'), ['child-2']);
  });
  test('treats a student without absences as present', () => {
    const students = [{ id: 'child-1' }];
    assert.deepEqual(absentIds(students, '2026-12-04'), []);
  });
});

describe('toggleAbsent', () => {
  test('adds the day when the student was present', () => {
    assert.deepEqual(toggleAbsent([], '2026-12-04'), ['2026-12-04']);
  });
  test('removes the day when the student was absent', () => {
    assert.deepEqual(toggleAbsent(['2026-12-04'], '2026-12-04'), []);
  });
  test('treats a student without absences as present', () => {
    assert.deepEqual(toggleAbsent(undefined, '2026-12-04'), ['2026-12-04']);
  });
});

describe('queueAttendance', () => {
  test('adds a tap to an empty outbox', () => {
    assert.deepEqual(queueAttendance({}, 'child-1', '2026-12-04', true), {
      'child-1/2026-12-04': {
        childId: 'child-1',
        day: '2026-12-04',
        absent: true,
      },
    });
  });
  test('replaces an older tap of the same student and day', () => {
    const outbox = queueAttendance({}, 'child-1', '2026-12-04', true);
    assert.deepEqual(queueAttendance(outbox, 'child-1', '2026-12-04', false), {
      'child-1/2026-12-04': {
        childId: 'child-1',
        day: '2026-12-04',
        absent: false,
      },
    });
  });
  test('keeps taps of different days apart', () => {
    const outbox = queueAttendance({}, 'child-1', '2026-12-03', true);
    const result = queueAttendance(outbox, 'child-1', '2026-12-04', true);
    assert.equal(Object.keys(result).length, 2);
  });
});

describe('removeSentAttendance', () => {
  test('takes out the tap the server saved', () => {
    const sent = { childId: 'child-1', day: '2026-12-04', absent: true };
    const outbox = { 'child-1/2026-12-04': sent };
    assert.deepEqual(removeSentAttendance(outbox, sent), {});
  });
  test('keeps a newer tap made while sending', () => {
    const sent = { childId: 'child-1', day: '2026-12-04', absent: true };
    const newer = { childId: 'child-1', day: '2026-12-04', absent: false };
    const outbox = { 'child-1/2026-12-04': newer };
    assert.deepEqual(removeSentAttendance(outbox, sent), outbox);
  });
});
