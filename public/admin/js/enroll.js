/**
 * @file Enrollment logic (ADR 0038): checks the "new family" form and builds
 * the three documents to write (`families`, `students`, `progress`). It is
 * pure (it does not import Firebase or use the browser) so it can be tested
 * in Node; the adapter only adds the ids and the server time.
 */

/**
 * The form as `FormData` gives it: every value is text, and a field nobody
 * touched may be missing.
 * @typedef {Partial<Record<EnrollmentField, string>>} EnrollmentForm
 */

/**
 * @typedef {'guardianFirstName' | 'guardianLastName' | 'guardianPhone'
 *   | 'childName' | 'grade' | 'section' | 'sex' | 'birthDate'} EnrollmentField
 */

/**
 * What can be wrong with a field. The screen turns it into a message with
 * `t('admin.enroll.error.<type>')`.
 * @typedef {'empty' | 'phone' | 'grade' | 'section' | 'sex'
 *   | 'birth-date'} EnrollmentError
 */

/**
 * The form already checked: no extra spaces, and grade and section as numbers.
 * @typedef {object} Enrollment
 * @property {string} guardianFirstName - e.g. `María`.
 * @property {string} guardianLastName - e.g. `López`.
 * @property {string} guardianPhone - As typed, e.g. `7123 4567`.
 * @property {string} childName - e.g. `Ana López`.
 * @property {number} grade - From 1 to 12.
 * @property {number} section - 1 or more.
 * @property {'F' | 'M'} sex - Only for statistics.
 * @property {string} birthDate - `YYYY-MM-DD`, only for the monthly report.
 */

/**
 * @typedef {{ valid: true, enrollment: Enrollment }
 *   | { valid: false, errors: Partial<Record<EnrollmentField, EnrollmentError>> }} EnrollmentCheck
 */

/**
 * Why creating the account failed. The screen shows a different message for each.
 * - `offline`: there is no internet.
 * - `username-taken`: a family with that username already exists.
 * - `not-allowed`: the server refused it (the account is not an admin).
 * - `unknown`: any other error.
 * @typedef {'offline' | 'username-taken' | 'not-allowed' | 'unknown'} EnrollErrorType
 */

/**
 * Enrollment error, with its type so the screen knows what to show. The
 * adapter throws it instead of Firebase's own errors.
 */
export class EnrollError extends Error {
  /**
   * @param {EnrollErrorType} type - What went wrong.
   * @param {ErrorOptions} [options] - Extra details, such as the `cause` of the error.
   */
  constructor(type, options) {
    super(`Enrollment failed: ${type}`, options);
    this.name = 'EnrollError';
    this.type = type;
  }
}

/** All the fields; every one is required. */
const FIELDS = /** @type {const} */ ([
  'guardianFirstName',
  'guardianLastName',
  'guardianPhone',
  'childName',
  'grade',
  'section',
  'sex',
  'birthDate',
]);

/**
 * Builds the group id from grade and section, so the two never disagree
 * (ADR 0010).
 * @param {number} grade - e.g. `7`.
 * @param {number} section - e.g. `1`.
 * @returns {string} e.g. `'7-1'`.
 */
export function toGroupId(grade, section) {
  return `${grade}-${section}`;
}

/**
 * Leaves only the letters `a-z` of a name: lowercase, without spaces,
 * accents or signs (the same letters the login accepts).
 * @param {string} name - e.g. `De la Peña`.
 * @returns {string} e.g. `'delapena'`.
 */
function onlyLetters(name) {
  return (
    name
      // NFD splits each letter from its accent; then the accents are removed
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^a-z]/g, '')
  );
}

/**
 * Builds the family's username: first name + last name + year.
 * @param {string} firstName - The guardian's first name, e.g. `María`.
 * @param {string} lastName - The guardian's last name, e.g. `López`.
 * @param {number} year - The enrollment year, e.g. `2026`.
 * @returns {string} e.g. `'marialopez2026'`.
 */
export function toUsername(firstName, lastName, year) {
  return `${onlyLetters(firstName)}${onlyLetters(lastName)}${year}`;
}

/**
 * Builds the family's password: last name + year, easy to remember. With
 * the 4 digits of the year it always has the 6 characters Firebase asks for
 * as long as the last name has 2 letters or more.
 * @param {string} lastName - The guardian's last name, e.g. `López`.
 * @param {number} year - The enrollment year, e.g. `2026`.
 * @returns {string} e.g. `'lopez2026'`.
 */
