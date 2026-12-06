/**
 * @file Admin's grades adapter (ADR 0008, ADR 0044): reads and saves the
 * grades of a group, and reads the progress that gives the math suggestion.
 * It is the only file of the grades screens that knows Firebase.
 */

import {
  collection,
  doc,
  getConnection,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import { EnrollError } from './enroll.js';

/** @typedef {import('./grades.js').StudentGrades} StudentGrades */

/** A group has far fewer students; the limit protects the daily reads. */
const MAX_STUDENTS = 100;

/**
 * What the math suggestion needs from one student (ADR 0032, ADR 0045).
 * @typedef {object} MathProgress
 * @property {string[]} masteredClasses
 * @property {number} yearStartMastered
 * @property {string | null} reviewedUpTo - The teacher's marker (ADR 0028).
 * @property {string[]} wrongExercises - Wrong points (ADR 0027).
 */

/**
 * Reads the grades of a group and year: one read.
 * @param {string} groupId - e.g. `7-1`.
 * @param {number} year - e.g. `2027`.
 * @returns {Promise<Record<string, StudentGrades>>} By student id; empty if nothing was saved yet.
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readGrades(groupId, year) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'grades', `${groupId}_${year}`));
    return snapshot.exists() ? (snapshot.data().grades ?? {}) : {};
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Saves one grade. Only that grade is written (`merge`), so the others in
 * the document stay as they were.
 * @param {object} grade
 * @param {string} grade.groupId - e.g. `7-1`.
 * @param {number} grade.year - e.g. `2027`.
 * @param {string} grade.studentId
 * @param {string} grade.subject - A key of `SUBJECTS`, e.g. `science`.
 * @param {number} grade.partial - 1 to 4.
 * @param {number} grade.value - Already checked with `parseGrade`.
 * @returns {Promise<void>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function saveGrade({
  groupId,
  year,
  studentId,
  subject,
  partial,
  value,
}) {
  const { db } = getConnection();
  try {
    await setDoc(
      doc(db, 'grades', `${groupId}_${year}`),
      {
        groupId,
        year,
        updatedAt: serverTimestamp(),
        grades: { [studentId]: { [subject]: { [`p${partial}`]: value } } },
      },
      { merge: true },
    );
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Reads the reviewed and mastered classes of a group, for the math suggestion: one query,
 * one read per student.
 * @param {string} groupId - e.g. `7-1`.
 * @returns {Promise<Record<string, MathProgress>>} By student id.
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readMathProgress(groupId) {
  const { db } = getConnection();
  try {
    const snapshot = await getDocs(
      query(
        collection(db, 'progress'),
        where('groupId', '==', groupId),
        limit(MAX_STUDENTS),
      ),
    );
    /** @type {Record<string, MathProgress>} */
    const byStudent = {};
    for (const document of snapshot.docs) {
      const data = document.data();
      byStudent[document.id] = {
        masteredClasses: data.masteredClasses ?? [],
        yearStartMastered: data.yearStartMastered ?? 0,
        reviewedUpTo: data.reviewedUpTo ?? null,
        wrongExercises: data.wrongExercises ?? [],
      };
    }
    return byStudent;
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}
