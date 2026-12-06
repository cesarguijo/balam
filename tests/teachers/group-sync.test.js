import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mergeChanges } from '../../public/teachers/js/group-sync.js';

/**
 * A student with only what the merge looks at.
 * @param {string} id
 * @param {number} updatedAt
 * @param {number | null} [deletedAt]
 * @param {number} [markedUpTo]
 */
function student(id, updatedAt, deletedAt = null, markedUpTo = 0) {
  return {
    id,
    name: id,
    groupId: '7-1',
    progress: { markedUpTo, reviewedUpTo: null, wrongExercises: [] },
    updatedAt,
    deletedAt,
  };
}

describe('mergeChanges', () => {
  test('the first download is the whole group', () => {
    const copy = mergeChanges(null, [student('a', 10), student('b', 20)]);
    assert.deepEqual(
      copy.students.map((item) => item.id),
      ['a', 'b'],
    );
    assert.equal(copy.syncedUpTo, 20);
  });

  test('a changed student replaces the old one', () => {
    const copy = {
      students: [student('a', 10), student('b', 20)],
      syncedUpTo: 20,
    };
    const merged = mergeChanges(copy, [student('a', 30, null, 4)]);
    assert.equal(
      merged.students.find((item) => item.id === 'a')?.progress.markedUpTo,
      4,
    );
    assert.equal(merged.students.length, 2);
    assert.equal(merged.syncedUpTo, 30);
  });

  test('a new student is added', () => {
    const copy = { students: [student('a', 10)], syncedUpTo: 10 };
    const merged = mergeChanges(copy, [student('c', 40)]);
    assert.deepEqual(
      merged.students.map((item) => item.id),
      ['a', 'c'],
    );
  });

  test('a deleted student leaves, and its date still counts', () => {
    const copy = {
      students: [student('a', 10), student('b', 20)],
      syncedUpTo: 20,
    };
    const merged = mergeChanges(copy, [student('b', 50, 50)]);
    assert.deepEqual(
      merged.students.map((item) => item.id),
      ['a'],
    );
    assert.equal(merged.syncedUpTo, 50);
  });

  test('a deleted student in the first download is not added', () => {
    const merged = mergeChanges(null, [student('a', 10), student('b', 20, 20)]);
    assert.deepEqual(
      merged.students.map((item) => item.id),
      ['a'],
    );
  });

  test('no changes keep the copy and its date', () => {
    const copy = { students: [student('a', 10)], syncedUpTo: 10 };
    assert.deepEqual(mergeChanges(copy, []), copy);
  });

  test('does not change the copy it gets', () => {
    const copy = { students: [student('a', 10)], syncedUpTo: 10 };
    mergeChanges(copy, [student('a', 30, 30)]);
    assert.equal(copy.students.length, 1);
  });
});
