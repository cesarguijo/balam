/**
 * @file Pure logic of the reports of a partial (ADR 0047): the cumulative
 * average and the honor roll. It does not know Firebase or the screen.
 */

import { SUBJECTS } from './grades.js';

/** Lowest cumulative average that is on the honor roll. */
export const HONOR_ROLL_MIN = 91;

/** @typedef {import('./grades.js').StudentGrades} StudentGrades */

/**
 * A student on the honor roll.
 * @typedef {object} Honored
 * @property {string} id
 * @property {string} name - e.g. `Ana López`.
 * @property {number} average - Cumulative average, e.g. `93`.
 */

/**
 * Average of every grade from partial 1 up to the chosen partial. All the
 * grades are added and divided once: partial 1 divides by 9, partial 2 by 18.
 * @param {StudentGrades | undefined} grades
 * @param {number} partial - 1 to 4.
 * @returns {number | null} The average (half goes up), or `null` if any grade is missing.
 */
export function cumulativeAverage(grades, partial) {
  if (grades === undefined) return null;
  let sum = 0;
  let count = 0;
  for (const subject of SUBJECTS) {
    for (let number = 1; number <= partial; number += 1) {
      const grade = grades[subject]?.[`p${number}`];
      if (grade === undefined) return null;
      sum += grade;
      count += 1;
    }
  }
  return Math.round(sum / count);
}

/**
 * The students whose cumulative average is `HONOR_ROLL_MIN` or more.
 * @param {{ id: string, name: string }[]} students - The group.
 * @param {Record<string, StudentGrades>} gradesByStudent - By student id.
 * @param {number} partial - 1 to 4.
 * @returns {{ honored: Honored[], missing: number }}
 *   honored: best average first, then by name.
 *   missing: students left out because a grade is missing.
 */
export function honorRoll(students, gradesByStudent, partial) {
  /** @type {Honored[]} */
  const honored = [];
  let missing = 0;
  for (const student of students) {
    const average = cumulativeAverage(gradesByStudent[student.id], partial);
    if (average === null) missing += 1;
    else if (average >= HONOR_ROLL_MIN) {
      honored.push({ id: student.id, name: student.name, average });
    }
  }
  honored.sort(
    (a, b) => b.average - a.average || a.name.localeCompare(b.name, 'es'),
  );
  return { honored, missing };
}
