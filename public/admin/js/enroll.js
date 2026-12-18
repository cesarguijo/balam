/**
 * @file Enrollment logic (ADR 0038): checks the "new family" and "add a
 * child" forms and builds the documents to write (`families`, `students`,
 * `progress`). It is
 * pure (it does not import Firebase or use the browser) so it can be tested
 * in Node; the adapter only adds the ids and the server time.
 */

import { dayFromText, isRealDay } from '../../js/dates.js';
import { SCHOOL_YEAR } from '../../js/school-year.js';
import { classIdsBefore } from '../../progress/js/year-end.js';

/**
 * The form as `FormData` gives it: every value is text, and a field nobody
 * touched may be missing.
 * @typedef {Partial<Record<EnrollmentField, string>>} EnrollmentForm
 */

/**
 * @typedef {'guardianFirstName' | 'guardianLastName' | 'guardianPhone'
 *   | 'guardianIdNumber' | ChildField} EnrollmentField
 */

/**
 * The fields about the child: the "Alumno" tab. `idNumber` is optional.
 * @typedef {'childName' | 'idNumber' | 'grade' | 'section' | 'sex'
 *   | 'birthDate' | 'enrolledOn'} ChildField
 */

/**
 * What can be wrong with a field. The screen turns it into a message with
 * `t('admin.enroll.error.<type>')`.
 * @typedef {'empty' | 'phone' | 'grade' | 'section' | 'sex'
 *   | 'birth-date' | 'date'} EnrollmentError
 */

/**
 * The child's data already checked: no extra spaces, and grade and section
 * as numbers.
 * @typedef {object} Child
 * @property {string} childName - e.g. `Ana López`.
 * @property {string | null} idNumber - Identity number as typed, or `null` if none (ADR 0040).
 * @property {number} grade - From 1 to 12.
 * @property {number} section - 1 or more.
 * @property {'F' | 'M'} sex - Only for statistics.
 * @property {string} birthDate - `YYYY-MM-DD`, only for the monthly report.
 * @property {string} enrolledOn - `YYYY-MM-DD`, first day in the group (ADR 0048).
 */

/**
 * The guardian as typed in the form, already checked.
 * @typedef {object} GuardianInput
 * @property {string} firstName - e.g. `María`.
 * @property {string} lastName - e.g. `López`.
 * @property {string} phone - Kept as typed, e.g. `7123 4567`.
 * @property {string | null} idNumber - As typed, or `null` if none.
 */

/**
 * The whole enrollment form already checked: the child, and the guardian
 * only if the three required fields were filled (ADR 0040).
 * @typedef {Child & { guardian: GuardianInput | null }} Enrollment
 */

/**
 * Who the school calls about a child. It is the same for every child of a
 * family, so adding a child copies it from a sibling's record.
 * @typedef {object} Guardian
 * @property {string} name - e.g. `María López`.
 * @property {string} phone - e.g. `7123 4567`.
 * @property {string | null} idNumber - As typed, or `null` if none.
 */

/** @typedef {Partial<Record<EnrollmentField, EnrollmentError>>} FieldErrors */

/**
 * @typedef {{ valid: true, enrollment: Enrollment }
 *   | { valid: false, errors: FieldErrors }} EnrollmentCheck
 */

/**
 * @typedef {{ valid: true, child: Child }
 *   | { valid: false, errors: FieldErrors }} ChildCheck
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

/** The fields of the "Alumno" tab that must be filled (`idNumber` may not). */
const CHILD_FIELDS = /** @type {const} */ ([
  'childName',
  'grade',
  'section',
  'sex',
  'birthDate',
  'enrolledOn',
]);

