/**
 * @file Firebase notices adapter: fulfills the notices.js contract using
 * Firestore. It only talks to the server; the rules (how many days back,
 * how the title is split) live in notice.js so they are not repeated in
 * each adapter (Firebase today, PHP tomorrow).
 *
 * Each notice is a document in the `notices` collection:
 * - `text` (string): full text; the first line is the title.
 * - `groupIds` (string[]): the groups it is for, e.g. `['7-1', '8-2']`; the
 *   Firestore rules use it so each family reads only its groups' notices.
 * - `authorUid` (string): who published it.
 * - `createdAt` (Timestamp): set by the server, not the phone, so a phone
 *   with the wrong clock cannot change the order.
 * - `updatedAt` (Timestamp): set by the server when it is created (same
 *   time as `createdAt`) and again on every edit. Lets the phone ask only
 *   for what changed since its last download.
 * - `deleted` (boolean, optional): `true` once the teacher deletes it. The
 *   document is marked, not erased, so the phones that saved it learn about
 *   it in their next "what changed?" download (ADR 0014).
 *
 * Creating a document is what triggers the Cloud Function that sends the
 * push notification (Sprint 2); editing does not.
 */

import {
  getConnection,
  collection,
  where,
  orderBy,
  query,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
} from './connection.js';

// Circular import on purpose: notices.js imports this file and this one
// imports NoticeError from notices.js. It works because NoticeError is only
// used inside the functions, when both modules have finished loading.
import { NoticeError } from '../notices.js';
import { toNotice } from '../notice.js';
import { translateNoticeError } from './errors.js';

/** @typedef {import('../notices.js').Notice} Notice */
/** @typedef {import('../notices.js').NoticeDraft} NoticeDraft */

/** Most notices one query reads, so a busy week cannot spend many reads. */
const MAX_NOTICES = 50;

/**
 * Reads the group's notices created on or after the cutoff date, newest
 * first.
 * @param {string} groupId - The family's group.
 * @param {Date} cutoff - Oldest creation date to read; computed by notices.js.
 * @returns {Promise<Notice[]>} The notices, already validated by `toNotice`.
 *   A damaged notice is skipped (and logged), so it does not hide the rest.
 * @throws {NoticeError} If there is no internet or the rules refuse it.
 */
export async function getNoticesSince(groupId, cutoff) {
  const { db } = getConnection();
  const noticeQuery = query(
    collection(db, 'notices'),
    where('createdAt', '>=', cutoff),
    where('groupIds', 'array-contains', groupId),
    orderBy('createdAt', 'desc'),
    limit(MAX_NOTICES),
  );
  return readNotices(noticeQuery);
}

/**
 * Reads the notices sent to every group at once (`toAll`), created on or
 * after the cutoff date, newest first. Used by the teacher's "Todos" screen.
 * @param {string[]} groupIds - Every group of the teacher (30 at most, a
 *   Firestore limit for `array-contains-any`).
 * @param {Date} cutoff - Oldest creation date to read; computed by notices.js.
 * @returns {Promise<Notice[]>} The notices, already validated by `toNotice`.
 * @throws {NoticeError} If there is no internet or the rules refuse it.
 */
export async function getAllGroupsNoticesSince(groupIds, cutoff) {
  const { db } = getConnection();
  const noticeQuery = query(
    collection(db, 'notices'),
    where('createdAt', '>=', cutoff),
    where('toAll', '==', true),
    // The read rule needs it, even though every "toAll" notice has these groups
    where('groupIds', 'array-contains-any', groupIds),
    orderBy('createdAt', 'desc'),
    limit(MAX_NOTICES),
  );
  return readNotices(noticeQuery);
}

/**
 * Reads the notices of any of the groups created or edited after `since`,
 * oldest change first. One query for every group, so a notice for two
 * groups is read once, and only what changed since the last download.
 * @param {string[]} groupIds - Every group of the family or teacher (30 at
 *   most, a Firestore limit for `array-contains-any`).
 * @param {Date} since - The newest `updatedAt` in the copy on the phone;
 *   computed by notices.js.
 * @returns {Promise<Notice[]>} The changed notices, already validated by `toNotice`.
 * @throws {NoticeError} If there is no internet or the rules refuse it.
 */
