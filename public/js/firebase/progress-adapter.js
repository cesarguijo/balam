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
 * - `wrongExercises` (string[]): the exercises that went wrong, e.g.
 *   `'g7-c002-e1'` (ADR 0026). Only the teacher writes it, so
 *   `saveProgressData` leaves it out.
 *
 * It is created empty when the child is enrolled (`scripts/create-family.js`).
 * Families only update the progress itself; the rules check that they mark
 * one task at a time.
 */

import { getConnection, doc, getDoc, updateDoc } from './connection.js';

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

/**
 * Saves one student's progress: one write. Only the progress fields change;
 * `groupId` and `familyUids` stay as they are.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {import('../../progress/js/task-state.js').TaskProgress} progress - The new progress, from `markDone`.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function saveProgressData(childId, progress) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      markedUpTo: progress.markedUpTo,
      notReviewed: progress.notReviewed,
      needsFixing: progress.needsFixing,
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}