export function toPassword(lastName, year) {
  return `${onlyLetters(lastName)}${year}`;
}

/**
 * Checks one field that is not empty. Returns `null` if it is right.
 * @param {EnrollmentField} field
 * @param {string} value - Already trimmed.
 * @returns {EnrollmentError | null}
 */
function fieldError(field, value) {
  if (field === 'guardianPhone') {
    // Spaces and dashes are allowed; at least 8 digits
    const digits = value.replace(/[\s-]/g, '');
    if (!/^\+?\d{8,15}$/.test(digits)) return 'phone';
  }
  if (field === 'grade') {
    const grade = Number(value);
    if (!Number.isInteger(grade) || grade < 1 || grade > 12) return 'grade';
  }
  if (field === 'section') {
    const section = Number(value);
    if (!Number.isInteger(section) || section < 1) return 'section';
  }
  if (field === 'sex' && value !== 'F' && value !== 'M') return 'sex';
  if (field === 'birthDate' && !isRealDate(value)) return 'birth-date';
  return null;
}

/**
 * Says whether the text is a date that exists in the calendar.
 * `2014-02-30` has the right shape but does not exist: JavaScript would
 * move it to March 2, so the date is built and read back to compare.
 * @param {string} text - e.g. `2014-03-09`.
 * @returns {boolean}
 */
function isRealDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return date.toISOString().slice(0, 10) === text;
}

/**
 * Checks the whole form and marks every wrong field at once, so the admin
 * fixes them all in one go.
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @returns {EnrollmentCheck} The clean data, or the error of each wrong field.
 */
export function checkEnrollment(form) {
  /** @type {Partial<Record<EnrollmentField, EnrollmentError>>} */
  const errors = {};
  for (const field of FIELDS) {
    const value = (form[field] ?? '').trim();
    const error = value === '' ? 'empty' : fieldError(field, value);
    if (error) errors[field] = error;
  }
  if (Object.keys(errors).length > 0) return { valid: false, errors };

  const clean = (/** @type {EnrollmentField} */ field) =>
    (form[field] ?? '').trim();
  return {
    valid: true,
    enrollment: {
      guardianFirstName: clean('guardianFirstName'),
      guardianLastName: clean('guardianLastName'),
      guardianPhone: clean('guardianPhone'),
      childName: clean('childName'),
      grade: Number(clean('grade')),
      section: Number(clean('section')),
      sex: /** @type {'F' | 'M'} */ (clean('sex')),
      birthDate: clean('birthDate'),
    },
  };
}

/**
 * Builds the four documents of a new family with one child. Personal data
 * (phone, birth date, sex) goes only in `student`, and the credentials only
 * in `account`; only admins read them (ADR 0038). The adapter adds
 * `createdAt` to `account` and `createdAt`/`updatedAt` to `progress` with
 * the server's time.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @param {string} uid - The new family account's id (Firebase Auth).
 * @param {string} childId - The new child's id, shared by `students` and `progress`.
 * @param {{ username: string, password: string }} credentials - What the family uses to log in.
 */
export function toEnrollmentDocs(enrollment, uid, childId, credentials) {
  const { guardianPhone, childName, grade, section } = enrollment;
  const guardianName = `${enrollment.guardianFirstName} ${enrollment.guardianLastName}`;
  const groupId = toGroupId(grade, section);
  return {
    // What the admin looks up when a parent asks for the login again
    account: {
      username: credentials.username,
      initialPassword: credentials.password,
      guardianName,
      childName,
      grade,
      groupId,
    },
    family: {
      name: guardianName,
      children: [{ id: childId, name: childName, grade, groupId }],
      // Repeats the groupIds as a plain list: the rules cannot loop over
      // children[], but they can ask `in` (see scripts/create-family.js)
      groupIds: [groupId],
    },
    student: {
      name: childName,
      groupId,
      sex: enrollment.sex,
      birthDate: enrollment.birthDate,
      familyUid: uid,
      guardian: { name: guardianName, phone: guardianPhone },
    },
    // Starts empty, like scripts/create-family.js (ADR 0028, ADR 0032, ADR 0033)
    progress: {
      groupId,
      familyUids: [uid],
      name: childName,
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      masteredClasses: [],
      yearStartMastered: 0,
      lastQuizReviewedUpTo: null,
      deletedAt: null,
    },
  };
}
