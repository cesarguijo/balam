/**
 * @file Pure logic of the admin's student list (ADR 0040): finds a child by
 * name or identity number, and merges the changes downloaded from the
 * server into the copy kept on the device. It does not know Firebase or
 * the screen.
 */

/**
 * A student as the admin's list keeps it. Dates are milliseconds, so the
 * copy on the device is plain JSON.
 * @typedef {object} Student
 * @property {string} id - Shared by `students/{id}` and `progress/{id}`.
 * @property {string} name - e.g. `Ana López`.
 * @property {string | null} idNumber - As typed, e.g. `0801-2014-12345`, or `null`.
 * @property {string | null} groupId - e.g. `7-1`, or `null` while not enrolled (ADR 0049).
 * @property {boolean} hasFamily - `true` if the student has a family account.
 * @property {number} createdAt - Enrollment date; the year tells two children with the same name apart.
 * @property {number} updatedAt - Last change; decides what to download next time.
 * @property {number | null} deletedAt - When the record was removed, or `null`. A withdrawn student keeps `null`.
 * @property {string | null} [withdrawnOn] - Last day attended, as `YYYY-MM-DD`, or `null` while the student is here (ADR 0048).
 */

/**
 * Says whether a student is enrolled and in the school now. Lists of names show the
 * withdrawn students too, with a label; reports count only these (ADR 0048).
 * @param {Student} student
 * @returns {boolean}
 */
export function isActive(student) {
  // A copy saved on the device before ADR 0048 has no withdrawnOn
  return (
    student.deletedAt === null &&
    Boolean(student.groupId) &&
    !student.withdrawnOn
  );
}

/**
 * The groups that have students, for the buttons of grades and reports.
 * Students without enrollment add no group (ADR 0049).
 * @param {Student[]} students
 * @returns {string[]} Sorted, e.g. `['7-1', '8-1']`.
 */
export function listGroups(students) {
  const groups = students
    .filter((student) => student.deletedAt === null && student.groupId)
    .map((student) => /** @type {string} */ (student.groupId));
  return [...new Set(groups)].sort();
}

/**
 * Lowercase and without accents, to compare names as people type them.
 * @param {string} text - e.g. `Pérez`.
 * @returns {string} e.g. `'perez'`.
 */
function withoutAccents(text) {
  // NFD splits each letter from its accent; then the accents are removed
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/**
 * Keeps only the digits, so `0801-2014 12345` equals `0801201412345`.
 * @param {string} text
 * @returns {string}
 */
function onlyDigits(text) {
  return text.replace(/\D/g, '');
}

/**
 * Finds the students who are still in the school whose name contains the
 * text (ignoring capitals and accents) or whose identity number contains
 * the digits typed (ignoring dashes and spaces). An empty search gives all.
 * @param {Student[]} students
 * @param {string} search - What the admin typed.
 * @returns {Student[]} The matches, sorted by name.
 */
export function findStudents(students, search) {
  const text = withoutAccents(search.trim());
  const digits = onlyDigits(text);
  return students
    .filter((student) => {
      if (student.deletedAt !== null) return false;
      if (withoutAccents(student.name).includes(text)) return true;
      // Without digits, '' would match every identity number
      return (
        digits !== '' &&
        student.idNumber !== null &&
        onlyDigits(student.idNumber).includes(digits)
      );
    })
    .sort((first, second) => first.name.localeCompare(second.name, 'es'));
}

/**
 * The words of a name without accents or capitals, sorted, so `López Ana`
 * and `ana  lopez` give the same result.
 * @param {string} name
 * @returns {string} e.g. `'ana lopez'`.
 */
function nameKey(name) {
  return withoutAccents(name).split(/\s+/).filter(Boolean).sort().join(' ');
}

/**
 * Finds the students still in the school who may be the same child: same
 * identity number (ignoring dashes and spaces) or same name (ignoring
 * accents, capitals and word order). It only warns; the admin decides,
 * because two children can share a name.
 * @param {Student[]} students - The list kept on the device.
 * @param {{ name: string, idNumber: string | null }} newChild - What the admin is about to enroll.
 * @returns {Student[]} The possible duplicates, sorted by name.
 */
export function findDuplicates(students, newChild) {
  const digits =
    newChild.idNumber === null ? '' : onlyDigits(newChild.idNumber);
  const key = nameKey(newChild.name);
  return students
    .filter((student) => {
      if (student.deletedAt !== null) return false;
      if (
        digits !== '' &&
        student.idNumber !== null &&
        onlyDigits(student.idNumber) === digits
      ) {
        return true;
      }
      return key !== '' && nameKey(student.name) === key;
    })
    .sort((first, second) => first.name.localeCompare(second.name, 'es'));
}

/**
 * Puts the downloaded changes into the saved list: a changed student
 * replaces the saved one, a new one is added. Students who left stay in the
 * list (with `deletedAt`), so `newestUpdate` never goes back in time.
 * @param {Student[]} saved - The copy on the device.
 * @param {Student[]} changed - What the server sent.
 * @returns {Student[]}
 */
export function mergeStudents(saved, changed) {
  const byId = new Map(saved.map((student) => [student.id, student]));
  for (const student of changed) byId.set(student.id, student);
  return [...byId.values()];
}

/**
 * The latest `updatedAt` of the list: the next download asks only for
 * what changed after it.
 * @param {Student[]} students
 * @returns {number} Milliseconds, or `0` for an empty list (download everything).
 */
export function newestUpdate(students) {
  return students.reduce(
    (newest, student) => Math.max(newest, student.updatedAt),
    0,
  );
}

/**
 * The facts the student screen shows in its data card.
 * @param {Student} student
 * @returns {{ idNumber: string | null, groupId: string | null, year: number, hasFamily: boolean }}
 * `year` is the enrollment year, e.g. `2026`.
 */
export function describeStudent(student) {
  return {
    idNumber: student.idNumber,
    groupId: student.groupId,
    year: new Date(student.createdAt).getFullYear(),
    hasFamily: student.hasFamily,
  };
}
