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
        notDone: [],
        masteredClasses: [],
        yearStartMastered: 0,
        yearStartReviewed: 0,
        absences: [],
        enrolledOn: null,
      },
      absences: [],
      lastQuizReviewedUpTo: null,
      updatedAt: 2000,
      deletedAt: null,
      withdrawnOn: null,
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

  test('keeps the day a student withdrew (ADR 0048)', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      updatedAt: 5,
      withdrawnOn: '2027-03-05',
    };
    assert.equal(toStudent('child-1', data).withdrawnOn, '2027-03-05');
    assert.throws(() => toStudent('child-1', { ...data, withdrawnOn: 5 }));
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

  test('keeps the quiz fields, or none without them (ADR 0033)', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      updatedAt: 2000,
    };
    const empty = toStudent('child-1', data);
    assert.deepEqual(empty.progress.masteredClasses, []);
    assert.equal(empty.lastQuizReviewedUpTo, null);

    const quizzed = toStudent('child-1', {
      ...data,
      masteredClasses: ['g7-c001'],
      lastQuizReviewedUpTo: 'g7-c002-e1',
    });
    assert.deepEqual(quizzed.progress.masteredClasses, ['g7-c001']);
    assert.equal(quizzed.lastQuizReviewedUpTo, 'g7-c002-e1');
  });

  test('fails with bad quiz fields', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      updatedAt: 2000,
    };
    assert.throws(
      () => toStudent('child-1', { ...data, masteredClasses: 'g7-c001' }),
      TypeError,
    );
    assert.throws(
      () => toStudent('child-1', { ...data, lastQuizReviewedUpTo: 5 }),
      TypeError,
    );
  });

  test('keeps yearStartMastered, or 0 when it is missing', () => {
    const data = {
      name: 'Ana',
      groupId: '7-1',
      markedUpTo: 0,
      updatedAt: 2000,
    };
    assert.equal(toStudent('child-1', data).progress.yearStartMastered, 0);
    assert.equal(
      toStudent('child-1', { ...data, yearStartMastered: 57 }).progress
        .yearStartMastered,
      57,
    );
    assert.throws(
      () => toStudent('child-1', { ...data, yearStartMastered: '57' }),
      TypeError,
    );
  });
});
