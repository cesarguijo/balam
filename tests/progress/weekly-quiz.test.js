import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { quizClasses } from '../../public/progress/js/weekly-quiz.js';

/** Three classes of 7.º: the first two with two exercises each. */
const classes = [
  { id: 'g7-c001', exercises: [{ number: 1 }, { number: 2 }] },
  { id: 'g7-c002', exercises: [{ number: 1 }, { number: 2 }] },
  { id: 'g7-c003' },
];

describe('quizClasses', () => {
  test('before the first quiz, takes every class reviewed so far', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: null,
      reviewedUpTo: 'g7-c002-e2',
      masteredClasses: [],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, ['g7-c001', 'g7-c002']);
  });

  test('is empty before the first quiz if nothing is reviewed', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: null,
      reviewedUpTo: null,
      masteredClasses: [],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, []);
  });

  test('after the first quiz, ignores what was reviewed since', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: 'g7-c001-e2',
      reviewedUpTo: 'g7-c003',
      masteredClasses: [],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, ['g7-c001']);
  });

  test('takes the classes reviewed by the last quiz, oldest first', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: 'g7-c002-e2',
      reviewedUpTo: 'g7-c003',
      masteredClasses: [],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, ['g7-c001', 'g7-c002']);
  });

  test('leaves out a class only half reviewed by the last quiz', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: 'g7-c002-e1',
      reviewedUpTo: 'g7-c003',
      masteredClasses: [],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, ['g7-c001']);
  });

  test('leaves out the classes already mastered', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: 'g7-c003',
      reviewedUpTo: 'g7-c003',
      masteredClasses: ['g7-c002'],
      wrongExercises: [],
    });
    assert.deepEqual(quiz, ['g7-c001', 'g7-c003']);
  });

  test('leaves out a class the student must fix', () => {
    const quiz = quizClasses({
      classes,
      lastQuizReviewedUpTo: 'g7-c003',
      reviewedUpTo: 'g7-c003',
      masteredClasses: [],
      wrongExercises: ['g7-c001-e2'],
    });
    assert.deepEqual(quiz, ['g7-c002', 'g7-c003']);
  });
});
