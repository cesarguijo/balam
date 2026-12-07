/**
 * @file Enrollment adapter (ADR 0008, ADR 0038): creates a family account
 * in Firebase Auth and writes its documents, or adds a child to a family
 * that exists. It is the only file of
 * the enrollment that knows Firebase; the screen imports `enroll` from here
 * and only sees usernames, passwords and `EnrollError`.
 */

import {
  arrayUnion,
  collection,
  createUserWithEmailAndPassword,
  deleteUser,
  doc,
  getDoc,
  getConnection,
  getDocs,
  limit,
  orderBy,
  query,
  getSecondaryAuth,
  serverTimestamp,
  where,
  writeBatch,
} from '../../js/firebase/connection.js';
import { translateEnrollError } from '../../js/firebase/errors.js';
import {
  EnrollError,
  toChildDocs,
  toEnrollmentDocs,
  toLinkDocs,
  toPassword,
  toStudentUpdate,
  toUsername,
} from './enroll.js';

/** @typedef {import('./enroll.js').Enrollment} Enrollment */
/** @typedef {import('./enroll.js').Child} Child */
/** @typedef {import('./enroll.js').Guardian} Guardian */
/** @typedef {import('./enroll.js').GuardianInput} GuardianInput */

/**
 * What the admin gives to the family so they can log in.
 * @typedef {object} NewAccount
 * @property {string} username - e.g. `marialopez2026`.
 * @property {string} password - Last name + year, e.g. `lopez2026`.
 */

/**
 * Enrolls a student (ADR 0040).
 *
 * With a guardian: creates the family account and writes `createdAccounts`,
 * `families`, `students` and `progress` in one batch, so they are saved all
 * together or not at all. The account is created in the second Firebase
 * instance, so the admin's session stays open. If writing the documents
 * fails, the new account is deleted: that way the same username can be tried
 * again.
 *
 * Without a guardian: no account is made; only `students` and `progress`
 * are written.
 * @param {Enrollment} enrollment - Already checked by `checkEnrollment`.
 * @returns {Promise<NewAccount | null>} The username and password to give to the family, or `null` if there is no guardian.
 * @throws {EnrollError} If there is no internet, the username exists, or the server refuses it.
 */
