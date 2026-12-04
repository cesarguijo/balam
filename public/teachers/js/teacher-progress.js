/**
 * @file The teacher's progress (ADR 0028): reads a group's students once and
 * keeps the copy on the phone (refreshed from the menu), and saves each review through an outbox in
 * `localStorage`, so nothing is lost if the internet drops or the app is
 * closed. It does not know which server is behind it (Firebase today, PHP
 * tomorrow). It is the only thing the teacher's screens import for progress.
 */

import * as adapter from '../../js/firebase/progress-adapter.js';
import { ProgressError } from '../../js/progress.js';
import { wait } from '../../js/utils.js';
import { toStudent } from './to-student.js';
import { addToOutbox, applyOutbox, removeSent } from './outbox.js';
import { mergeChanges } from './group-sync.js';
import { markSeen, seenIds } from './seen-today.js';
import { today } from '../../js/today.js';

/**
 * @typedef {import('./to-student.js').Student} Student
 * @typedef {import('./outbox.js').Outbox} Outbox
 * @typedef {import('../../progress/js/review-state.js').Review} Review
 */

/**
 * Where the copy of each group is stored:
 * `{ "7-1": { students: [...], syncedUpTo: 1764800000000 } }` (ADR 0030).
 */
export const GROUPS_KEY = 'teacher-groups';

/** Where the reviews waiting to be sent are stored (see `outbox.js`). */
export const OUTBOX_KEY = 'teacher-outbox';

/** Where the students seen today are stored (see `seen-today.js`). */
export const SEEN_KEY = 'teacher-seen';

/**
 * How the last "Actualizar lista" went, shown once by the list.
 * @type {'done' | 'offline' | 'error' | null}
 */
let refreshResult = null;

/**
 * How long one save may take before the outbox stops trying for now. With a
 * weak signal Firestore can keep a write waiting without failing; the review
 * stays in the outbox and is sent again later (saving it twice is safe).
 */
const SEND_TIMEOUT_MS = 15000;

/**
 * What `getGroup` returns.
 * @typedef {object} Group
 * @property {Student[]} students - The group's students, with the waiting reviews applied.
 */

/**
 * Gives a group's students from the copy on the phone, like the notices. The
 * server is read only when there is no copy yet: the whole group, one read
 * per student. After that, "Actualizar lista" downloads only the changes
 * (`refreshGroups`). The reviews still in the outbox are shown over the
 * data, so the screen shows what the teacher marked.
 * @param {string} groupId - E.g. `'7-1'`.
 * @returns {Promise<Group>}
 * @throws {ProgressError} If there is no copy and the server cannot be read.
 */
export async function getGroup(groupId) {
  const copy = readGroupCopy(groupId) ?? (await syncGroup(groupId));
  return { students: applyOutbox(copy.students, readOutbox()) };
}

/**
 * Downloads a group's changes since its copy (all of it if there is none),
 * puts them in the copy and saves it (ADR 0030).
 * @param {string} groupId
 * @returns {Promise<import('./group-sync.js').GroupCopy>}
 * @throws {ProgressError} If there is no internet, the server refuses it, or a document is damaged.
 */
async function syncGroup(groupId) {
  const copy = readGroupCopy(groupId);
  try {
    const documents = await adapter.getGroupChanges(
      groupId,
      copy?.syncedUpTo ?? 0,
    );
    const changes = documents.map(({ id, data }) => toStudent(id, data));
    const merged = mergeChanges(copy, changes);
    writeJson(GROUPS_KEY, { ...readJson(GROUPS_KEY), [groupId]: merged });
    return merged;
  } catch (error) {
    if (error instanceof ProgressError) throw error;
    // A TypeError from `toStudent`: a document on the server is damaged
    throw new ProgressError('unknown', { cause: error });
  }
}

/**
 * Reads one group's copy from the phone. An old or damaged one counts as
 * none, so the group is downloaded again. So does one that never got a
 * student (`syncedUpTo` still 0): a first download that found nobody, e.g.
 * before the students were enrolled, must not stay empty for good.
 * @param {string} groupId
 * @returns {import('./group-sync.js').GroupCopy | null}
 */
function readGroupCopy(groupId) {
  const copy = readJson(GROUPS_KEY)[groupId];
  const isValid =
    copy && Array.isArray(copy.students) && Number.isFinite(copy.syncedUpTo);
  return isValid && copy.syncedUpTo > 0 ? copy : null;
}

/**
 * "Actualizar lista": downloads the changes of every group since its copy,
 * so it costs one read per group plus one per student that changed (ADR
 * 0030). A group that fails keeps its copy. The list shows how it went
 * once (`takeRefreshResult`).
 * @param {string[]} groupIds - The teacher's groups.
 * @returns {Promise<'done' | 'offline' | 'error'>}
 */
