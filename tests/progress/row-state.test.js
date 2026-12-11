import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { rowState } from '../../public/progress/js/row-state.js';

describe('rowState', () => {
  test('is future when the class has no task yet', () => {
    assert.equal(rowState({ task: null, currentId: 'g7-c002' }), 'future');
  });
  test('is current when the task is the oldest pending one', () => {
    const task = { classId: 'g7-c002', state: 'pending' };
    assert.equal(rowState({ task, currentId: 'g7-c002' }), 'current');
  });
  test('a practice only class is to do or done, never reviewed', () => {
    const rows = ['pending', 'notReviewed', 'reviewed'].map((state) =>
      rowState({
        task: { classId: 'g7-c028', state },
        currentId: null,
        isPracticeOnly: true,
      }),
    );
    assert.deepEqual(rows, ['to-do', 'done', 'done']);
  });
  test('translates the task state to the row state', () => {
    const task = { classId: 'g7-c001', state: 'notReviewed' };
    assert.equal(rowState({ task, currentId: 'g7-c002' }), 'not-reviewed');
  });
});