export async function enroll(enrollment) {
  const { guardian } = enrollment;
  const { db } = getConnection();
  // doc() on a collection, without an id, makes a new random id
  const childId = doc(collection(db, 'students')).id;

  if (!guardian) {
    const docs = toEnrollmentDocs(enrollment, null, childId, null);
    try {
      const batch = writeBatch(db);
      setStudentAndProgress(batch, db, childId, docs);
      await batch.commit();
    } catch (error) {
      throw new EnrollError(translateEnrollError(error.code), { cause: error });
    }
    return null;
  }

  const year = new Date().getFullYear();
  const username = toUsername(guardian.firstName, guardian.lastName, year);
  const password = toPassword(guardian.lastName, year);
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

  const uid = credential.user.uid;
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
    setStudentAndProgress(batch, db, childId, docs);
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
 * Links a new family account to a student who has none (ADR 0040): creates
 * the account and, in one batch, `createdAccounts` and `families`, adds the
 * uid to `progress.familyUids` and gives `students` its `familyUid` and
 * `guardian`. No second student is made. As in `enroll`, the account is
 * created in the second Firebase instance and deleted if the batch fails.
 * @param {{ id: string, name: string, groupId: string }} student - From the admin's list.
 * @param {GuardianInput} guardian - Already checked by `checkGuardian`.
 * @returns {Promise<NewAccount>} The username and password to give to the family.
 * @throws {EnrollError} If there is no internet, the username exists, or the server refuses it.
 */
export async function linkFamily(student, guardian) {
  const { db } = getConnection();
  const year = new Date().getFullYear();
  const username = toUsername(guardian.firstName, guardian.lastName, year);
  const password = toPassword(guardian.lastName, year);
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

  const uid = credential.user.uid;
  const docs = toLinkDocs(student, guardian, uid, { username, password });

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'createdAccounts', uid), {
      ...docs.account,
      createdAt: serverTimestamp(),
    });
    batch.set(doc(db, 'families', uid), docs.family);
    batch.update(doc(db, 'students', student.id), {
      ...docs.studentUpdate,
      updatedAt: serverTimestamp(),
    });
    batch.update(doc(db, 'progress', student.id), {
      familyUids: arrayUnion(uid),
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
 * Adds the child's `students` and `progress` to a batch, with the server's
 * time in `createdAt` and `updatedAt` so the devices download them (ADR 0030,
 * ADR 0040).
 * @param {ReturnType<typeof writeBatch>} batch
 * @param {ReturnType<typeof getConnection>['db']} db
 * @param {string} childId
 * @param {{ student: object, progress: object }} docs - From `toChildDocs`.
 */
function setStudentAndProgress(batch, db, childId, docs) {
  const stamps = {
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  batch.set(doc(db, 'students', childId), { ...docs.student, ...stamps });
  batch.set(doc(db, 'progress', childId), { ...docs.progress, ...stamps });
}

/**
 * One row of the accounts list: what the admin gives back to a parent who
 * lost the login.
 * @typedef {object} CreatedAccount
 * @property {string} uid - The family's id: `families/{uid}`.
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
      return {
        uid: document.id,
        username,
        initialPassword,
        guardianName,
        childName,
        grade,
      };
    });
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Adds a child to a family that already has an account: no new user or
 * password. The family document gets the child and its group with
 * `arrayUnion`, which never repeats a group, and the child's `students`
 * and `progress` are created, all in one batch.
 *
 * The guardian is copied from a sibling's record (one read), so the phone
 * stays only in `students` (ADR 0038).
 * @param {string} familyUid - The family's id, from `listAccounts`.
 * @param {Child} child - Already checked by `checkChild`.
 * @returns {Promise<void>} Fulfills when everything is saved.
 * @throws {EnrollError} If there is no internet, the server refuses it, or
 *   the family has no student record to copy the guardian from.
 */
export async function addChild(familyUid, child) {
  const { db } = getConnection();
  try {
    const guardian = await readGuardian(familyUid);
    const childId = doc(collection(db, 'students')).id;
    const docs = toChildDocs(child, familyUid, childId, guardian);

    const batch = writeBatch(db);
    batch.update(doc(db, 'families', familyUid), {
      children: arrayUnion(docs.familyChild),
      groupIds: arrayUnion(docs.groupId),
    });
    setStudentAndProgress(batch, db, childId, docs);
    await batch.commit();
  } catch (error) {
    if (error instanceof EnrollError) throw error;
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Reads the guardian from one sibling's record.
 * @param {string} familyUid
 * @returns {Promise<Guardian>}
 * @throws {EnrollError} `unknown` if the family has no student record.
 */
async function readGuardian(familyUid) {
  const { db } = getConnection();
  const snapshot = await getDocs(
    query(
      collection(db, 'students'),
      where('familyUid', '==', familyUid),
      limit(1),
    ),
  );
  if (snapshot.empty) throw new EnrollError('unknown');
  return snapshot.docs[0].data().guardian;
}

/**
 * The fields of a student's record that the edit screen shows.
 * @typedef {object} StudentRecord
 * @property {string | null} idNumber
 * @property {'F' | 'M' | null} sex - `null` in records made before it was asked.
 * @property {string | null} birthDate - `YYYY-MM-DD`, or `null` in old records.
 * @property {string | null} enrolledOn - `YYYY-MM-DD`, or `null` in old records.
 * @property {{ phone: string, idNumber: string | null } | null} guardian - `null` without a family.
 * @property {string | null} familyUid
 */

/**
 * Reads one student's full record (one read). The admin's list does not
 * keep these fields, so the edit screen asks for them when it opens.
 * @param {string} studentId
 * @returns {Promise<StudentRecord>}
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function readStudentRecord(studentId) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'students', studentId));
    if (!snapshot.exists()) throw new EnrollError('unknown');
    const data = snapshot.data();
    return {
      idNumber: data.idNumber ?? null,
      sex: data.sex ?? null,
      birthDate: data.birthDate ?? null,
      enrolledOn: data.enrolledOn ?? null,
      guardian: data.guardian
        ? {
            phone: data.guardian.phone,
            idNumber: data.guardian.idNumber ?? null,
          }
        : null,
      familyUid: data.familyUid ?? null,
    };
  } catch (error) {
    if (error instanceof EnrollError) throw error;
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/**
 * Saves an edited record in one batch (ADR 0041). The guardian is copied in
 * every sibling's record, so they are updated too (one query, at most
 * `FAMILY_LIMIT` students) and the family never has two different phones.
 * Setting `updatedAt` makes every admin's list download the change.
 * @param {string} studentId
 * @param {string | null} familyUid - The student's family, or `null`.
 * @param {import('./enroll.js').StudentEdit} edit - Already checked.
 * @returns {Promise<void>} Fulfills when everything is saved.
 * @throws {EnrollError} If there is no internet or the server refuses it.
 */
export async function saveStudentEdit(studentId, familyUid, edit) {
  const { db } = getConnection();
  const { studentUpdate, progressUpdate, guardianUpdate } =
    toStudentUpdate(edit);
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'students', studentId), {
      ...studentUpdate,
      ...guardianUpdate,
      updatedAt: serverTimestamp(),
    });
    if (progressUpdate) {
      batch.update(doc(db, 'progress', studentId), {
        ...progressUpdate,
        updatedAt: serverTimestamp(),
      });
    }
    if (guardianUpdate && familyUid) {
      const siblings = await getDocs(
        query(
          collection(db, 'students'),
          where('familyUid', '==', familyUid),
          limit(FAMILY_LIMIT),
        ),
      );
      for (const sibling of siblings.docs) {
        if (sibling.id === studentId) continue;
        batch.update(sibling.ref, {
          ...guardianUpdate,
          updatedAt: serverTimestamp(),
        });
      }
    }
    await batch.commit();
  } catch (error) {
    throw new EnrollError(translateEnrollError(error.code), { cause: error });
  }
}

/** The most children one family can have; bounds the siblings query. */
const FAMILY_LIMIT = 20;
