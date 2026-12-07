/**
 * @file Pure logic to close the school year (ADR 0049): decides which
 * students and families change. It does not know Firebase.
 */

/**
 * The part of a `students` document that matters here.
 * @typedef {object} StudentRecord
 * @property {string} id
 * @property {string | null} groupId - `null` if the year was already closed for this student.
 * @property {string | null} enrolledOn - `YYYY-MM-DD`, or `null` in old records.
 */

/**
 * @typedef {object} FamilyRecord
 * @property {string} id
 * @property {{ id: string, groupId: string }[]} children
 * @property {string[]} groupIds
 */

/**
 * Says whether the year can be closed: its last day has passed. It also stops
 * the script if the calendar already has the new year's dates.
 * @param {string} today - `YYYY-MM-DD`.
 * @param {string} lastDay - Last day of the school year, as `YYYY-MM-DD`.
 * @returns {boolean}
 */
export function canClose(today, lastDay) {
  return today > lastDay;
}

/**
 * Says whether a student is already enrolled for the new year.
 * @param {StudentRecord} student
 * @param {string} lastDay
 * @returns {boolean}
 */
function isNewYear(student, lastDay) {
  return student.enrolledOn !== null && student.enrolledOn > lastDay;
}

/**
 * Finds the students who lose their group. Those already enrolled for the new
 * year, or already closed, are skipped.
 * @template {StudentRecord} T
 * @param {T[]} students
 * @param {string} lastDay
 * @returns {T[]}
 */
export function studentsToClose(students, lastDay) {
  return students.filter(
    (student) => student.groupId !== null && !isNewYear(student, lastDay),
  );
}

/**
 * Finds the families whose groups change. A family keeps only the groups of
 * its children already enrolled for the new year.
 * @param {FamilyRecord[]} families
 * @param {StudentRecord[]} students - Every student, not only those to close.
 * @param {string} lastDay
 * @returns {{ id: string, groupIds: string[] }[]}
 */
export function familiesToUpdate(families, students, lastDay) {
  const newYearIds = new Set(
    students
      .filter((student) => isNewYear(student, lastDay))
      .map(({ id }) => id),
  );
  return families.flatMap(({ id, children, groupIds }) => {
    const enrolledGroups = children
      .filter((child) => newYearIds.has(child.id))
      .map((child) => child.groupId);
    const kept = groupIds.filter((groupId) => enrolledGroups.includes(groupId));
    return kept.length === groupIds.length ? [] : [{ id, groupIds: kept }];
  });
}
