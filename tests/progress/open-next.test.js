import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { openNext } from '../../public/progress/js/task-state.js';

const classes = [{ id: 'g7-c001' }, { id: 'g7-c002' }];

describe('openNext', () => {
  test('opens the next class when nothing is left to do', () => {
    const tasks = [{ classId: 'g7-c001', state: 'notReviewed' }];

    assert.deepEqual(openNext(classes, tasks), [
      ...tasks,
      { classId: 'g7-c002', state: 'pending' },
    ]);
  });

  test('opens nothing while a class is still to do', () => {
    const tasks = [{ classId: 'g7-c001', state: 'pending' }];

    assert.deepEqual(openNext(classes, tasks), tasks);
  });

  test('opens nothing after the last class', () => {
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'reviewed' },
    ];

    assert.deepEqual(openNext(classes, tasks), tasks);
  });
});
