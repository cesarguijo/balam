import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  addQuizToOutbox,
  applyQuizOutbox,
  canRemoveMasteredClass,
  withoutMasteredClass,
  quizResult,
  removeSentQuiz,
  studentQuiz,
  ungradedCount,
} from '../../public/teachers/js/quiz-grading.js';

/** Two classes of 7.º, each with one exercise. */
const classes = [
  { id: 'g7-c001', exercises: [{ number: 1 }] },
  { id: 'g7-c002', exercises: [{ number: 1 }] },
];

/**
 * A student as the copy keeps it, with only what these tests need.
 * @param {object} [fields] - Fields to change.
 * @returns {any}
 */
function student({ masteredClasses = [], ...fields } = {}) {
  return {
    id: 'child-1',
    progress: {
      markedUpTo: 2,
      reviewedUpTo: 'g7-c002-e1',
      wrongExercises: [],
      masteredClasses,
    },
    lastQuizReviewedUpTo: 'g7-c002-e1',
    ...fields,
  };
}

describe('studentQuiz', () => {
  test('gives the classes reviewed by the last quiz and not mastered', () => {
    const quiz = studentQuiz(
      student({ masteredClasses: ['g7-c001'] }),
      classes,
    );
    assert.deepEqual(quiz, ['g7-c002']);
  });

  test('a copy without the quiz fields takes every class reviewed', () => {
    const old = student();
    delete old.progress.masteredClasses;
    delete old.lastQuizReviewedUpTo;
    assert.deepEqual(studentQuiz(old, classes), ['g7-c001', 'g7-c002']);
  });
});

describe('ungradedCount', () => {
  test('counts the classes without a grade', () => {
    const count = ungradedCount(['g7-c001', 'g7-c002'], {
      'g7-c001': 'review',
    });
    assert.equal(count, 1);
  });

  test('is 0 when every class is graded', () => {
    const grades = { 'g7-c001': 'right', 'g7-c002': 'review' };
    assert.equal(ungradedCount(['g7-c001', 'g7-c002'], grades), 0);
  });
});

describe('quizResult', () => {
  test('keeps only the classes answered right, and today’s marker', () => {
    const grades = { 'g7-c001': 'right', 'g7-c002': 'review' };
    const result = quizResult(['g7-c001', 'g7-c002'], grades, 'g7-c005-e1');
    assert.deepEqual(result, {
      masteredClasses: ['g7-c001'],
      reviewedUpTo: 'g7-c005-e1',
    });
  });
});

const RESULT = { masteredClasses: ['g7-c001'], reviewedUpTo: 'g7-c002-e1' };
const NEWER = { masteredClasses: ['g7-c002'], reviewedUpTo: 'g7-c005-e1' };

describe('addQuizToOutbox', () => {
  test('adds a result by student', () => {
    assert.deepEqual(addQuizToOutbox({}, 'child-1', RESULT), {
      'child-1': RESULT,
    });
  });

  test('a newer result keeps the mastered classes of the older one', () => {
    const outbox = addQuizToOutbox({ 'child-1': RESULT }, 'child-1', NEWER);
    assert.deepEqual(outbox, {
      'child-1': {
        masteredClasses: ['g7-c001', 'g7-c002'],
        reviewedUpTo: 'g7-c005-e1',
      },
    });
  });

  test('does not change the outbox it gets', () => {
    const outbox = {};
    addQuizToOutbox(outbox, 'child-1', RESULT);
    assert.deepEqual(outbox, {});
  });
});

describe('removeSentQuiz', () => {
  test('takes out the result the server saved', () => {
    assert.deepEqual(
      removeSentQuiz({ 'child-1': RESULT }, 'child-1', RESULT),
      {},
    );
  });

  test('keeps a newer result saved while sending', () => {
    const outbox = { 'child-1': NEWER };
    assert.equal(removeSentQuiz(outbox, 'child-1', RESULT), outbox);
  });
});

describe('applyQuizOutbox', () => {
  test('puts the waiting result over the copy', () => {
    const [ana] = applyQuizOutbox([student({ masteredClasses: ['g7-c003'] })], {
      'child-1': NEWER,
    });
    assert.deepEqual(ana.progress.masteredClasses, ['g7-c003', 'g7-c002']);
    assert.equal(ana.lastQuizReviewedUpTo, 'g7-c005-e1');
  });

  test('leaves the same object when nothing waits', () => {
    const ana = student();
    assert.equal(applyQuizOutbox([ana], {})[0], ana);
  });
});

describe('canRemoveMasteredClass', () => {
  test('a class that is not mastered cannot be removed', () => {
    const progress = { masteredClasses: ['g7-c001'], yearStartMastered: 0 };
    assert.equal(canRemoveMasteredClass(progress, 'g7-c002'), false);
  });

  test('a mastered class can be removed', () => {
    const progress = { masteredClasses: ['g7-c001'], yearStartMastered: 0 };
    assert.equal(canRemoveMasteredClass(progress, 'g7-c001'), true);
  });

  test('the list never gets shorter than where the year started', () => {
    const progress = { masteredClasses: ['g7-c001'], yearStartMastered: 1 };
    assert.equal(canRemoveMasteredClass(progress, 'g7-c001'), false);
  });

  test('an older progress without the fields has nothing to remove', () => {
    assert.equal(canRemoveMasteredClass({}, 'g7-c001'), false);
  });
});

describe('withoutMasteredClass', () => {
  test("takes the class out of that student's mastered classes", () => {
    const students = [student({ masteredClasses: ['g7-c001', 'g7-c002'] })];
    const [changed] = withoutMasteredClass(students, 'child-1', 'g7-c001');
    assert.deepEqual(changed.progress.masteredClasses, ['g7-c002']);
  });

  test('leaves the other students as they are', () => {
    const other = student({ id: 'child-2', masteredClasses: ['g7-c001'] });
    const [, same] = withoutMasteredClass(
      [student(), other],
      'child-1',
      'g7-c001',
    );
    assert.equal(same, other);
  });
});
