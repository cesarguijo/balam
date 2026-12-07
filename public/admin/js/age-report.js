/**
 * @file Age statistics for Balam Admin (ADR 0043): how many girls and boys
 * of each grade have each age today. Pure: same students and day, same table.
 */

/**
 * What the table needs from one student.
 * @typedef {object} AgeStudent
 * @property {string} groupId - e.g. `7-1`; the grade is the part before `-`.
 * @property {string | null} sex - `F` or `M`; anything else is incomplete.
 * @property {string | null} birthDate - `YYYY-MM-DD`, or `null` in old records.
 */

/**
 * One row of the table.
 * @typedef {object} AgeRow
 * @property {number} grade - e.g. `7`.
 * @property {number} age - Whole years, e.g. `12`.
 * @property {number} girls
 * @property {number} boys
 */

/**
 * The whole table.
 * @typedef {object} AgeReport
 * @property {AgeRow[]} rows - By grade, then by age, youngest first.
 * @property {number} girls - Total of girls in the rows.
 * @property {number} boys - Total of boys in the rows.
 * @property {number} incomplete - Students left out: no sex or no birth date.
 */

/**
 * Whole years between the birth date and the given day, like on an ID: the
 * birthday counts on its own day.
 * @param {string} birthDate - `YYYY-MM-DD`.
 * @param {string} today - `YYYY-MM-DD`.
 * @returns {number} e.g. `ageOn('2013-05-20', '2026-05-19')` is `12`.
 */
export function ageOn(birthDate, today) {
  const years = Number(today.slice(0, 4)) - Number(birthDate.slice(0, 4));
  // 'MM-DD' texts compare like dates, so no Date object is needed
  const hadBirthday = today.slice(5) >= birthDate.slice(5);
  return hadBirthday ? years : years - 1;
}

/**
 * Counts girls and boys by grade and age.
 * @param {AgeStudent[]} students - Only those still enrolled.
 * @param {string} today - `YYYY-MM-DD`.
 * @returns {AgeReport}
 */
export function ageReport(students, today) {
  /** @type {Map<string, AgeRow>} */
  const rowsByKey = new Map();
  let incomplete = 0;
  for (const student of students) {
    const { sex, birthDate } = student;
    if ((sex !== 'F' && sex !== 'M') || !birthDate) {
      incomplete += 1;
      continue;
    }
    const grade = Number(student.groupId.split('-')[0]);
    const age = ageOn(birthDate, today);
    const key = `${grade}-${age}`;
    const row = rowsByKey.get(key) ?? { grade, age, girls: 0, boys: 0 };
    if (sex === 'F') row.girls += 1;
    else row.boys += 1;
    rowsByKey.set(key, row);
  }
  const rows = [...rowsByKey.values()].sort(
    (a, b) => a.grade - b.grade || a.age - b.age,
  );
  return {
    rows,
    girls: rows.reduce((sum, row) => sum + row.girls, 0),
    boys: rows.reduce((sum, row) => sum + row.boys, 0),
    incomplete,
  };
}

/**
 * Splits the rows by grade, so the screen can draw one card for each.
 * @param {AgeRow[]} rows - Already sorted by grade.
 * @returns {{ grade: number, rows: AgeRow[] }[]}
 */
export function groupByGrade(rows) {
  const grades = [...new Set(rows.map((row) => row.grade))];
  return grades.map((grade) => ({
    grade,
    rows: rows.filter((row) => row.grade === grade),
  }));
}
