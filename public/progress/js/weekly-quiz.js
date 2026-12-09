/**
 * @file Weekly quiz (ADR 0020, ADR 0033): which classes go into a student's
 * quiz. The quiz takes the classes reviewed at least a week ago. With one
 * quiz a week, those are the classes reviewed by the day of the last quiz,
 * so the app keeps that marker (`lastQuizReviewedUpTo`) instead of a date
 * per class. Before the first quiz there is no marker: the first quiz takes
 * every class reviewed so far.
 */

import { classOfPoint, classPoints, reviewedCount } from './review-state.js';

/** @typedef {import('./review-state.js').ReviewClass} ReviewClass */

/**
 * Gives the classes for a student's next weekly quiz, oldest first: fully
 * reviewed by the last quiz (by today, before the first quiz), not mastered
 * with nothing to fix and done.
 * @param {object} input - The classes and the student's progress.
 * @param {ReviewClass[]} input.classes - The classes, in book order.
 * @param {string | null} input.lastQuizReviewedUpTo - The `reviewedUpTo` on the day of the last quiz; `null` before the first quiz.
 * @param {string | null} input.reviewedUpTo - The student's `reviewedUpTo` today, used before the first quiz.
 * @param {string[]} input.masteredClasses - Classes already mastered, e.g. ["g7-c001"].
 * @param {string[]} input.wrongExercises - Points the student must fix, e.g. ["g7-c003-e1-b"].
 * @param {string[]} [input.notDone] - Classes not done (ADR 0078), e.g. ["g7-c002"].
 * @returns {string[]} The class ids, e.g. ["g7-c002", "g7-c004"].
 */
export function quizClasses({
  classes,
  lastQuizReviewedUpTo,
  reviewedUpTo,
  masteredClasses,
  wrongExercises,
  notDone = [],
}) {
  const pointsByClass = classes.map(classPoints);
  const marker = lastQuizReviewedUpTo ?? reviewedUpTo;
  const reviewed = reviewedCount(pointsByClass.flat(), marker);
  const toFix = wrongExercises.map(classOfPoint);

  const quiz = [];
  let pointsSoFar = 0;
  classes.forEach((lessonClass, index) => {
    pointsSoFar += pointsByClass[index].length;
    const fullyReviewed = pointsSoFar <= reviewed;
    if (
      fullyReviewed &&
      !masteredClasses.includes(lessonClass.id) &&
      !toFix.includes(lessonClass.id) &&
      !notDone.includes(lessonClass.id)
    ) {
      quiz.push(lessonClass.id);
    }
  });
  return quiz;
}
