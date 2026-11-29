/**
 * @file Balam notices: connects the app with the notices service (Firebase
 * today, PHP tomorrow). It is the only thing the screens import for notices;
 * it follows the same pattern as session.js (ADR 0008).
 *
 * Every notice is urgent: the families get a push notification when it is
 * created (never when it is edited). Anything that is not urgent goes in the
 * students' notebooks.
 */

import * as adapter from './firebase/notices-adapter.js';
import { fromArrayJsonToNotice, getCutoffDate } from './notice.js';

/**
 * Name the copy of the notices is stored under in `localStorage`, so they
 * can be seen without internet (same pattern as the family in session.js).
 */
export const NOTICES_KEY = 'notices';

/**
 * A notice from the teacher to the families of a group.
 * @typedef {object} Notice
 * @property {string} id - Identifies the notice; used to edit or delete it.
 * @property {string} text - Full text; the first line is the title (see `splitNotice`).
 * @property {Date} createdAt - When it was published; sorts the list and decides whether it is recent.
 * @property {Date} updatedAt - When it was last edited, or `null` if never; the card shows "Editado".
 * @property {string[]} groupIds
 * @property {boolean} deleted - `true` if the teacher deleted it. It is
 *   marked instead of erased so the phones that saved it find out (ADR 0014).
 */

/**
 * What the teacher fills in to publish or edit a notice. The rest (dates,
 * group, author) is added by the adapter.
 * @typedef {object} NoticeDraft
 * @property {string} text - Full text; the first line is the title.
 */

/**
 * Notice error types. The screens show a different message for each.
 * - `offline`: there is no internet.
 * - `not-allowed`: the server refused it (e.g. a family trying to publish).
 * - `not-found`: the notice was already deleted, e.g. from another phone.
 * - `unknown`: any other server error.
 * @typedef {'offline' | 'not-allowed' | 'not-found' | 'unknown'} NoticeErrorType
 */

/**
 * Notice error, with its type so the screen knows what to show. The adapters
 * (Firebase, PHP) throw it instead of their own errors.
 */
export class NoticeError extends Error {
  /**
   * @param {NoticeErrorType} type - What went wrong.
   * @param {ErrorOptions} [options] - Extra details, such as the `cause` of the error.
   */
  constructor(type, options) {
    super(`Notice failed: ${type}`, options);
    this.name = 'NoticeError';
    this.type = type;
  }
}

/**
 * What `getRecentNotices` returns: the notices and where they came from.
 * @typedef {object} RecentNotices
 * @property {Notice[]} notices - The recent notices, newest first; empty if there are none.
 * @property {boolean} offline - `true` if they came from the copy on the phone
 *   because there is no internet; the screen warns they may be out of date.
 */

/**
 * Returns the group's notices from the last `RECENT_DAYS` days, newest
 * first, and saves a copy on the phone so they can be seen without
 * internet. The cutoff date is computed here, not in the adapter, so the
 * rule is not repeated when moving to PHP.
 *
 * Only the `offline` error uses the copy: any other error (e.g.
 * `not-allowed`, the family left the group) is thrown, so old notices are
 * never shown to someone who should no longer see them.
 * @param {string[]} groupIds - The family's group.
 * @returns {Promise<RecentNotices>} The notices, fresh from the server or from the copy.
 * @throws {NoticeError} If the server refuses it, or there is no internet and no copy.
 */
export async function getRecentNotices(groupIds) {
  const cutoff = getCutoffDate(new Date());
  const saved = readSavedNotices();
  const since = newestUpdate(saved ?? [], cutoff);

  return adapter
    .getNoticesUpdatedSince(groupIds, since)
    .then((changed) => {
      const notices = mergeNotices(saved ?? [], changed, cutoff);
      // The copy keeps the deleted ones so `newestUpdate` does not go back
      // in time and download them again on every visit.
      localStorage.setItem(NOTICES_KEY, JSON.stringify(notices));
      return { notices: withoutDeleted(notices), offline: false };
    })
    .catch((noticeError) => {
      if (noticeError.type !== 'offline' || saved === null) throw noticeError;
      const notices = mergeNotices(saved, [], cutoff);
      return { notices: withoutDeleted(notices), offline: true };
    });
}

/**
 * Reads the copy of the notices saved on the phone.
 * @returns {Notice[] | null} The notices, or `null` if there is no copy or it is damaged.
 */
function readSavedNotices() {
  const noticesString = localStorage.getItem(NOTICES_KEY);
  if (noticesString === null) return null;
  try {
    return fromArrayJsonToNotice(noticesString);
  } catch {
    return null;
  }
}

/**
 * Publishes one notice for one or more groups. Creating it is what sends
 * the push notification to the families.
 * @param {string[]} groupIds - The groups the notice is for, e.g. `['7-1', '8-2']`.
 * @param {NoticeDraft} draft - Text typed by the teacher.
 * @param {boolean} toAll - `true` if it goes to every group; the "Todos" screen reads it.
 * @returns {Promise<string>} The id of the new notice.
 * @throws {NoticeError} If there is no internet or the account is not the teacher's.
 */
export async function publishNotice(groupIds, draft, toAll) {
  if (!navigator.onLine) throw new NoticeError('offline');
  return adapter.addNotice(groupIds, draft, toAll);
}

