import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { toStudent } from '../../public/teachers/js/to-student.js';

describe('toStudent', () => {
  test('keeps the name, the group and the progress', () => {
    const data = {
      groupId: '7-1',
      familyUids: ['family-1'],
      name: 'Ana',
      markedUpTo: 2,
      reviewedUpTo: 'g7-c001-e1-d',
      wrongExercises: ['g7-c001-e1-b'],
      createdAt: 1000,
      updatedAt: 2000,
      deletedAt: null,
    };
    assert.deepEqual(toStudent('child-1', data), {
      id: 'child-1',
      name: 'Ana',
      groupId: '7-1',
      progress: {
        markedUpTo: 2,
        reviewedUpTo: 'g7-c001-e1-d',
        wrongExercises: ['g7-c001-e1-b'],
      },
      absences: [],
      updatedAt: 2000,
      deletedAt: null,
    });
  });

  test('keeps when a student was taken out (ADR 0030)', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      updatedAt: 5,
      deletedAt: 5,
    };
    assert.equal(toStudent('child-1', data).deletedAt, 5);
  });

  test('fails without updatedAt or with a deletedAt that is not a date', () => {
    assert.throws(
      () =>
        toStudent('child-1', { name: 'Ana', groupId: '7-1', markedUpTo: 0 }),
      TypeError,
    );
    assert.throws(
      () =>
        toStudent('child-1', {
          name: 'Ana',
          groupId: '7-1',
          markedUpTo: 0,
          updatedAt: 5,
          deletedAt: 'yesterday',
        }),
      TypeError,
    );
  });

  test('fails without a name (ADR 0029)', () => {
    assert.throws(
      () =>
        toStudent('child-1', { groupId: '7-1', markedUpTo: 0, updatedAt: 1 }),
      TypeError,
    );
  });

  test('fails without a group', () => {
    assert.throws(
      () => toStudent('child-1', { name: 'Ana', markedUpTo: 0, updatedAt: 1 }),
      TypeError,
    );
  });

  test('fails with a bad progress', () => {
    assert.throws(
      () => toStudent('child-1', { name: 'Ana', groupId: '7-1', updatedAt: 1 }),
      TypeError,
    );
  });

  test('keeps the absences, or an empty list without them (ADR 0031)', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      updatedAt: 2000,
    };
    assert.deepEqual(toStudent('child-1', data).absences, []);
    assert.deepEqual(
      toStudent('child-1', { ...data, absences: ['2026-12-04'] }).absences,
      ['2026-12-04'],
    );
  });
});
