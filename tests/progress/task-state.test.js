import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { nextState, oldestPendingTask } from '../../public/progress/js/task-state.js';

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
