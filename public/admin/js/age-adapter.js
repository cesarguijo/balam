/**
 * @file Admin's age adapter (ADR 0008, ADR 0043): reads the sex and birth
 * date of the students of the admin's groups. It is the only file of the age
 * statistics that knows Firebase.
 */

import {
  collection,
  getConnection,
  getDocs,
  limit,
  query,
  where,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import { EnrollError } from './enroll.js';

/** @typedef {import('./age-report.js').AgeStudent} AgeStudent */

/** A few groups of about 30; the limit protects the daily reads. */
const MAX_STUDENTS = 200;

/**
 * Reads the students of all the given groups in one query (`in`), one read
 * per document. Removed and withdrawn students are skipped.
 * @param {string[]} groupIds - e.g. `['7-1', '7-2']`; at most 30 (Firestore).
 * @returns {Promise<AgeStudent[]>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readGroupsAges(groupIds) {
  const { db } = getConnection();
  try {
    const snapshot = await getDocs(
      query(
        collection(db, 'students'),
        where('groupId', 'in', groupIds),
        limit(MAX_STUDENTS),
      ),
    );
    /** @type {AgeStudent[]} */
    const students = [];
    for (const document of snapshot.docs) {
      const data = document.data();
      if (data.deletedAt || data.withdrawnOn) continue;
      students.push({
        groupId: data.groupId,
        sex: data.sex ?? null,
        birthDate: data.birthDate ?? null,
      });
    }
    return students;
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}