/** The guardian's fields that go together: all filled or all empty (ADR 0040). */
const GUARDIAN_FIELDS = /** @type {const} */ ([
  'guardianFirstName',
  'guardianLastName',
  'guardianPhone',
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
  return withoutAccents(name).replace(/[^a-z]/g, '');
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
  if (field === 'birthDate' && !isRealDay(value)) return 'birth-date';
  if (field === 'enrolledOn' && !isRealDay(value)) return 'date';
  return null;
}

/**
 * Checks the given fields and marks every wrong one at once, so the admin
 * fixes them all in one go.
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @param {readonly EnrollmentField[]} fields - Which fields must be filled and right.
 * @returns {FieldErrors} Empty if every field is right.
 */
function checkFields(form, fields) {
  /** @type {FieldErrors} */
  const errors = {};
  for (const field of fields) {
    const value = clean(form, field);
    const error = value === '' ? 'empty' : fieldError(field, value);
    if (error) errors[field] = error;
  }
  return errors;
}

/**
 * Turns the child's fields, already checked, into a `Child`.
 * @param {EnrollmentForm} form
 * @returns {Child}
 */
function toChild(form) {
  return {
    childName: clean(form, 'childName'),
    idNumber: clean(form, 'idNumber') || null,
    grade: Number(clean(form, 'grade')),
    section: Number(clean(form, 'section')),
    sex: /** @type {'F' | 'M'} */ (clean(form, 'sex')),
    birthDate: clean(form, 'birthDate'),
    enrolledOn: clean(form, 'enrolledOn'),
  };
}

/**
 * Reads one field of the form without the extra spaces.
 * @param {EnrollmentForm} form
 * @param {EnrollmentField} field
 * @returns {string} `''` if the field is missing.
 */
function clean(form, field) {
  const text = (form[field] ?? '').trim();
  // The admin types dates as dd/mm/aaaa; we check and save YYYY-MM-DD.
  const isDate = field === 'birthDate' || field === 'enrolledOn';
  return isDate ? dayFromText(text) : text;
}

/**
 * Checks the whole enrollment form. The guardian goes all or none: with the
 * three fields empty the student is enrolled without a family (ADR 0040).
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @returns {EnrollmentCheck} The clean data, or the error of each wrong field.
 */
export function checkEnrollment(form) {
  const hasGuardian = GUARDIAN_FIELDS.some(
    (field) => clean(form, field) !== '',
  );
  const required = hasGuardian
    ? [...GUARDIAN_FIELDS, ...CHILD_FIELDS]
    : CHILD_FIELDS;
  const errors = checkFields(form, required);
  if (Object.keys(errors).length > 0) return { valid: false, errors };
  return {
    valid: true,
    enrollment: {
      ...toChild(form),
      guardian: hasGuardian
        ? {
            firstName: clean(form, 'guardianFirstName'),
            lastName: clean(form, 'guardianLastName'),
            phone: clean(form, 'guardianPhone'),
            idNumber: clean(form, 'guardianIdNumber') || null,
          }
        : null,
    },
  };
}

/**
 * Checks only the child's fields, to add a child to a family that exists:
 * the guardian is already known.
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @returns {ChildCheck} The clean data, or the error of each wrong field.
 */
export function checkChild(form) {
  const errors = checkFields(form, CHILD_FIELDS);
  if (Object.keys(errors).length > 0) return { valid: false, errors };
  return { valid: true, child: toChild(form) };
}

/**
 * Checks the fields to enroll a student again (ADR 0049): only the group and
 * the date, because the personal data is already saved.
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @returns {{ valid: true, placement: { grade: number, section: number, enrolledOn: string } }
 *   | { valid: false, errors: FieldErrors }} The clean data, or the error of each wrong field.
 */
export function checkPlacement(form) {
  const errors = checkFields(form, ['grade', 'section', 'enrolledOn']);
  if (Object.keys(errors).length > 0) return { valid: false, errors };
  const { grade, section, enrolledOn } = toChild(form);
  return { valid: true, placement: { grade, section, enrolledOn } };
}

/**
 * Gives the school year of an enrollment. After the last day of classes,
 * it is for the next year.
 * @param {string} enrolledOn - `YYYY-MM-DD`.
 * @param {string} lastDay - Last day of the school year, as `YYYY-MM-DD`.
 * @returns {number} e.g. `2028`.
 * @example schoolYearOf('2027-12-01', '2027-10-30') // 2028
 */
export function schoolYearOf(enrolledOn, lastDay) {
  const year = Number(lastDay.slice(0, 4));
  return enrolledOn > lastDay ? year + 1 : year;
}

/**
 * Builds what one child adds to the database: its entry in
 * `families/{uid}.children`, its group, its `students` record and its empty
 * `progress`. Personal data (phone, birth date, sex) goes only in
 * `student` (ADR 0038). The adapter adds `createdAt`/`updatedAt` to
 * `student` and `progress` with the server's time.
 *
 * Without a family (`uid` and `guardian` are `null`, ADR 0040) there is no
 * `familyChild`, `student.familyUid` and `student.guardian` are `null`, and
 * `progress.familyUids` is empty.
 * @param {Child} child - Already checked.
 * @param {string | null} uid - The family account's id (Firebase Auth), or `null`.
 * @param {string} childId - The child's id, shared by `students` and `progress`.
 * @param {Guardian | null} guardian - Who the school calls about the child, or `null`.
 * @param {string} [lastDay] - Last day of the school year, as `YYYY-MM-DD`.
 */
export function toChildDocs(
  child,
  uid,
  childId,
  guardian,
  lastDay = SCHOOL_YEAR.lastDay,
) {
  const { childName, grade, section } = child;
  const groupId = toGroupId(grade, section);
  // Enrolled straight into 8.º or 9.º: the classes before count as known (ADR 0049)
  const known = classIdsBefore(grade);
  return {
    groupId,
    familyChild: uid ? { id: childId, name: childName, grade, groupId } : null,
    student: {
      name: childName,
      idNumber: child.idNumber,
      groupId,
      sex: child.sex,
      birthDate: child.birthDate,
      enrolledOn: child.enrolledOn,
      schoolYear: schoolYearOf(child.enrolledOn, lastDay),
      familyUid: uid,
      guardian,
      deletedAt: null,
    },
    // Starts empty in 7.º, like scripts/create-family.js (ADR 0028, ADR 0032, ADR 0033)
    progress: {
      groupId,
      familyUids: uid ? [uid] : [],
      name: childName,
      enrolledOn: child.enrolledOn,
      markedUpTo: 0,
      reviewedUpTo: known.at(-1) ?? null,
      wrongExercises: [],
      masteredClasses: known,
      yearStartMastered: known.length,
      yearStartReviewed: known.length,
      lastQuizReviewedUpTo: null,
      deletedAt: null,
    },
  };
}

/**
 * Builds the `createdAccounts` and `families` documents for a guardian and
 * one child. The credentials go only in `account`; only admins read it
 * (ADR 0038).
 * @param {string} guardianName - e.g. `María López`.
 * @param {{ username: string, password: string }} credentials
 * @param {{ id: string, name: string, grade: number, groupId: string }} child
 */
function toFamilyDocs(guardianName, credentials, child) {
  return {
    // What the admin looks up when a parent asks for the login again
    account: {
      username: credentials.username,
      initialPassword: credentials.password,
      guardianName,
      childName: child.name,
      grade: child.grade,
      groupId: child.groupId,
    },
    family: {
      name: guardianName,
      children: [child],
      // Repeats the groupIds as a plain list: the rules cannot loop over
      // children[], but they can ask `in` (see scripts/create-family.js)
      groupIds: [child.groupId],
    },
  };
}

/**
 * Builds the documents of an enrollment. With a guardian: the four of a new
 * family (`account`, `family`, `student`, `progress`). Without one: only
 * `student` and `progress`, and `account` and `family` are `null` (ADR 0040).
 * The credentials go only in `account`; only admins read it (ADR 0038). The
 * adapter adds `createdAt` to `account` with the server's time.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @param {string | null} uid - The new family account's id (Firebase Auth), or `null` without a guardian.
 * @param {string} childId - The new child's id, shared by `students` and `progress`.
 * @param {{ username: string, password: string } | null} credentials - What the family uses to log in, or `null` without a guardian.
 * @param {string} [lastDay] - Last day of the school year, as `YYYY-MM-DD`.
 */
export function toEnrollmentDocs(
  enrollment,
  uid,
  childId,
  credentials,
  lastDay = SCHOOL_YEAR.lastDay,
) {
  const { guardian } = enrollment;
  if (!guardian || !uid || !credentials) {
    const { student, progress } = toChildDocs(
      enrollment,
      null,
      childId,
      null,
      lastDay,
    );
    return { account: null, family: null, student, progress };
  }
  const guardianName = `${guardian.firstName} ${guardian.lastName}`;
  const { familyChild, student, progress } = toChildDocs(
    enrollment,
    uid,
    childId,
    { name: guardianName, phone: guardian.phone, idNumber: guardian.idNumber },
    lastDay,
  );
  return {
    ...toFamilyDocs(guardianName, credentials, familyChild),
    student,
    progress,
  };
}

/**
 * Checks only the guardian's fields, to link a family to a student who is
 * already enrolled without one (ADR 0040). Here the three fields are
 * required: linking without a guardian makes no sense.
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @returns {{ valid: true, guardian: GuardianInput }
 *   | { valid: false, errors: FieldErrors }} The clean data, or the error of each wrong field.
 */
export function checkGuardian(form) {
  const errors = checkFields(form, GUARDIAN_FIELDS);
  if (Object.keys(errors).length > 0) return { valid: false, errors };
  return {
    valid: true,
    guardian: {
      firstName: clean(form, 'guardianFirstName'),
      lastName: clean(form, 'guardianLastName'),
      phone: clean(form, 'guardianPhone'),
      idNumber: clean(form, 'guardianIdNumber') || null,
    },
  };
}

/**
 * The edited record already checked (ADR 0041). The name and the group are
 * not edited here. `guardian` is `null` for a student without a family.
 * @typedef {object} StudentEdit
 * @property {string | null} idNumber - As typed, or `null` if none.
 * @property {'F' | 'M'} sex
 * @property {string} birthDate - `YYYY-MM-DD`.
 * @property {string | null} enrolledOn - `YYYY-MM-DD`, or `null` if left blank.
 * @property {{ phone: string, idNumber: string | null } | null} guardian
 */

/**
 * Checks the "edit a student" form (ADR 0041). Sex and birth date are
 * required, so old records get filled in. The guardian's phone is required
 * only if the student has a guardian. The enrollment date may stay blank:
 * the student then counts from the start of the year (ADR 0048).
 * @param {EnrollmentForm} form - The values as they came from the form.
 * @param {boolean} hasGuardian - `true` if the student has a family account.
 * @returns {{ valid: true, edit: StudentEdit }
 *   | { valid: false, errors: FieldErrors }}
 */
export function checkStudentEdit(form, hasGuardian) {
  const required = hasGuardian
    ? /** @type {const} */ (['sex', 'birthDate', 'guardianPhone'])
    : /** @type {const} */ (['sex', 'birthDate']);
  const errors = checkFields(form, required);
  const enrolledOn = clean(form, 'enrolledOn');
  if (enrolledOn !== '' && !isRealDay(enrolledOn)) errors.enrolledOn = 'date';
  if (Object.keys(errors).length > 0) return { valid: false, errors };
  return {
    valid: true,
    edit: {
      idNumber: clean(form, 'idNumber') || null,
      sex: /** @type {'F' | 'M'} */ (clean(form, 'sex')),
      birthDate: clean(form, 'birthDate'),
      enrolledOn: enrolledOn || null,
      guardian: hasGuardian
        ? {
            phone: clean(form, 'guardianPhone'),
            idNumber: clean(form, 'guardianIdNumber') || null,
          }
        : null,
    },
  };
}

/**
 * Builds what saving an edit writes (ADR 0041). The guardian is copied in
 * every sibling's `students` record, so `guardianUpdate` is written to all
 * of them; the name stays as it was. The paths with a dot change only that
 * field inside `guardian`. The enrollment date also goes to `progress`; a
 * blank one writes nothing (`progressUpdate` is `null`).
 * @param {StudentEdit} edit - Already checked by `checkStudentEdit`.
 */
export function toStudentUpdate(edit) {
  const progressUpdate = edit.enrolledOn
    ? { enrolledOn: edit.enrolledOn }
    : null;
  return {
    progressUpdate,
    studentUpdate: {
      idNumber: edit.idNumber,
      sex: edit.sex,
      birthDate: edit.birthDate,
      ...progressUpdate,
    },
    guardianUpdate: edit.guardian
      ? {
          'guardian.phone': edit.guardian.phone,
          'guardian.idNumber': edit.guardian.idNumber,
        }
      : null,
  };
}

/**
 * Builds what linking a family to an existing student writes (ADR 0040):
 * the new account and family, and the two fields `students` gets. No second
 * student is made. The adapter adds the uid to `progress.familyUids`.
 * @param {{ id: string, name: string, groupId: string }} student - From the admin's list.
 * @param {GuardianInput} guardian - Already checked by `checkGuardian`.
 * @param {string} uid - The new family account's id (Firebase Auth).
 * @param {{ username: string, password: string }} credentials - What the family uses to log in.
 */
export function toLinkDocs(student, guardian, uid, credentials) {
  const guardianName = `${guardian.firstName} ${guardian.lastName}`;
  const grade = Number(student.groupId.split('-')[0]);
  const { account, family } = toFamilyDocs(guardianName, credentials, {
    id: student.id,
    name: student.name,
    grade,
    groupId: student.groupId,
  });
  return {
    account,
    family,
    studentUpdate: {
      familyUid: uid,
      guardian: {
        name: guardianName,
        phone: guardian.phone,
        idNumber: guardian.idNumber,
      },
    },
  };
}

/**
 * Keeps the accounts whose username, guardian or child contain the text,
 * ignoring capitals and accents, so `maria` finds `María`.
 * @template {{ username: string, guardianName: string, childName: string }} Account
 * @param {Account[]} accounts
 * @param {string} search - What the admin typed.
 * @returns {Account[]}
 */
export function filterAccounts(accounts, search) {
  const text = withoutAccents(search.trim());
  return accounts.filter((account) =>
    [account.username, account.guardianName, account.childName].some((value) =>
      withoutAccents(value).includes(text),
    ),
  );
}

/**
 * Lowercase and without accents, to compare names as people type them.
 * @param {string} text - e.g. `María`.
 * @returns {string} e.g. `'maria'`.
 */
function withoutAccents(text) {
  // NFD splits each letter from its accent; then the accents are removed
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
