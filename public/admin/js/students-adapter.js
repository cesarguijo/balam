/**
 * @file Admin's students adapter (ADR 0008, ADR 0040): reads from
 * Firestore the students that changed after a date. It is the only file of
 * the student list that knows Firebase.
 */

import {
  collection,
  getConnection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import { EnrollError } from './enroll.js';

/** @typedef {import('./students.js').Student} Student */

/** Documents per query; a page is asked again until one comes shorter. */
const PAGE_SIZE = 200;

/**
 * Reads the students whose `updatedAt` is after the given time, oldest
 * change first, in pages of `PAGE_SIZE` with a cursor (`startAfter`), so no
 * document is read twice.
 * @param {number} since - Milliseconds; `0` reads everyone.
 * @returns {Promise<Student[]>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function getStudentsUpdatedSince(since) {
  const { db } = getConnection();
  const students = [];
  try {
    let lastDocument = null;
    for (;;) {
      const constraints = [
        where('updatedAt', '>', new Date(since)),
        orderBy('updatedAt'),
        ...(lastDocument ? [startAfter(lastDocument)] : []),
        limit(PAGE_SIZE),
      ];
      const snapshot = await getDocs(
        query(collection(db, 'students'), ...constraints),
      );
      for (const document of snapshot.docs) {
        students.push(toStudent(document.id, document.data()));
      }
      if (snapshot.size < PAGE_SIZE) return students;
      lastDocument = snapshot.docs[snapshot.docs.length - 1];
    }
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Turns a `students` document into the list's student.
 * @param {string} id - The document id.
 * @param {Record<string, any>} data - `document.data()`.
 * @returns {Student}
 */
function toStudent(id, data) {
  return {
    id,
    name: data.name,
    idNumber: data.idNumber ?? null,
    groupId: data.groupId ?? null,
    hasFamily: data.familyUid != null,
    createdAt: data.createdAt.toMillis(),
    updatedAt: data.updatedAt.toMillis(),
    deletedAt: data.deletedAt ? data.deletedAt.toMillis() : null,
    withdrawnOn: data.withdrawnOn ?? null,
  };
}
