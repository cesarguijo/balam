import { partialGrade } from '../../progress/js/partial-grade.js';
import { yearPath } from '../../progress/js/year-path.js';

/**
 * Report-card grade of one student for one partial (ADR 0032). A student
 * without weekly quizzes yet has no mastered classes, so the grade is 0.
 * @param {{ masteredClasses?: string[], yearStartMastered?: number }} student
 * @param {{ yearEndPosition: number, partial: number }} options
 *   yearEndPosition: position of the last class of the current year, e.g.
 *   115 in 7.º.
 *   partial: 1 to 4.
 * @returns {number} Whole number from 0 to 100.
 */
export function studentGrade(student, { yearEndPosition, partial }) {
  const path = yearPath({
    masteredAtStart: student.yearStartMastered ?? 0,
    masteredNow: (student.masteredClasses ?? []).length,
    yearEndPosition,
  });
  return partialGrade({ ...path, partial });
}
