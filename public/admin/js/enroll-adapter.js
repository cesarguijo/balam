/**
 * @file Enrollment adapter (ADR 0008, ADR 0038): creates a family account
 * in Firebase Auth and writes its three documents. It is the only file of
 * the enrollment that knows Firebase; the screen imports `enroll` from here
 * and only sees usernames, passwords and `EnrollError`.
 */

import {
  collection,
  createUserWithEmailAndPassword,
  deleteUser,
  doc,
  getConnection,
  getSecondaryAuth,
  serverTimestamp,
  writeBatch,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import {
  EnrollError,
  toEnrollmentDocs,
  toPassword,
  toUsername,
} from './enroll.js';

/** @typedef {import('./enroll.js').Enrollment} Enrollment */

/**
 * What the admin gives to the family so they can log in.
 * @typedef {object} NewAccount
 * @property {string} username - e.g. `lopezmaria2026`.
 * @property {string} password - 8 easy-to-read letters, e.g. `k7mpx3qa`.
 */

/**
 * Creates the family account and writes `families`, `students` and
 * `progress` in one batch, so they are saved all together or not at all.
 *
 * The account is created in the second Firebase instance, so the admin's
 * session stays open. If writing the documents fails, the new account is
 * deleted: that way the same username can be tried again.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @returns {Promise<NewAccount>} The username and password to give to the family.
 * @throws {EnrollError} If there is no internet, the username exists, or the server refuses it.
 */
export async function enroll(enrollment) {
  const username = toUsername(
    enrollment.guardianName,
    new Date().getFullYear(),
  );
  const password = toPassword(crypto.getRandomValues(new Uint8Array(8)));
  const secondaryAuth = getSecondaryAuth();

  let credential;
  try {
    credential = await createUserWithEmailAndPassword(
      secondaryAuth,
      `${username}@balam.local`,
      password,
    );
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }

  const { db } = getConnection();
  const uid = credential.user.uid;
  // doc() on a collection, without an id, makes a new random id
  const childId = doc(collection(db, 'students')).id;
  const docs = toEnrollmentDocs(enrollment, uid, childId);

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'families', uid), docs.family);
    batch.set(doc(db, 'students', childId), docs.student);
    batch.set(doc(db, 'progress', childId), {
      ...docs.progress,
      // Set by the server, so the teacher's phone downloads it (ADR 0030)
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    // Without its documents the account is useless: remove it
    await deleteUser(credential.user).catch(() => {});
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  } finally {
    await secondaryAuth.signOut();
  }

  return { username, password };
}
