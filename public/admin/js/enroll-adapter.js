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
  getDocs,
  limit,
  orderBy,
  query,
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
 * @property {string} username - e.g. `marialopez2026`.
 * @property {string} password - Last name + year, e.g. `lopez2026`.
 */

/**
 * Creates the family account and writes `createdAccounts`, `families`,
 * `students` and `progress` in one batch, so they are saved all together or not at all.
 *
 * The account is created in the second Firebase instance, so the admin's
 * session stays open. If writing the documents fails, the new account is
 * deleted: that way the same username can be tried again.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @returns {Promise<NewAccount>} The username and password to give to the family.
 * @throws {EnrollError} If there is no internet, the username exists, or the server refuses it.
 */
export async function enroll(enrollment) {
  const { guardianFirstName, guardianLastName } = enrollment;
  const year = new Date().getFullYear();
  const username = toUsername(guardianFirstName, guardianLastName, year);
  const password = toPassword(guardianLastName, year);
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
  const docs = toEnrollmentDocs(enrollment, uid, childId, {
    username,
    password,
  });

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'createdAccounts', uid), {
      ...docs.account,
      createdAt: serverTimestamp(),
    });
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

/**
 * One row of the accounts list: what the admin gives back to a parent who
 * lost the login.
 * @typedef {object} CreatedAccount
 * @property {string} username
 * @property {string} initialPassword
 * @property {string} guardianName
 * @property {string} childName
 * @property {number} grade
 */

/** Most accounts one screen loads: a class year is far below it. */
const ACCOUNTS_LIMIT = 200;

/**
 * Reads the created accounts, newest first, in one query.
 * @returns {Promise<CreatedAccount[]>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function listAccounts() {
  const { db } = getConnection();
  try {
    const snapshot = await getDocs(
      query(
        collection(db, 'createdAccounts'),
        orderBy('createdAt', 'desc'),
        limit(ACCOUNTS_LIMIT),
      ),
    );
    return snapshot.docs.map((document) => {
      const { username, initialPassword, guardianName, childName, grade } =
        document.data();
      return { username, initialPassword, guardianName, childName, grade };
    });
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}