/**
 * Changes the text of a notice. Does not send a new push
 * notification: if the correction is critical, the teacher publishes a new
 * notice instead.
 * @param {string} id - The notice to edit.
 * @param {NoticeDraft} draft - The new text.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {NoticeError} If there is no internet, the notice no longer exists or the account is not the teacher's.
 */
export async function editNotice(id, draft) {
  if (!navigator.onLine) throw new NoticeError('offline');

  return adapter.updateNotice(id, draft);
}

/**
 * Like `getRecentNotices`, but if the server refuses the groups
 * (`not-allowed`) it reads the account again and tries once more. The groups
 * come from the copy of the account saved on the phone; if they changed on
 * the server (a child moved to another group), the whole query is refused,
 * so this fixes it without the family or teacher having to log out.
 * @param {string[]} groupIds - The groups in the saved account.
 * @param {() => Promise<string[]>} getFreshGroupIds - Reads the account
 *   again from the server (e.g. with `familySession.refresh`) and returns its groups.
 * @returns {Promise<RecentNotices>} The notices, as `getRecentNotices` returns them.
 * @throws {NoticeError} If it fails for another reason, or fails again with the fresh groups.
 */
export async function getRecentNoticesRetrying(groupIds, getFreshGroupIds) {
  try {
    return await getRecentNotices(groupIds);
  } catch (error) {
    if (!(error instanceof NoticeError) || error.type !== 'not-allowed') {
      throw error;
    }
    // If the account cannot be read either, the first error says more
    const freshGroupIds = await getFreshGroupIds().catch(() => {
      throw error;
    });
    return getRecentNotices(freshGroupIds);
  }
}

/**
 * Deletes a notice. The screen asks for confirmation first, because the app
 * offers no way to recover it. The server keeps it marked as deleted so the
 * families' phones also remove it (ADR 0014).
 * @param {string} id - The notice to delete.
 * @returns {Promise<void>} Fulfills when the server saved the deletion.
 * @throws {NoticeError} If there is no internet or the account is not the teacher's.
 */
export async function deleteNotice(id) {
  if (!navigator.onLine) throw new NoticeError('offline');
  return adapter.removeNotice(id);
}

/**
 * Removes the copy of the notices saved on the phone. `logOut` calls it, so
 * the next family that logs in on the same phone never sees another
 * family's notices.
 */
export function clearNotices() {
  localStorage.removeItem(NOTICES_KEY);
}

/**
 * Returns the notices sent to every group at once from the last
 * `RECENT_DAYS` days, newest first. Used by the teacher's "Todos" screen.
 * Unlike `getRecentNotices`, it keeps no copy on the phone yet, so without
 * internet it throws.
 * @param {string[]} groupIds - Every group of the teacher.
 * @returns {Promise<RecentNotices>} The notices; `offline` is always `false`.
 * @throws {NoticeError} If there is no internet or the server refuses it.
 */
export async function getRecentAllGroupsNotices(groupIds) {
  const cutoff = getCutoffDate(new Date());
  const notices = await adapter.getAllGroupsNoticesSince(groupIds, cutoff);
  return { notices: withoutDeleted(notices), offline: false };
}

/**
 * Leaves out the notices the teacher deleted, so the screens never show
 * them. The copy on the phone still keeps them (see `getRecentNotices`).
 * @param {Notice[]} notices - Notices, deleted or not.
 * @returns {Notice[]} Only the ones not deleted, in the same order.
 */
export function withoutDeleted(notices) {
  return notices.filter((notice) => !notice.deleted);
}

/**
 * Puts the changed notices into the saved copy: a changed notice replaces
 * the saved one with the same id, new ones are added, old ones are dropped.
 * Lets the phone download only what changed instead of every notice again.
 * @param {Notice[]} saved - The copy already on the phone.
 * @param {Notice[]} changed - Notices created or edited since the last download.
 * @param {Date} cutoff - Oldest creation date to keep (see `getCutoffDate`).
 * @returns {Notice[]} The merged notices, newest first.
 */
export function mergeNotices(saved, changed, cutoff) {
  const byId = new Map(saved.map((notice) => [notice.id, notice]));
  for (const notice of changed) byId.set(notice.id, notice);
  return [...byId.values()]
    .filter((notice) => notice.createdAt >= cutoff)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

/**
 * Keeps only the notices for one group. Notices for every group of the
 * family or teacher are downloaded in one query; each screen then shows
 * just its group without spending more reads.
 * @param {Notice[]} notices - Notices of every group.
 * @param {string} groupId - The group to show, e.g. `'7-1'`.
 * @returns {Notice[]} The notices whose `groupIds` include the group, in the same order.
 */
export function noticesForGroup(notices, groupId) {
  return notices.filter((notice) => notice.groupIds.includes(groupId));
}

/**
 * Returns the date to ask the server "what changed after this?": the newest
 * `updatedAt` in the copy. Uses the server's dates, not the phone's clock,
 * so a phone with the wrong time does not skip or repeat notices.
 * @param {Notice[]} notices - The copy on the phone; empty the first time.
 * @param {Date} cutoff - Returned when there is no copy, so the first
 *   download brings every recent notice.
 * @returns {Date} The newest `updatedAt`, or `cutoff` if there are no notices.
 */
export function newestUpdate(notices, cutoff) {
  if (notices.length === 0) return cutoff;
  const times = notices.map((notice) => notice.updatedAt.getTime());
  return new Date(Math.max(...times));
}
