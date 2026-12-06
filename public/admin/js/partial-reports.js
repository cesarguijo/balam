/**
 * @file Pure logic of the reports of a partial (ADR 0047): the cumulative
 * average, the honor roll and the failing list. It does not know Firebase or the screen.
 */

import { SUBJECTS } from './grades.js';

/** Lowest cumulative average that is on the honor roll. */
export const HONOR_ROLL_MIN = 91;

/** Lowest subject average that passes. Below it, the subject is failing. */
export const PASSING_MIN = 70;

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

/**
 * Average of one subject from partial 1 up to the chosen partial.
 * @param {StudentGrades} grades
 * @param {string} subject - e.g. `'math'`.
 * @param {number} partial - 1 to 4.
 * @returns {number | null} The average (half goes up), or `null` if a partial is missing.
 */
export function subjectCumulativeAverage(grades, subject, partial) {
  let sum = 0;
  for (let number = 1; number <= partial; number += 1) {
    const grade = grades[subject]?.[`p${number}`];
    if (grade === undefined) return null;
    sum += grade;
  }
  return Math.round(sum / partial);
}

/**
 * A student failing at least one subject.
 * @typedef {object} Failing
 * @property {string} id
 * @property {string} name
 * @property {string[]} subjects - Failing subjects, e.g. `['math', 'science']`.
 */

/**
 * The students whose average in some subject is below `PASSING_MIN`.
 * @param {{ id: string, name: string }[]} students - The group.
 * @param {Record<string, StudentGrades>} gradesByStudent - By student id.
 * @param {number} partial - 1 to 4.
 * @returns {{ failing: Failing[], missing: number }}
 *   failing: most failing subjects first, then by name.
 *   missing: students left out because a grade is missing.
 */
export function failingList(students, gradesByStudent, partial) {
  /** @type {Failing[]} */
  const failing = [];
  let missing = 0;
  for (const student of students) {
    const grades = gradesByStudent[student.id];
    const averages = SUBJECTS.map((subject) =>
      grades === undefined
        ? null
        : subjectCumulativeAverage(grades, subject, partial),
    );
    if (averages.includes(null)) {
      missing += 1;
      continue;
    }
    const subjects = SUBJECTS.filter(
      (_, i) => (averages[i] ?? PASSING_MIN) < PASSING_MIN,
    );
    if (subjects.length > 0) {
      failing.push({ id: student.id, name: student.name, subjects });
    }
  }
  failing.sort(
    (a, b) =>
      b.subjects.length - a.subjects.length ||
      a.name.localeCompare(b.name, 'es'),
  );
  return { failing, missing };
}
