/**
 * @file Re-enrollment adapter (ADR 0008, ADR 0049): enrolls a student again
 * for a school year. It is the only file of the re-enrollment that knows
 * Firebase; what changes is decided in `re-enroll.js`.
 */

import {
  doc,
  getConnection,
  getDoc,
  runTransaction,
  serverTimestamp,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import { SCHOOL_YEAR } from '../../js/school-year.js';
import { EnrollError } from './enroll.js';
import { toReEnrollUpdates } from './re-enroll.js';

/** @typedef {import('../../progress/js/review-state.js').ReviewClass} ReviewClass */

/**
 * What the "Matricular" form needs from a student.
 * @typedef {object} ReEnrollRecord
 * @property {string} groupId - The group of the last enrollment, e.g. `'7-1'`.
 * @property {number | null} schoolYear - Its school year, or `null` in old records.
 * @property {string | null} withdrawnOn - Last day attended, or `null` if the student was not withdrawn.
 * @property {string | null} reviewedUpTo - The teacher's marker.
 */

/**
 * Reads the last enrollment and the math marker (two reads).
 * @param {string} studentId
 * @returns {Promise<ReEnrollRecord>}
 * @throws {EnrollError} If there is no internet, the server refuses it, or a document is missing.
 */
export async function readReEnroll(studentId) {
  const { db } = getConnection();
  try {
    const [student, progress] = await Promise.all([
      getDoc(doc(db, 'students', studentId)),
      getDoc(doc(db, 'progress', studentId)),
    ]);
    if (!student.exists() || !progress.exists()) {
      throw new EnrollError('unknown');
    }
    const data = student.data();
    return {
      // After the year is closed, the group is kept in `lastGroupId`
      groupId: data.groupId ?? data.lastGroupId,
      schoolYear: data.schoolYear ?? null,
      withdrawnOn: data.withdrawnOn ?? null,
      reviewedUpTo: progress.data().reviewedUpTo ?? null,
    };
  } catch (error) {
    if (error instanceof EnrollError) throw error;
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Enrolls a student again. It costs three reads and three writes (two of each
 * without a family). It is a transaction: if a document changes between
 * reading and saving (e.g. the teacher saves a review), Firestore starts
 * again with the new data, so nobody's work is overwritten.
 * @param {object} input
 * @param {string} input.studentId
 * @param {{ grade: number, section: number, enrolledOn: string }} input.placement - From `checkPlacement`.
 * @param {string | null} input.firstClass - The class the admin chose, or `null` to keep the suggested one.
 * @param {ReviewClass[]} input.classes - Every class of every grade, in teaching order.
 * @returns {Promise<void>} Fulfills when everything is saved.
 * @throws {EnrollError} If there is no internet, the server refuses it, or the student's data is damaged.
 */
export async function reEnroll({ studentId, placement, firstClass, classes }) {
  const { db } = getConnection();
  const studentRef = doc(db, 'students', studentId);
  const progressRef = doc(db, 'progress', studentId);
  try {
    await runTransaction(db, async (transaction) => {
      // A transaction must read everything before it writes
      const [student, progress] = await Promise.all([
        transaction.get(studentRef),
        transaction.get(progressRef),
      ]);
      if (!student.exists() || !progress.exists()) {
        throw new EnrollError('unknown');
      }
      const { familyUid } = student.data();
      const familyRef = familyUid ? doc(db, 'families', familyUid) : null;
      const family = familyRef ? await transaction.get(familyRef) : null;

      const saved = progress.data();
      const updates = toReEnrollUpdates({
        studentId,
        placement,
        firstClass,
        progress: {
          reviewedUpTo: saved.reviewedUpTo ?? null,
          wrongExercises: saved.wrongExercises ?? [],
          ...(saved.notDone && { notDone: saved.notDone }),
          masteredClasses: saved.masteredClasses ?? [],
        },
        family: toFamily(family),
        classes,
        lastDay: SCHOOL_YEAR.lastDay,
      });

      const stamp = { updatedAt: serverTimestamp() };
      transaction.update(studentRef, { ...updates.studentUpdate, ...stamp });
      transaction.update(progressRef, { ...updates.progressUpdate, ...stamp });
      // `families` has no updatedAt: phones read the whole document
      if (familyRef && updates.familyUpdate) {
        transaction.update(familyRef, updates.familyUpdate);
      }
    });
  } catch (error) {
    if (error instanceof EnrollError) throw error;
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Takes what the logic needs from the family's document.
 * @param {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js').DocumentSnapshot | null} snapshot - `null` if the student has no account.
 * @returns {import('./re-enroll.js').Family | null}
 * @throws {EnrollError} `unknown` if the account's document is missing.
 */
function toFamily(snapshot) {
  if (snapshot === null) return null;
  const data = snapshot.data();
  if (!data) throw new EnrollError('unknown');
  return { children: data.children, groupIds: data.groupIds };
}
