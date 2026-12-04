import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  isReadyForQuiz,
  quizClasses,
} from '../../public/progress/js/weekly-quiz.js';

describe('isReadyForQuiz', () => {
  test('is true when the class was reviewed 7 days before the quiz', () => {
    const reviewedAt = new Date('2026-12-01');
    const quizDate = new Date('2026-12-08');
    assert.equal(isReadyForQuiz(reviewedAt, quizDate), true);
  });
  test('is false when the class was reviewed only 6 days before the quiz', () => {
    const reviewedAt = new Date('2026-12-01');
    const quizDate = new Date('2026-12-07');
    assert.equal(isReadyForQuiz(reviewedAt, quizDate), false);
  });
});

describe('quizClasses', () => {
  test('takes only the reviewed classes', () => {
    const quizDate = new Date('2026-12-08');
    const classes = [
      {
        classId: 'g7-c001',
        state: 'reviewed',
        reviewedAt: new Date('2026-12-01'),
      },
      { classId: 'g7-c002', state: 'pending' },
      {
        classId: 'g7-c003',
        state: 'mastered',
        reviewedAt: new Date('2026-11-20'),
      },
    ];
    assert.deepEqual(quizClasses(classes, quizDate), ['g7-c001']);
  });

  test('puts the classes reviewed longest ago first', () => {
    const quizDate = new Date('2026-12-08');
    const classes = [
      {
        classId: 'g7-c001',
        state: 'reviewed',
        reviewedAt: new Date('2026-11-25'),
      },
      {
        classId: 'g7-c002',
        state: 'reviewed',
        reviewedAt: new Date('2026-11-10'),
      },
    ];
    assert.deepEqual(quizClasses(classes, quizDate), ['g7-c002', 'g7-c001']);
  });
});
