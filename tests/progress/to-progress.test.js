import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { toProgress } from '../../public/progress/js/to-progress.js';

describe('toProgress', () => {
  test('keeps only what the screens need', () => {
    const data = {
      groupId: '7-1',
      familyUids: ['abc123'],
      markedUpTo: 4,
      reviewedUpTo: 'g7-c003-e1-b',
      wrongExercises: ['g7-c002-e1-a'],
      masteredClasses: ['g7-c001'],
      yearStartMastered: 0,
      absences: ['2026-12-02'],
      enrolledOn: '2026-12-01',
    };

    assert.deepEqual(toProgress(data), {
      markedUpTo: 4,
      reviewedUpTo: 'g7-c003-e1-b',
      wrongExercises: ['g7-c002-e1-a'],
      notDone: [],
      masteredClasses: ['g7-c001'],
      yearStartMastered: 0,
      yearStartReviewed: 0,
      absences: ['2026-12-02'],
      enrolledOn: '2026-12-01',
    });
  });

  test('fails if it is not an object', () => {
    for (const data of [undefined, null, 'progress']) {
      assert.throws(() => toProgress(data), TypeError);
    }
  });

  test('a new student with only markedUpTo has nothing reviewed, wrong, mastered or absent', () => {
    assert.deepEqual(toProgress({ markedUpTo: 0 }), {
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      notDone: [],
      masteredClasses: [],
      yearStartMastered: 0,
      yearStartReviewed: 0,
      absences: [],
      enrolledOn: null,
    });
  });

  test('drops the lists of the old document (ADR 0024)', () => {
    const data = {
      markedUpTo: 2,
      notReviewed: ['g7-c002'],
      needsFixing: ['g7-c001'],
    };
    assert.deepEqual(Object.keys(toProgress(data)), [
      'markedUpTo',
      'reviewedUpTo',
      'wrongExercises',
      'notDone',
      'masteredClasses',
      'yearStartMastered',
      'yearStartReviewed',
      'absences',
      'enrolledOn',
    ]);
  });

  test('fails if reviewedUpTo is not a text or null', () => {
    for (const reviewedUpTo of [4, ['g7-c001'], {}]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, reviewedUpTo }),
        TypeError,
      );
    }
  });

  test('fails if wrongExercises has something that is not a text', () => {
    for (const wrongExercises of ['g7-c001-e1', [1]]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, wrongExercises }),
        TypeError,
      );
    }
  });

  test('fails if markedUpTo is not a whole number from 0 up', () => {
    for (const markedUpTo of [undefined, '4', 2.5, -1]) {
      assert.throws(() => toProgress({ markedUpTo }), TypeError);
    }
  });

  test('fails if masteredClasses has something that is not a text', () => {
    for (const masteredClasses of ['g7-c001', [1]]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, masteredClasses }),
        TypeError,
      );
    }
  });

  test('fails if yearStartMastered is not a whole number from 0 up', () => {
    for (const yearStartMastered of ['4', 2.5, -1]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, yearStartMastered }),
        TypeError,
      );
    }
  });

  test('an old document counts the mastered classes as reviewed at the start', () => {
    const data = { markedUpTo: 1, yearStartMastered: 4 };
    assert.equal(toProgress(data).yearStartReviewed, 4);
  });

  test('fails if yearStartReviewed is not a whole number from 0 up', () => {
    for (const yearStartReviewed of ['4', 2.5, -1]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, yearStartReviewed }),
        TypeError,
      );
    }
  });

  test('fails if absences has something that is not a text', () => {
    for (const absences of ['2026-12-02', [20261202]]) {
      assert.throws(() => toProgress({ markedUpTo: 1, absences }), TypeError);
    }
  });
});
