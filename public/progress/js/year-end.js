/** @file Where each school year ends in the one path (ADR 0018, ADR 0173). */

/** Classes of each grade, as the Guía del Docente counts them. */
export const CLASSES_PER_GRADE = { 7: 115, 8: 118, 9: 125 };

/**
 * Gives the position of the last class of a grade's year: its classes plus the
 * ones of the grades before it, e.g. 8th grade ends at 115 + 118 = 233.
 * @param {number} grade - 7, 8 or 9.
 * @returns {number}
 */
export function yearEndOfGrade(grade) {
  return Object.entries(CLASSES_PER_GRADE)
    .filter(([each]) => Number(each) <= grade)
    .reduce((total, [, classes]) => total + classes, 0);
}
