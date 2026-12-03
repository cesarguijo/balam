/**
 * @file Firebase progress adapter: fulfills the progress.js contract using
 * Firestore. It only talks to the server; checking the data is the job of
 * `toProgress`.
 *
 * Each student has one document, `progress/{childId}` (ADR 0024):
 * - `groupId` (string): the student's group, e.g. `'7-1'`; the rules let the
 *   teachers of that group read it.
 * - `familyUids` (string[]): the families that can read it.
 * - `markedUpTo` (number), `notReviewed` (string[]), `needsFixing`
 *   (string[]): the progress itself.
 *
 * It is created empty when the child is enrolled (`scripts/create-family.js`).
 */

import { getConnection, doc, getDoc } from './connection.js';

// Circular import on purpose, like notices-adapter.js: ProgressError is only
// used inside the function, when both modules have finished loading.
import { ProgressError } from '../progress.js';
import { translateProgressError } from './errors.js';

/**
 * Reads one student's progress document. One read per child.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @returns {Promise<unknown>} The raw data, checked later by `toProgress`.
 * @throws {ProgressError} If there is no internet or the rules refuse it.
 *   A missing document is refused too: the rules cannot check its
 *   `familyUids`. The scripts create it together with the family.
 */
export async function getProgressData(childId) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'progress', childId));
    return snapshot.data();
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}
