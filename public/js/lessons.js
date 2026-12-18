import { toDay } from './school-calendar.js';
import { countBusinessDays, isAfterDay } from './utils.js';
import { pathPositionOf } from '../progress/js/year-end.js';

/**
 * A lesson in the catalog. Each lesson is one class of the Teacher's Guide.
 * @typedef {object} Lesson
 * @property {string} id - Grade and class number, for example `'g7-c001'`.
 * @property {number} grade - Grade the lesson belongs to, for example `7`.
 * @property {number} unit - Unit of the Teacher's Guide, starting at 1.
 * @property {number} lesson - Lesson inside the unit, starting at 1; `0` for
 *   the exercise classes at the end of the unit (ADR 0128).
 * @property {number} number - Class number inside the lesson, starting at 1.
 * @property {string} [shortName] - Short name shown on the path, in Spanish,
 *   for example `'Suma con igual signo'`. Not every grade has it yet.
 * @property {string} objective - What the student learns, in Spanish, as
 *   written in the guide.
 * @property {number} bookPage - Page of the student's book.
 * @property {Exercise[]} [exercises] - Exercises of the class, in book
 *   order. Not every lesson has them yet.
 */

/**
 * An exercise from the student's book.
 * @typedef {object} Exercise
 * @property {number} number - Exercise number inside the class, starting at 1.
 * @property {number} page - Page of the student's book.
 * @property {string} prompt - Instruction, in Spanish, as written in the book.
 * @property {string[]} items - Parts of the exercise, in book order.
 * @property {string[]} [answers] - Answer key for the teacher, one per item,
 *   from the Guía del Docente (ADR 0028), e.g. `['+5 °C', '-15 °C']`.
 * @property {string} [answer] - Answer key of an exercise with no items.
 * @property {{ given: string, steps: string[] }[]} [solutions] - Step by step
 *   for the teacher's review, one per item; `steps` may have `<b>` tags.
 * @property {{ text: string, illustration?: string }} [workedExample] -
 *   Solved example for the parent; `text` may have `<b>` tags.
 * @property {string} [keyIdea] - The idea to remember, in one or two lines.
 * @property {import('../progress/js/practice.js').Template} [practiceTemplate] -
 *   Template the practice questions are made from (ADR 0022).
 * @property {import('../progress/js/practice.js').PracticeExercise} [warmUp] -
 *   Short review asked before it (ADR 0052), from `lessons/warm-ups.js`.
 */

/**
 * Where a student is in the catalog.
 * @typedef {object} Progress
 * @property {Lesson[]} catalog - All lessons, in teaching order.
 * @property {string | null} lastId - Id of the last finished lesson, or
 *   `null` if the student has not finished any.
 */

/**
 * Where a student is in the catalog, plus the grade to count.
 * @typedef {object} GradeProgress
 * @property {Lesson[]} catalog - All lessons, in teaching order.
 * @property {string | null} lastId - Id of the last finished lesson, or
 *   `null` if the student has not finished any.
 * @property {number} grade - Grade to count, for example `7`.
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
 * Finds the position of the last lesson of a grade in the whole catalog. It
 * counts the lessons of that grade and of the grades before it: with 115
 * lessons in 7.º and 118 in 8.º, 8.º ends at 233.
 * @param {{ catalog: Lesson[], grade: number }} input
 *   grade: the current grade, for example `8`.
 * @returns {number} Position of the grade's last lesson, or `0` if no lesson
 *   is from that grade or an earlier one.
 */
export function yearEndPosition({ catalog, grade }) {
  return catalog.filter((lesson) => lesson.grade <= grade).length;
}

/**
 * The school calendar needed to know how far the class should be.
 * @typedef {object} ExpectedLesson
 * @property {Date} startDate - Monday of the first week of classes.
 * @property {Date[]} offWeeks - Mondays of the weeks without classes.
 * @property {Date} today - The date to check.
 * @property {number} totalLessons - Lessons in the grade; the result never
 *   goes above it.
 * @property {string | null} [enrolledOn] - `YYYY-MM-DD` when a student entered;
 *   only the weeks since then count (ADR 0048).
 */

