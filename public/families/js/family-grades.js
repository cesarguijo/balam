/**
 * @file The grades a family sees: the finished partials and the open one "so
 * far" (ADR 0055), so each review moves the number. The open partial is
 * divided by all its classes, so it only goes up until the next one starts.
 */

import { SCHOOL_YEAR, toDay } from '../../js/school-calendar.js';
import { CLASSES as LESSON_1 } from '../../js/lessons/grade-7/unit-1-lesson-1.js';
import { CLASSES as LESSON_2 } from '../../js/lessons/grade-7/unit-1-lesson-2.js';
import { CLASSES as LESSON_3 } from '../../js/lessons/grade-7/unit-1-lesson-3.js';

const CLASSES = [...LESSON_1, ...LESSON_2, ...LESSON_3];
import { currentPartial } from '../../progress/js/current-partial.js';
import {
  GRADE_7_YEAR_END,
  studentGrade,
} from '../../progress/js/student-grade.js';

/** The lowest grade that passes. */
export const PASSING_GRADE = 70;

/** All the points of the year: 100 in each of the four partials. */
export const YEAR_POINTS = 400;

/** Points to pass the year: the lowest grade in the four partials. */
export const PASSING_POINTS = 4 * PASSING_GRADE;

/**
 * Gives the grade of each finished partial and of the open one.
 * @param {import('../../progress/js/task-state.js').TaskProgress} progress
 * @param {Date} day - E.g. today.
 * @returns {{ partial: number, open: boolean, total: number, homework: number, mastery: number }[]}
 *   A late student has no grade for the partials before entering (ADR 0048).
 */
export function gradesSoFar(progress, day) {
  const finished = finishedPartials(day);
  return partialsSoFar(day).flatMap((partial) => {
    const grade = studentGrade(progress, {
      yearEndPosition: GRADE_7_YEAR_END,
      partial,
      classes: CLASSES,
    });
    const open = !finished.includes(partial);
    return grade ? [{ partial, open, ...grade }] : [];
  });
}

/**
 * Gives the finished partials and the open one.
 * @param {Date} day - E.g. today.
 * @returns {number[]} e.g. [1, 2] during the second partial.
 */
export function partialsSoFar(day) {
  const open = currentPartial(day, SCHOOL_YEAR.offWeeks);
  return [...new Set([...finishedPartials(day), open])];
}

/**
 * Gives the partials already finished.
 * @param {Date} day - E.g. today.
 * @returns {number[]} e.g. [1, 2].
 */
function finishedPartials(day) {
  const open = currentPartial(day, SCHOOL_YEAR.offWeeks);
  // The 4th partial has no exam week: it ends with the school year
  const yearOver = day > toDay(SCHOOL_YEAR.lastDay);
  return [1, 2, 3, 4].filter(
    (partial) => partial < open || (partial === 4 && yearOver),
  );
}

/**
 * Adds up the grades: what counts toward the points to pass the year.
 * @param {{ total: number }[]} grades - From `gradesSoFar`.
 * @returns {number} e.g. 180.
 */
export function accumulatedPoints(grades) {
  return grades.reduce((sum, grade) => sum + grade.total, 0);
}
