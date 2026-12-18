import { SCHOOL_YEAR } from '../../js/school-year.js';
import { entryPoint } from './entry-point.js';
import { partialGrade } from './partial-grade.js';
import { cleanReviewedClasses } from './review-state.js';
import { yearPath } from './year-path.js';

/** @typedef {import('./partial-grade.js').GradeParts} GradeParts */
/** @typedef {import('./review-state.js').ReviewClass} ReviewClass */

/**
 * Report-card grade of one student for one partial (ADR 0032, ADR 0045).
 * A student with nothing reviewed or mastered gets 0.
 * @param {{ masteredClasses?: string[], yearStartMastered?: number, yearStartReviewed?: number, reviewedUpTo?: string | null, wrongExercises?: string[], notDone?: string[], enrolledOn?: string | null }} student
 * @param {{ yearEndPosition: number, partial: number, classes: ReviewClass[], schoolYear?: import('../../js/school-calendar.js').SchoolYear }} options
 *   yearEndPosition: position of the last class of the current year, e.g.
 *   115 in 7.º (see `yearEndOfGrade`).
 *   partial: 1 to 4.
 *   classes: the loaded classes, to know where each class ends.
 * @returns {GradeParts | null} `null` if the partial ended before the student
 *   entered (ADR 0048).
 */
export function studentGrade(
  student,
  { yearEndPosition, partial, classes, schoolYear = SCHOOL_YEAR },
) {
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
    notDone: student.notDone ?? [],
  });
  return partialGrade({
    // Documents saved before the field existed use the mastered count
    homework: cleanReviewed - (student.yearStartReviewed ?? masteredAtStart),
    mastery: path.finished,
    pathLength: path.pathLength,
    partial,
    entryPoint: entryPoint(student.enrolledOn, schoolYear),
  });
}
