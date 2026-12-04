/**
 * @file Grading the weekly quiz (ADR 0020, ADR 0033, ADR 0034): which
 * classes a student's quiz has, how many are left to grade, what to save,
 * and the outbox of results waiting to be sent. These functions are pure:
 * `teacher-progress.js` keeps the outbox in `localStorage`.
 */

import { quizClasses } from '../../progress/js/weekly-quiz.js';

/**
 * @typedef {import('./to-student.js').Student} Student
 * @typedef {import('../../progress/js/review-state.js').ReviewClass} ReviewClass
 */

/**
 * How the teacher graded one class: answered right, or to review again.
 * @typedef {'right' | 'review'} Grade
 */

/**
 * The grades given so far, by class id, e.g. `{ "g7-c008": "right" }`.
 * @typedef {Record<string, Grade>} Grades
 */

/**
 * What is saved per student after the quiz (see `saveQuizResult`).
 * @typedef {object} QuizResult
 * @property {string[]} masteredClasses - Classes answered right, e.g. `["g7-c008"]`; may be empty.
 * @property {string | null} reviewedUpTo - The student's `reviewedUpTo` on the day of the quiz.
 */

/**
 * Results waiting to be sent, by child id.
 * @typedef {Record<string, QuizResult>} QuizOutbox
 */

/**
 * Gives the classes of a student's quiz this week, oldest first. A copy
 * saved before the quiz existed has no quiz fields: it counts as no quiz
 * yet, so the first quiz takes every class reviewed so far.
 * @param {Student} student - From the group copy.
 * @param {ReviewClass[]} classes - The classes of the student's grade, in book order.
 * @returns {string[]} The class ids, e.g. `["g7-c008", "g7-c010"]`.
 */
export function studentQuiz(student, classes) {
  return quizClasses({
    classes,
    lastQuizReviewedUpTo: student.lastQuizReviewedUpTo ?? null,
    reviewedUpTo: student.progress.reviewedUpTo,
    masteredClasses: student.progress.masteredClasses ?? [],
    wrongExercises: student.progress.wrongExercises,
  });
}

/**
 * Counts the quiz classes not graded yet, for "Faltan 2 clases por
 * calificar". "Guardar" works only when it is 0.
 * @param {string[]} classIds - The student's quiz classes.
 * @param {Grades} grades - The grades given so far.
 * @returns {number}
 */
export function ungradedCount(classIds, grades) {
  return classIds.filter((id) => !grades[id]).length;
}

/**
 * Builds what to save once every class is graded.
 * @param {string[]} classIds - The student's quiz classes.
 * @param {Grades} grades - One grade per class.
 * @param {string | null} reviewedUpTo - The student's `reviewedUpTo` today.
 * @returns {QuizResult}
 */
export function quizResult(classIds, grades, reviewedUpTo) {
  return {
    masteredClasses: classIds.filter((id) => grades[id] === 'right'),
    reviewedUpTo,
  };
}

/**
 * Puts a student's result in the outbox. If an older one still waits, the
 * mastered classes of both are kept: a mastered class is never lost.
 * @param {QuizOutbox} outbox - The outbox now.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {QuizResult} result - The result to send.
 * @returns {QuizOutbox} A new outbox.
 */
export function addQuizToOutbox(outbox, childId, result) {
  const waiting = outbox[childId]?.masteredClasses ?? [];
  return {
    ...outbox,
    [childId]: {
      masteredClasses: union(waiting, result.masteredClasses),
      reviewedUpTo: result.reviewedUpTo,
    },
  };
}

/**
 * Takes a result out of the outbox once the server saved it. If a newer one
 * of that student arrived while it was being sent, the newer one stays.
 * @param {QuizOutbox} outbox - The outbox now.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {QuizResult} sent - The result the server saved.
 * @returns {QuizOutbox} A new outbox.
 */
export function removeSentQuiz(outbox, childId, sent) {
  const waiting = outbox[childId];
  const isSame =
    waiting !== undefined &&
    waiting.reviewedUpTo === sent.reviewedUpTo &&
    waiting.masteredClasses.length === sent.masteredClasses.length;
  if (!isSame) return outbox;
  const rest = { ...outbox };
  delete rest[childId];
  return rest;
}

/**
 * Gives the students with the results still in the outbox put over the
 * copy, so the quiz shows what the teacher saved, sent or not.
 * @param {Student[]} students - From the server or the copy on the phone.
 * @param {QuizOutbox} outbox - The results waiting to be sent.
 * @returns {Student[]} New students; the ones without a waiting result are the same objects.
 */
export function applyQuizOutbox(students, outbox) {
  return students.map((student) => {
    const result = outbox[student.id];
    if (!result) return student;
    return {
      ...student,
      progress: {
        ...student.progress,
        masteredClasses: union(
          student.progress.masteredClasses ?? [],
          result.masteredClasses,
        ),
      },
      lastQuizReviewedUpTo: result.reviewedUpTo,
    };
  });
}

/**
 * Joins two lists of ids without repeating any, keeping their order.
 * @param {string[]} first
 * @param {string[]} second
 * @returns {string[]}
 */
function union(first, second) {
  return [...new Set([...first, ...second])];
}
