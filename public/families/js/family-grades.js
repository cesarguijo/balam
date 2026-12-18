/**
 * @file The grades a family sees: the finished partials and the open one "so
 * far" (ADR 0055), so each review moves the number. The open partial is
 * divided by all its classes, so it only goes up until the next one starts.
 */

import { SCHOOL_YEAR, toDay } from '../../js/school-calendar.js';

import { currentPartial } from '../../progress/js/current-partial.js';
import { studentGrade } from '../../progress/js/student-grade.js';
import { yearEndOfGrade } from '../../progress/js/year-end.js';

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
 * @param {object} loaded - What the phone loaded, e.g. a `ChildPath`.
 * @param {import('../../js/lessons/grade-7/index.js').LessonClass[]} loaded.classes - The loaded classes.
 * @param {number} loaded.grade - Grade of the child's group, e.g. `7`.
 * @returns {{ partial: number, open: boolean, total: number, homework: number, mastery: number }[]}
 *   A late student has no grade for the partials before entering (ADR 0048).
 */
export function gradesSoFar(progress, day, { classes, grade }) {
  const finished = finishedPartials(day);
  return partialsSoFar(day).flatMap((partial) => {
    const parts = studentGrade(progress, {
      yearEndPosition: yearEndOfGrade(grade),
      partial,
      classes,
    });
    const open = !finished.includes(partial);
    return parts ? [{ partial, open, ...parts }] : [];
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
