/**
 * @file Withdrawal adapter (ADR 0008, ADR 0048): reads what the withdrawal
 * screen needs and saves the last day attended. It is the only file of the
 * withdrawal that knows Firebase.
 */

import {
  doc,
  getConnection,
  getDoc,
  serverTimestamp,
  writeBatch,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import { EnrollError } from './enroll.js';

/**
 * What the withdrawal screen needs from a student.
 * @typedef {object} WithdrawalRecord
 * @property {string | null} enrolledOn - First day in the group, or `null` in old records.
 * @property {string | null} withdrawnOn - Last day already saved, or `null` if the student is still here.
 * @property {string[]} absences - Days missed, as 'YYYY-MM-DD'.
 */

/**
 * Reads a student's dates and absences (one read: they are all in `progress`).
 * @param {string} studentId
 * @returns {Promise<WithdrawalRecord>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readWithdrawal(studentId) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'progress', studentId));
    if (!snapshot.exists()) throw new EnrollError('unknown');
    const data = snapshot.data();
    return {
      enrolledOn: data.enrolledOn ?? null,
      withdrawnOn: data.withdrawnOn ?? null,
      absences: data.absences ?? [],
    };
  } catch (error) {
    if (error instanceof EnrollError) throw error;
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Withdraws a student, or corrects the last day of one already withdrawn.
 * The student stays in the lists, with a label;
 * `updatedAt` makes every device download the change. Both documents are
 * saved together or not at all.
 * @param {string} studentId
 * @param {string} withdrawnOn - Last day attended, already checked.
 * @returns {Promise<void>} Fulfills when it is saved.
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function saveWithdrawal(studentId, withdrawnOn) {
  const { db } = getConnection();
  const change = {
    withdrawnOn,
    updatedAt: serverTimestamp(),
  };
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'students', studentId), change);
    batch.update(doc(db, 'progress', studentId), change);
    await batch.commit();
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}
