import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { toProgress } from '../../public/progress/js/to-progress.js';

describe('toProgress', () => {
  test('keeps only what the screens need', () => {
    const data = {
      groupId: '7-1',
      familyUids: ['abc123'],
      markedUpTo: 4,
      notReviewed: ['g7-c004'],
      needsFixing: ['g7-c002'],
      wrongExercises: ['g7-c002-e1'],
    };

    assert.deepEqual(toProgress(data), {
      markedUpTo: 4,
      notReviewed: ['g7-c004'],
      needsFixing: ['g7-c002'],
      wrongExercises: ['g7-c002-e1'],
    });
  });

  test('fails if it is not an object', () => {
    for (const data of [undefined, null, 'progress']) {
      assert.throws(() => toProgress(data), TypeError);
    }
  });

  test('accepts empty lists', () => {
    const data = {
      markedUpTo: 2,
      notReviewed: [],
      needsFixing: [],
      wrongExercises: [],
    };

    assert.deepEqual(toProgress(data), data);
  });

  test('reads a missing wrongExercises as an empty list', () => {
    const data = { markedUpTo: 2, notReviewed: [], needsFixing: [] };

    assert.deepEqual(toProgress(data).wrongExercises, []);
  });

  test('fails if wrongExercises has something that is not a text', () => {
    for (const wrongExercises of ['g7-c001-e1', [1]]) {
      assert.throws(
        () =>
          toProgress({
            markedUpTo: 1,
            notReviewed: [],
            needsFixing: [],
            wrongExercises,
          }),
        TypeError,
      );
    }
  });

  test('fails if markedUpTo is not a whole number from 0 up', () => {
    for (const markedUpTo of [undefined, '4', 2.5, -1]) {
      assert.throws(
        () => toProgress({ markedUpTo, notReviewed: [], needsFixing: [] }),
        TypeError,
      );
    }
  });

  test('fails if a list is missing or has something that is not a text', () => {
    for (const list of [undefined, 'g7-c001', [1]]) {
      assert.throws(
        () => toProgress({ markedUpTo: 1, notReviewed: list, needsFixing: [] }),
        TypeError,
      );
      assert.throws(
        () => toProgress({ markedUpTo: 1, notReviewed: [], needsFixing: list }),
        TypeError,
      );
    }
  });
});
