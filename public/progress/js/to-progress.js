/**
 * @file Progress converter: turns unknown data into a clean TaskProgress
 * (ADR 0028). It works for any source: the server (Firestore today, PHP
 * tomorrow) and the copy stored on the phone. It is pure (it does not import
 * Firebase or use the browser) so it can be tested in Node.
 */

import { assertInteger, assertObject } from '../../js/utils.js';

/** @typedef {import('./task-state.js').TaskProgress} TaskProgress */

/**
 * Checks that a value is a list of texts. An empty list is valid: most of
 * the time nothing is wrong.
 * @param {unknown} value - The list as it came.
 * @param {string} message - The error message if it is not valid.
 * @returns {asserts value is string[]}
 * @throws {TypeError} If it is not a list, or an item is not a text.
 */
function assertTexts(value, message) {
  if (!Array.isArray(value) || !value.every((id) => typeof id === 'string')) {
    throw new TypeError(message);
  }
}

/**
 * Turns data of unknown origin into a TaskProgress, or fails if it does not
 * have its shape. A missing `reviewedUpTo` means nothing reviewed, and a
 * missing `wrongExercises` means nothing wrong, a missing `notDone` means
 * every class was done (ADR 0078), and missing
 * `masteredClasses` or `yearStartMastered` mean nothing mastered yet (no
 * weekly quiz), and missing `absences` means no absences (ADR 0031): a new
 * student's document may not have them.
 * @param {unknown} data - E.g. `snapshot.data()` from Firestore or what the phone stored.
 * @returns {TaskProgress} Only the student's marks, the fields of the grade (ADR 0032) the absences (ADR 0031) and the enrollment date (ADR 0048); the fields for the rules (`groupId`, `familyUids`) are left out.
 * @throws {TypeError} If the data does not have the shape of a TaskProgress.
 */
export function toProgress(data) {
  assertObject(data, 'The progress is not an object');
  assertInteger(data.markedUpTo, 'The progress has no whole-number markedUpTo');
  if (data.markedUpTo < 0) {
    throw new TypeError('The progress has a negative markedUpTo');
  }
  const reviewedUpTo = data.reviewedUpTo ?? null;
  if (reviewedUpTo !== null && typeof reviewedUpTo !== 'string') {
    throw new TypeError('The progress has a reviewedUpTo that is not a text');
  }
  const wrongExercises = data.wrongExercises ?? [];
  assertTexts(wrongExercises, 'The progress has a bad wrongExercises list');
  const notDone = data.notDone ?? [];
  assertTexts(notDone, 'The progress has a bad notDone list');
  const masteredClasses = data.masteredClasses ?? [];
  assertTexts(masteredClasses, 'The progress has a bad masteredClasses list');
  const yearStartMastered = data.yearStartMastered ?? 0;
  assertInteger(
    yearStartMastered,
    'The progress has no whole-number yearStartMastered',
  );
  if (yearStartMastered < 0) {
    throw new TypeError('The progress has a negative yearStartMastered');
  }
  const yearStartReviewed = data.yearStartReviewed ?? yearStartMastered;
  assertInteger(
    yearStartReviewed,
    'The progress has no whole-number yearStartReviewed',
  );
  if (yearStartReviewed < 0) {
    throw new TypeError('The progress has a negative yearStartReviewed');
  }
  const absences = data.absences ?? [];
  assertTexts(absences, 'The progress has a bad absences list');

  const enrolledOn = data.enrolledOn ?? null;
  if (enrolledOn !== null && typeof enrolledOn !== 'string') {
    throw new TypeError('The progress has an enrolledOn that is not a text');
  }

  return {
    markedUpTo: data.markedUpTo,
    reviewedUpTo,
    wrongExercises: [...wrongExercises],
    notDone: [...notDone],
    masteredClasses: [...masteredClasses],
    yearStartMastered,
    yearStartReviewed,
    absences: [...absences],
    enrolledOn,
  };
}
