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
 * @typedef {'guardianName' | 'guardianPhone' | 'childName' | 'grade'
 *   | 'section' | 'sex' | 'birthDate'} EnrollmentField
 */

/**
 * What can be wrong with a field. The screen turns it into a message with
 * `t('admin.enroll.error.<type>')`.
 * @typedef {'empty' | 'guardian-name' | 'phone' | 'grade' | 'section'
 *   | 'sex' | 'birth-date'} EnrollmentError
 */

/**
 * The form already checked: no extra spaces, and grade and section as numbers.
 * @typedef {object} Enrollment
 * @property {string} guardianName - "Last name, First name", e.g. `López, María`.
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
  'guardianName',
  'guardianPhone',
  'childName',
  'grade',
  'section',
  'sex',
  'birthDate',
]);

/**
 * Letters and digits of the generated passwords. It leaves out the ones that
 * look alike on paper (0/O, 1/l/I), so the family copies it without mistakes.
 */
const PASSWORD_LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';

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
 * Builds the family's username: last name + first name + year, in lowercase,
 * without spaces, accents or signs. It uses the same letters the login
 * accepts (`a-z` and `0-9`).
 * @param {string} guardianName - "Last name, First name", e.g. `López, María`.
 * @param {number} year - The enrollment year, e.g. `2026`.
 * @returns {string} e.g. `'lopezmaria2026'`.
 */
export function toUsername(guardianName, year) {
  const onlyLetters = guardianName
    // NFD splits each letter from its accent; then the accents are removed
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  return `${onlyLetters}${year}`;
}

/**
 * Turns random numbers into a password of easy-to-read letters. The numbers
 * come from the adapter (`crypto.getRandomValues`), so this stays pure: the
 * same numbers always give the same password.
 * @param {ArrayLike<number>} randomNumbers - One whole number (0 or more) per letter.
 * @returns {string} e.g. `'k7mpx3qa'` for 8 numbers.
 */
export function toPassword(randomNumbers) {
  return Array.from(
    randomNumbers,
    (n) => PASSWORD_LETTERS[n % PASSWORD_LETTERS.length],
  ).join('');
}

/**
 * Checks one field that is not empty. Returns `null` if it is right.
 * @param {EnrollmentField} field
 * @param {string} value - Already trimmed.
 * @returns {EnrollmentError | null}
 */
function fieldError(field, value) {
  if (field === 'guardianName') {
    const [lastName = '', firstName = ''] = value.split(',');
    if (lastName.trim() === '' || firstName.trim() === '') {
      return 'guardian-name';
    }
  }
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
      guardianName: clean('guardianName'),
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
 * Builds the three documents of a new family with one child. Personal data
 * (phone, birth date, sex) goes only in `student`, which only admins read
 * (ADR 0038). The adapter adds `createdAt` and `updatedAt` to `progress`
 * with the server's time.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @param {string} uid - The new family account's id (Firebase Auth).
 * @param {string} childId - The new child's id, shared by `students` and `progress`.
 */
export function toEnrollmentDocs(enrollment, uid, childId) {
  const { guardianName, guardianPhone, childName, grade, section } =
    enrollment;
  const groupId = toGroupId(grade, section);
  return {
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