export async function getNoticesUpdatedSince(groupIds, since) {
  const { db } = getConnection();
  const noticeQuery = query(
    collection(db, 'notices'),
    where('groupIds', 'array-contains-any', groupIds),
    where('updatedAt', '>', since),
    orderBy('updatedAt'),
    limit(MAX_NOTICES),
  );
  return readNotices(noticeQuery);
}

/**
 * Creates a notice with the server's date and the teacher as author.
 * @param {string[]} groupIds - The groups the notice is for, e.g. `['7-1', '8-2']`.
 * @param {NoticeDraft} draft - Text typed by the teacher.
 * @param {boolean} toAll - `true` if it goes to every group; the "Todos" screen reads it.
 * @returns {Promise<string>} The id Firestore gave the new notice.
 * @throws {NoticeError} If there is no internet or the rules refuse it.
 */
export async function addNotice(groupIds, draft, toAll) {
  const { db, auth } = getConnection();
  if (auth.currentUser === null) {
    throw new Error('There is not a session in this device');
  }
  const docNotice = {
    text: draft.text,
    groupIds,
    toAll,
    authorUid: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  return addDoc(collection(db, 'notices'), docNotice)
    .then((data) => {
      return data.id;
    })
    .catch((error) => {
      throw new NoticeError(translateNoticeError(error.code), {
        cause: error,
      });
    });
}

/**
 * Saves the new text of a notice and marks when it was edited.
 * Does not touch createdAt, groupIds or authorUid.
 * @param {string} id - The notice to edit.
 * @param {NoticeDraft} draft - The new text.
 * @returns {Promise<void>} Fulfills when Firestore saved it.
 * @throws {NoticeError} If there is no internet, the notice no longer exists or the rules refuse it.
 */
export async function updateNotice(id, draft) {
  const { db } = getConnection();
  const noticeRef = doc(db, 'notices', id);
  return updateDoc(noticeRef, {
    text: draft.text,
    updatedAt: serverTimestamp(),
  }).catch((error) => {
    throw new NoticeError(translateNoticeError(error.code), {
      cause: error,
    });
  });
}

/**
 * Marks a notice as deleted instead of erasing it, and updates `updatedAt`
 * so the phones that saved it receive the change (ADR 0014).
 * @param {string} id - The notice to delete.
 * @returns {Promise<void>} Fulfills when Firestore saved the mark.
 * @throws {NoticeError} If there is no internet, the notice no longer exists or the rules refuse it.
 */
export async function removeNotice(id) {
  const { db } = getConnection();
  const noticeRef = doc(db, 'notices', id);
  return updateDoc(noticeRef, {
    deleted: true,
    updatedAt: serverTimestamp(),
  }).catch((error) => {
    throw new NoticeError(translateNoticeError(error.code), {
      cause: error,
    });
  });
}

/**
 * Runs a notices query and turns each document into a `Notice`. Shared by
 * every read, so the dates and the validation are handled in one place.
 * Without internet a query does not fail: Firestore waits a few seconds and
 * answers from its memory (`fromCache`), empty after a reload. That answer
 * would look like "no new notices", so it counts as `offline`.
 * @param {*} noticeQuery - The query to run, built with Firebase's `query()`.
 * @returns {Promise<Notice[]>} The notices, already validated by `toNotice`.
 *   A damaged notice is skipped (and logged), so it does not hide the rest.
 * @throws {NoticeError} If there is no internet or the rules refuse it.
 */
async function readNotices(noticeQuery) {
  // The phone already knows it has no connection: no need to wait
  if (!navigator.onLine) throw new NoticeError('offline');
  return getDocs(noticeQuery)
    .then((querySnapshot) => {
      if (querySnapshot.metadata.fromCache) throw new NoticeError('offline');
      return querySnapshot.docs.flatMap((doc) => {
        const data = doc.data();
        try {
          return [
            toNotice(doc.id, {
              ...data,
              createdAt: data.createdAt.toDate(),
              updatedAt: data.updatedAt
                ? data.updatedAt.toDate()
                : data.updatedAt,
            }),
          ];
        } catch (error) {
          console.warn(doc.id, error);
          return [];
        }
      });
    })
    .catch((error) => {
      if (error instanceof NoticeError) throw error;
      throw new NoticeError(translateNoticeError(error.code), {
        cause: error,
      });
    });
}
