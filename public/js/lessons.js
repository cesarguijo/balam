import { countBusinessDays, isAfterDay } from './utils.js';

/**
 * A lesson in the catalog. Each lesson is one class of the Teacher's Guide.
 * @typedef {object} Lesson
 * @property {string} id - Grade and class number, for example `'g7-c001'`.
 */

/**
 * Where a student is in the catalog.
 * @typedef {object} Progress
 * @property {Lesson[]} catalog - All lessons, in teaching order.
 * @property {string | null} lastId - Id of the last finished lesson, or
 *   `null` if the student has not finished any.
 */

/**
 * Finds the lesson that comes after the last one the student finished. The
 * catalog is in teaching order, so the next lesson is the one right after it,
 * even when it belongs to the next grade.
 * @param {Progress} progress - Where the student is in the catalog.
 * @returns {string | null} Id of the next lesson, or `null` if the student
 *   finished the whole catalog.
 */
export function nextLesson({ catalog, lastId }) {
  if (lastId === null) return catalog[0].id;

  const position = catalog.findIndex((lesson) => lesson.id === lastId);
  const next = catalog[position + 1];

  if (next === undefined) return null;
  return next.id;
}

/**
 * The school calendar needed to know how far the class should be.
 * @typedef {object} ExpectedLesson
 * @property {Date} startDate - Monday of the first week of classes.
 * @property {Date[]} offWeeks - Mondays of the weeks without classes.
 * @property {Date} today - The date to check.
 * @property {number} totalLessons - Lessons in the grade; the result never
 *   goes above it.
 */

/**
 * Counts how many lessons the class should have finished by today, at 4
 * lessons per week. A week counts only from the next Monday, so the current
 * week is left out. Weeks without classes that already ended are subtracted.
 * @param {ExpectedLesson} calendar - Start date, off weeks, today and total.
 * @returns {number} Lessons that should be finished; `0` before the first
 *   week ends and at most `totalLessons`.
 */
export function expectedLesson({ startDate, offWeeks, today, totalLessons }) {
  const businessDays = countBusinessDays(startDate, today);
  if (businessDays === 0) return 0;

  // A week counts as finished from the next Monday, so today's week is left out.
  const finishedWeeks = Math.floor((businessDays - 1) / 5);

  const finishedOffWeeks = offWeeks.filter((monday) => {
    const sunday = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + 6,
    );
    return isAfterDay(today, sunday);
  }).length;

  const lessons = 4 * (finishedWeeks - finishedOffWeeks);
  return Math.min(lessons, totalLessons);
}
