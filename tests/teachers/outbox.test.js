import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  addToOutbox,
  removeSent,
  applyOutbox,
} from '../../public/teachers/js/outbox.js';

const FIRST = { reviewedUpTo: 'g7-c001-e1-b', wrongExercises: [] };
const NEWER = {
  reviewedUpTo: 'g7-c001-e1-d',
  wrongExercises: ['g7-c001-e1-c'],
};

describe('addToOutbox', () => {
  test('adds a review by student', () => {
    assert.deepEqual(addToOutbox({}, 'child-1', FIRST), { 'child-1': FIRST });
  });

  test('a newer review of the same student replaces the older one', () => {
    const outbox = addToOutbox({ 'child-1': FIRST }, 'child-1', NEWER);
    assert.deepEqual(outbox, { 'child-1': NEWER });
  });

  test('keeps the other students', () => {
    const outbox = addToOutbox({ 'child-2': FIRST }, 'child-1', NEWER);
    assert.deepEqual(Object.keys(outbox), ['child-2', 'child-1']);
  });

  test('does not change the outbox it gets', () => {
    const outbox = {};
    addToOutbox(outbox, 'child-1', FIRST);
    assert.deepEqual(outbox, {});
  });
});

describe('removeSent', () => {
  test('takes out the review the server saved', () => {
    assert.deepEqual(removeSent({ 'child-1': FIRST }, 'child-1', FIRST), {});
  });

  test('keeps a newer review saved while the older one was being sent', () => {
    const outbox = { 'child-1': NEWER };
    assert.deepEqual(removeSent(outbox, 'child-1', FIRST), outbox);
  });

  test('keeps the other students', () => {
    const outbox = { 'child-1': FIRST, 'child-2': NEWER };
    assert.deepEqual(removeSent(outbox, 'child-1', FIRST), {
      'child-2': NEWER,
    });
  });

  test('does nothing for a student not in the outbox', () => {
    const outbox = { 'child-2': NEWER };
    assert.deepEqual(removeSent(outbox, 'child-1', FIRST), outbox);
  });
});

describe('applyOutbox', () => {
  const ana = {
    id: 'child-1',
    name: 'Ana',
    groupId: '7-1',
    progress: { markedUpTo: 2, reviewedUpTo: null, wrongExercises: [] },
  };
  const luis = { ...ana, id: 'child-2', name: 'Luis' };

  test('shows the waiting review over the server data', () => {
    const [result] = applyOutbox([ana], { 'child-1': NEWER });
    assert.deepEqual(result.progress, {
      markedUpTo: 2,
      reviewedUpTo: 'g7-c001-e1-d',
      wrongExercises: ['g7-c001-e1-c'],
    });
  });

  test('leaves the students without a waiting review as they are', () => {
    const [, result] = applyOutbox([ana, luis], { 'child-1': NEWER });
    assert.equal(result, luis);
  });
});
