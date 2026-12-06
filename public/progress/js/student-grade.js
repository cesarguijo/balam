import { partialGrade } from './partial-grade.js';
import { cleanReviewedClasses } from './review-state.js';
import { yearPath } from './year-path.js';

/** @typedef {import('./partial-grade.js').GradeParts} GradeParts */
/** @typedef {import('./review-state.js').ReviewClass} ReviewClass */

/** Position of the last class of 7.º, the only grade in the catalog for now. */
export const GRADE_7_YEAR_END = 115;

/**
 * Report-card grade of one student for one partial (ADR 0032, ADR 0045).
 * A student with nothing reviewed or mastered gets 0.
 * @param {{ masteredClasses?: string[], yearStartMastered?: number, reviewedUpTo?: string | null, wrongExercises?: string[] }} student
 * @param {{ yearEndPosition: number, partial: number, classes: ReviewClass[] }} options
 *   yearEndPosition: position of the last class of the current year, e.g.
 *   115 in 7.º.
 *   partial: 1 to 4.
 *   classes: the loaded classes, to know where each class ends.
 * @returns {GradeParts}
 */
export function studentGrade(student, { yearEndPosition, partial, classes }) {
  const masteredAtStart = student.yearStartMastered ?? 0;
  const path = yearPath({
    masteredAtStart,
    masteredNow: (student.masteredClasses ?? []).length,
    yearEndPosition,
  });
  const cleanReviewed = cleanReviewedClasses({
    classes,
    reviewedUpTo: student.reviewedUpTo ?? null,
    wrongExercises: student.wrongExercises ?? [],
  });
  return partialGrade({
    homework: cleanReviewed - masteredAtStart,
    mastery: path.finished,
    pathLength: path.pathLength,
    partial,
  });
}
