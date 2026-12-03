import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  nextState,
  oldestPendingTask,
  classTasks,
  currentClassNumber,
  markDone,
} from '../../public/progress/js/task-state.js';

/** @typedef {import('../../public/progress/js/task-state.js').ClassTask} ClassTask */

describe('oldestPendingTask', () => {
  test('gives the first pending class', () => {
    /** @type {ClassTask[]} */
    const classes = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'pending' },
      { classId: 'g7-c003', state: 'pending' },
    ];
    assert.equal(oldestPendingTask(classes)?.classId, 'g7-c002');
  });

  test('a class that needs fixing counts as pending', () => {
    /** @type {ClassTask[]} */
    const classes = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'needsFixing' },
      { classId: 'g7-c003', state: 'pending' },
    ];
    assert.equal(oldestPendingTask(classes)?.classId, 'g7-c002');
  });

  test('gives null when the child is up to date', () => {
    /** @type {ClassTask[]} */
    const classes = [
      { classId: 'g7-c001', state: 'mastered' },
      { classId: 'g7-c002', state: 'reviewed' },
      { classId: 'g7-c003', state: 'notReviewed' },
    ];
    assert.equal(oldestPendingTask(classes), null);
  });
});

describe('nextState', () => {
  test('a pending task becomes not reviewed when the family marks it done', () => {
    assert.equal(nextState('pending', 'familyMarkedDone'), 'notReviewed');
  });

  test('a not reviewed task becomes reviewed when the teacher approves it', () => {
    assert.equal(nextState('notReviewed', 'teacherApproved'), 'reviewed');
  });

  test('a not reviewed task needs fixing when the teacher asks for a fix', () => {
    assert.equal(nextState('notReviewed', 'teacherAskedFix'), 'needsFixing');
  });

  test('a task that needs fixing is not reviewed again when the family marks it done', () => {
    assert.equal(nextState('needsFixing', 'familyMarkedDone'), 'notReviewed');
  });

  test('a reviewed task becomes mastered when the quiz is passed', () => {
    assert.equal(nextState('reviewed', 'quizPassed'), 'mastered');
  });

  test('a mastered task stays mastered when nothing applies', () => {
    assert.equal(nextState('mastered', 'teacherAskedFix'), 'mastered');
  });
});

describe('classTasks', () => {
  test('a class after markedUpTo and up to expected is pending', () => {
    const progress = { markedUpTo: 0, notReviewed: [], needsFixing: [] };
    const tasks = classTasks({ classIds: ['g7-c001'], progress, expected: 1 });
    assert.deepEqual(tasks, [{ classId: 'g7-c001', state: 'pending' }]);
  });
  test('a marked class waiting for the teacher is notReviewed', () => {
    const progress = {
      markedUpTo: 1,
      notReviewed: ['g7-c001'],
      needsFixing: [],
    };
    const tasks = classTasks({ classIds: ['g7-c001'], progress, expected: 1 });
    assert.deepEqual(tasks, [{ classId: 'g7-c001', state: 'notReviewed' }]);
  });
  test('a marked class in no list is reviewed', () => {
    const progress = { markedUpTo: 1, notReviewed: [], needsFixing: [] };
    const tasks = classTasks({ classIds: ['g7-c001'], progress, expected: 1 });
    assert.deepEqual(tasks, [{ classId: 'g7-c001', state: 'reviewed' }]);
  });
  test('a marked class the teacher asked to fix is needsFixing', () => {
    const progress = {
      markedUpTo: 1,
      notReviewed: [],
      needsFixing: ['g7-c001'],
    };
    const tasks = classTasks({ classIds: ['g7-c001'], progress, expected: 1 });
    assert.deepEqual(tasks, [{ classId: 'g7-c001', state: 'needsFixing' }]);
  });
});

describe('currentClassNumber', () => {
  test('is the number of the oldest pending task', () => {
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'pending' },
    ];
    assert.equal(currentClassNumber(tasks), 2);
  });
  test('is the last task when the student is up to date', () => {
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'notReviewed' },
    ];
    assert.equal(currentClassNumber(tasks), 2);
  });
});

describe('markDone', () => {
  test('a pending task moves markedUpTo and waits for the teacher', () => {
    const progress = { markedUpTo: 2, notReviewed: [], needsFixing: [] };
    const result = markDone(progress, { classId: 'g7-c003', state: 'pending' });
    assert.deepEqual(result, {
      markedUpTo: 3,
      notReviewed: ['g7-c003'],
      needsFixing: [],
    });
  });

  test('a task to fix leaves needsFixing and waits for the teacher', () => {
    const progress = {
      markedUpTo: 3,
      notReviewed: ['g7-c003'],
      needsFixing: ['g7-c002'],
    };
    const result = markDone(progress, {
      classId: 'g7-c002',
      state: 'needsFixing',
    });
    assert.deepEqual(result, {
      markedUpTo: 3,
      notReviewed: ['g7-c003', 'g7-c002'],
      needsFixing: [],
    });
  });

  test('a task already done leaves the progress the same', () => {
    const progress = { markedUpTo: 1, notReviewed: [], needsFixing: [] };
    const result = markDone(progress, {
      classId: 'g7-c001',
      state: 'reviewed',
    });
    assert.deepEqual(result, progress);
  });

  test('does not change the progress it gets', () => {
    const progress = { markedUpTo: 0, notReviewed: [], needsFixing: [] };
    markDone(progress, { classId: 'g7-c001', state: 'pending' });
    assert.deepEqual(progress, {
      markedUpTo: 0,
      notReviewed: [],
      needsFixing: [],
    });
  });
});
