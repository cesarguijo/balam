/**
 * @file Admin's attendance adapter (ADR 0008, ADR 0042): reads the sex and
 * dates (ADR 0048) of the students of a group, their absences and the school days the principal
 * gave for each month. It is the only file of the
 * attendance report that knows Firebase.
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

/** @typedef {import('./attendance-report.js').ReportStudent} ReportStudent */

/** A group has far fewer students; the limit protects the daily reads. */
const MAX_STUDENTS = 100;

/**
 * What the report needs from one group.
 * @typedef {object} GroupAttendance
 * @property {ReportStudent[]} students - Those with a sex, also the withdrawn ones (ADR 0048).
 * @property {number} withoutSex - Students left out because their record has no sex yet.
 */

/**
 * Reads a group's students (sex) and progress documents (absences): two
 * queries, one read per document.
 * @param {string} groupId - e.g. `7-1`.
 * @returns {Promise<GroupAttendance>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readGroupAttendance(groupId) {
  const { db } = getConnection();
  try {
    const [studentDocs, progressDocs] = await Promise.all([
      getDocs(
        query(
          collection(db, 'students'),
          where('groupId', '==', groupId),
          limit(MAX_STUDENTS),
        ),
      ),
      getDocs(
        query(
          collection(db, 'progress'),
          where('groupId', '==', groupId),
          limit(MAX_STUDENTS),
        ),
      ),
    ]);
    /** @type {Map<string, string[]>} */
    const absencesById = new Map();
    for (const document of progressDocs.docs) {
      absencesById.set(document.id, document.data().absences ?? []);
    }
    /** @type {ReportStudent[]} */
    const students = [];
    let withoutSex = 0;
    for (const document of studentDocs.docs) {
      const data = document.data();
      if (data.deletedAt) continue;
      if (data.sex !== 'F' && data.sex !== 'M') {
        withoutSex += 1;
        continue;
      }
      students.push({
        id: document.id,
        sex: data.sex,
        absences: absencesById.get(document.id) ?? [],
        enrolledOn: data.enrolledOn ?? null,
        withdrawnOn: data.withdrawnOn ?? null,
      });
    }
    return { students, withoutSex };
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Reads the school days saved for a group and month (one read).
 * @param {string} groupId - e.g. `7-1`.
 * @param {string} month - e.g. `2027-03`.
 * @returns {Promise<number | null>} The days, or `null` if none was saved yet.
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readSchoolDays(groupId, month) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'schoolDays', `${groupId}_${month}`));
    return snapshot.exists() ? snapshot.data().days : null;
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Saves the school days of a group and month, replacing the old number.
 * @param {string} groupId - e.g. `7-1`.
 * @param {string} month - e.g. `2027-03`.
 * @param {number} days - Already checked with `parseSchoolDays`.
 * @returns {Promise<void>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function saveSchoolDays(groupId, month, days) {
  const { db } = getConnection();
  try {
    await setDoc(doc(db, 'schoolDays', `${groupId}_${month}`), {
      groupId,
      month,
      days,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}