export async function refreshGroups(groupIds) {
  refreshResult = 'done';
  for (const groupId of groupIds) {
    try {
      await syncGroup(groupId);
    } catch (error) {
      console.warn(`Refresh of ${groupId} failed`, error);
      refreshResult = error.type === 'offline' ? 'offline' : 'error';
      break;
    }
  }
  return refreshResult;
}

/**
 * Gives how the last refresh went, once: the next call gives `null`.
 * @returns {'done' | 'offline' | 'error' | null}
 */
export function takeRefreshResult() {
  const result = refreshResult;
  refreshResult = null;
  return result;
}

/**
 * Saves a student's review: first in the outbox and in the group copy on the
 * phone, then it tries to send the outbox. It never waits for the internet.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {Review} review - The marks to save.
 * @returns {number} How many students wait to be sent, this one included.
 */
export function saveReview(childId, review) {
  writeJson(OUTBOX_KEY, addToOutbox(readOutbox(), childId, review));
  updateCopy(childId, review);
  writeJson(SEEN_KEY, markSeen(readSeen(), childId, today()));
  // Not awaited: the teacher calls the next student meanwhile
  sendOutbox().catch((error) => console.warn('Outbox failed:', error));
  return pendingCount();
}

/** `true` while `sendOutbox` is running, so two calls do not send twice. */
let sending = false;

/**
 * Sends the reviews in the outbox, one by one. Each one leaves the outbox
 * only when the server saves it. It stops without internet, and drops a
 * review the server refuses (it would be refused again).
 * @returns {Promise<number>} How many students still wait to be sent.
 */
export async function sendOutbox() {
  if (sending || !navigator.onLine) return pendingCount();
  sending = true;
  try {
    for (const [childId, review] of Object.entries(readOutbox())) {
      const result = await sendOne(childId, review);
      if (result === 'stop') break;
    }
  } finally {
    sending = false;
  }
  return pendingCount();
}

/**
 * Sends one review and updates the outbox.
 * @param {string} childId
 * @param {Review} review
 * @returns {Promise<'sent' | 'dropped' | 'kept' | 'stop'>} `stop` when there is no internet.
 */
async function sendOne(childId, review) {
  try {
    await Promise.race([
      adapter.saveReviewData(childId, review),
      wait(SEND_TIMEOUT_MS).then(() => {
        throw new ProgressError('offline');
      }),
    ]);
  } catch (error) {
    if (error.type === 'offline') return 'stop';
    if (error.type === 'not-allowed') {
      // E.g. the student left the teacher's group: retrying will not help
      console.warn(`Review of ${childId} refused; dropped`, error);
      writeJson(OUTBOX_KEY, removeSent(readOutbox(), childId, review));
      return 'dropped';
    }
    console.warn(`Review of ${childId} failed; kept to retry`, error);
    return 'kept';
  }
  writeJson(OUTBOX_KEY, removeSent(readOutbox(), childId, review));
  return 'sent';
}

/**
 * How many students have a review waiting to be sent, for "3 cambios sin
 * enviar".
 * @returns {number}
 */
export function pendingCount() {
  return Object.keys(readOutbox()).length;
}

/**
 * Puts a review in the group copy, so a screen drawn from the copy shows it
 * even after the outbox is sent. The copy's `syncedUpTo` stays: the next
 * download brings the server's version with its new `updatedAt`.
 * @param {string} childId
 * @param {Review} review
 */
function updateCopy(childId, review) {
  const groups = readJson(GROUPS_KEY);
  for (const groupId of Object.keys(groups)) {
    const copy = readGroupCopy(groupId);
    if (!copy) continue;
    groups[groupId] = {
      ...copy,
      students: applyOutbox(copy.students, { [childId]: review }),
    };
  }
  writeJson(GROUPS_KEY, groups);
}

/**
 * Gives the ids of the students the teacher saved a review of today, for
 * "Visto hoy".
 * @returns {string[]}
 */
export function getSeenToday() {
  return seenIds(readSeen(), today());
}

/**
 * Reads the students seen, as stored.
 * @returns {import('./seen-today.js').SeenToday | null}
 */
function readSeen() {
  const seen = readJson(SEEN_KEY);
  return typeof seen.day === 'string' && Array.isArray(seen.ids)
    ? /** @type {import('./seen-today.js').SeenToday} */ (seen)
    : null;
}

/**
 * Erases the group copies, on logout. The outbox stays: unsent reviews must
 * not be lost, and they are sent the next time the teacher opens the app.
 */
export function clearGroups() {
  localStorage.removeItem(GROUPS_KEY);
  localStorage.removeItem(SEEN_KEY);
}

/**
 * Reads the outbox from the phone.
 * @returns {Outbox}
 */
function readOutbox() {
  return /** @type {Outbox} */ (readJson(OUTBOX_KEY));
}

/**
 * Reads a JSON object from `localStorage`. A damaged one counts as empty.
 * @param {string} key
 * @returns {Record<string, any>}
 */
function readJson(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '{}');
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

/**
 * Writes a JSON object to `localStorage`.
 * @param {string} key
 * @param {object} value
 */
function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