/**
 * Lessons the class should have finished by a day, with no top limit.
 * @param {Date} startDate - Monday of the first week of classes.
 * @param {Date[]} offWeeks - Mondays of the weeks without classes.
 * @param {Date} day - The date to check.
 * @returns {number}
 */
function lessonsDueBy(startDate, offWeeks, day) {
  const businessDays = countBusinessDays(startDate, day);
  if (businessDays === 0) return 0;

  // A week counts as finished from the next Monday, so that day's week is left out.
  const finishedWeeks = Math.floor((businessDays - 1) / 5);

  const finishedOffWeeks = offWeeks.filter((monday) => {
    const sunday = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + 6,
    );
    return isAfterDay(day, sunday);
  }).length;

  return 4 * (finishedWeeks - finishedOffWeeks);
}

/**
 * Counts how many lessons the class should have finished by today, at 4
 * lessons per week. A week counts only from the next Monday, so the current
 * week is left out. Weeks without classes that already ended are subtracted.
 * @param {ExpectedLesson} calendar - Start date, off weeks, today and total.
 * @returns {number} Lessons that should be finished; `0` before the first
 *   week ends and at most `totalLessons`.
 */
export function expectedLesson({
  startDate,
  offWeeks,
  today,
  totalLessons,
  enrolledOn = null,
}) {
  const dueBy = (day) => lessonsDueBy(startDate, offWeeks, day);
  // Due today, minus what was already due when the student entered
  const before = enrolledOn ? dueBy(toDay(enrolledOn)) : 0;
  const lessons = Math.max(dueBy(today) - before, 0);
  return Math.min(lessons, totalLessons);
}

/**
 * Counts how many lessons of one grade the student has finished. If the last
 * lesson is from an earlier grade it gives `0`; if it is from a later grade,
 * the whole grade is finished.
 * @param {GradeProgress} progress - Where the student is and the grade.
 * @returns {number} Finished lessons in the grade, from `0` to the grade's
 *   total.
 */
export function lessonNumber({ catalog, lastId, grade }) {
  if (lastId === null) return 0;

  const lastLesson = catalog.find((lesson) => lesson.id === lastId);
  if (lastLesson === undefined) return 0;

  const gradeLessons = catalog.filter((lesson) => lesson.grade === grade);

  if (lastLesson.grade < grade) return 0;
  if (lastLesson.grade > grade) return gradeLessons.length;

  const position = gradeLessons.findIndex((lesson) => lesson.id === lastId);
  return position + 1;
}

/**
 * Gives an exercise's number as the book prints it: lesson, a dot, and the
 * exercise number inside the lesson.
 * @param {number} lesson - The lesson number, from the catalog (`UNITS_7`), e.g. `1`.
 * @param {number} exercise - The exercise number inside the lesson, e.g. `2`.
 * @returns {string} The book number, e.g. `'1.2'`.
 * @example
 * bookNumber(1, 2); // '1.2'
 */
export function bookNumber(lesson, exercise) {
  // The exercises at the end of a unit have no lesson: the book prints 1, 2…
  if (lesson === 0) return String(exercise);
  return `${lesson}.${exercise}`;
}

/**
 * Finds the lesson a class belongs to, for the book number of its exercises.
 * @param {{ lesson: number, classes: { id: string }[] }[]} lessons - Each
 *   lesson with its number inside the unit and its classes.
 * @param {string} classId - E.g. `'g7-c009'`.
 * @returns {number} The lesson number inside its unit; `0` if no lesson has
 *   the class.
 */
export function lessonOfClass(lessons, classId) {
  const found = lessons.find(({ classes }) =>
    classes.some(({ id }) => id === classId),
  );
  return found?.lesson ?? 0;
}

/**
 * Gives a class's number as families and teachers see it: its position in the
 * whole path, so 8th grade starts at 116 (7th grade has 115 classes).
 * @param {string} id - The class id, e.g. `'g7-c009'` or `'g8-c001'`.
 * @returns {number} e.g. `9` for `'g7-c009'` and `116` for `'g8-c001'`.
 */
export function classNumber(id) {
  return pathPositionOf(id);
}
