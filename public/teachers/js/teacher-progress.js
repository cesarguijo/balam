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
import { dayKey, markSeen, seenIds } from './seen-today.js';
import { today } from '../../js/today.js';
import {
  applyAttendance,
  queueAttendance,
  removeSentAttendance,
} from './attendance.js';
import {
  addQuizToOutbox,
  applyQuizOutbox,
  removeSentQuiz,
  withoutMasteredClass,
} from './quiz-grading.js';

/**
 * @typedef {import('./to-student.js').Student} Student
 * @typedef {import('./outbox.js').Outbox} Outbox
 * @typedef {import('../../progress/js/review-state.js').Review} Review
 * @typedef {import('./quiz-grading.js').QuizResult} QuizResult
 * @typedef {import('./quiz-grading.js').QuizOutbox} QuizOutbox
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

/** Where the attendance taps waiting to be sent are stored (see `attendance.js`). */
export const ATTENDANCE_OUTBOX_KEY = 'teacher-attendance-outbox';

/** Where the quiz results waiting to be sent are stored (see `quiz-grading.js`). */
export const QUIZ_OUTBOX_KEY = 'teacher-quiz-outbox';

/**
 * Where the students whose quiz was saved today are stored, with the same
 * shape as the students seen (`seen-today.js`), so their quiz is not shown
 * again the same day (ADR 0034).
 */
export const QUIZ_DONE_KEY = 'teacher-quiz-done';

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
 * (`refreshGroups`). The reviews and attendance taps still in their
 * outboxes, and the quiz results, are shown over the data, so the screen
 * shows what the teacher marked.
 * @param {string} groupId - E.g. `'7-1'`.
 * @returns {Promise<Group>}
 * @throws {ProgressError} If there is no copy and the server cannot be read.
 */
export async function getGroup(groupId) {
  const copy = readGroupCopy(groupId) ?? (await syncGroup(groupId));
  const reviewed = applyOutbox(copy.students, readOutbox());
  const students = applyQuizOutbox(reviewed, readQuizOutbox());
  const taps = Object.values(readJson(ATTENDANCE_OUTBOX_KEY));
  return { students: taps.reduce(applyAttendance, students) };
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
  writeJson(SEEN_KEY, markSeen(readSeen(SEEN_KEY), childId, today()));
  // Not awaited: the teacher calls the next student meanwhile
  sendOutbox().catch((error) => console.warn('Outbox failed:', error));
  return pendingCount();
}

/**
 * Saves a student's weekly quiz: first in its outbox and in the group copy
 * on the phone, then it tries to send the outboxes. It never waits for the
 * internet. The student is marked as quizzed today.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {QuizResult} result - From `quizResult`.
 */
export function saveQuiz(childId, result) {
  writeJson(
    QUIZ_OUTBOX_KEY,
    addQuizToOutbox(readQuizOutbox(), childId, result),
  );
  updateQuizCopy(childId, result);
  writeJson(QUIZ_DONE_KEY, markSeen(readSeen(QUIZ_DONE_KEY), childId, today()));
  // Not awaited: the teacher grades the next student meanwhile
  sendOutbox().catch((error) => console.warn('Outbox failed:', error));
}

/**
 * Gives the ids of the students whose quiz was saved today.
 * @returns {string[]}
 */
export function getQuizzedToday() {
  return seenIds(readSeen(QUIZ_DONE_KEY), today());
}

/**
 * Puts a quiz result in every group copy on the phone, so the quiz and the
 * list show it even after the outbox is sent.
 * @param {string} childId
 * @param {QuizResult} result
 */
function updateQuizCopy(childId, result) {
  const groups = readJson(GROUPS_KEY);
  for (const groupId of Object.keys(groups)) {
    const copy = readGroupCopy(groupId);
    if (!copy) continue;
    groups[groupId] = {
      ...copy,
      students: applyQuizOutbox(copy.students, { [childId]: result }),
    };
  }
  writeJson(GROUPS_KEY, groups);
}

/**
 * Removes a class marked as mastered by mistake (ADR 0035). It needs the
 * internet: a rare fix is not worth an outbox. The quizzes waiting are sent
 * first, so a class still in the outbox is not added back after removing it.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {string} classId - E.g. `'g7-c008'`.
 * @returns {Promise<void>} Fulfills when the server removed it.
 * @throws {ProgressError} `offline` if a quiz of this student is still waiting, or what the adapter throws.
 */
export async function removeMastered(childId, classId) {
  await sendOutbox();
  if (readQuizOutbox()[childId]) throw new ProgressError('offline');
  await adapter.removeMasteredClass(childId, classId);
  const groups = readJson(GROUPS_KEY);
  for (const groupId of Object.keys(groups)) {
    const copy = readGroupCopy(groupId);
    if (!copy) continue;
    groups[groupId] = {
      ...copy,
      students: withoutMasteredClass(copy.students, childId, classId),
    };
  }
  writeJson(GROUPS_KEY, groups);
}

/**
 * Saves a tap of the attendance list in the outbox on the phone.
 * It never waits for the internet.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {boolean} absent - `true` marks the absence, `false` undoes it.
 */
export function saveAttendance(childId, absent) {
  const tap = { childId, day: dayKey(today()), absent };
  const outbox = readJson(ATTENDANCE_OUTBOX_KEY);
  writeJson(
    ATTENDANCE_OUTBOX_KEY,
    queueAttendance(outbox, childId, tap.day, absent),
  );
  updateAttendanceCopy(tap);
  // Not awaited: the teacher keeps taking attendance meanwhile
  sendOutbox().catch((error) => console.warn('Outbox failed:', error));
}

/**
 * Applies a tap to every group copy on the phone, so the list shows it
 * at once.
 * @param {import('./attendance.js').AttendanceTap} tap
 */
function updateAttendanceCopy(tap) {
  const groups = readJson(GROUPS_KEY);
  for (const groupId of Object.keys(groups)) {
    const copy = readGroupCopy(groupId);
    if (!copy) continue;
    groups[groupId] = {
      ...copy,
      students: applyAttendance(copy.students, tap),
    };
  }
  writeJson(GROUPS_KEY, groups);
}

/**
 * The send in progress, or `null`. A second call to `sendOutbox` gets this
 * same send and waits for it, so it does not send twice and its answer
 * comes when the send ends, not before.
 * @type {Promise<number> | null}
 */
let sending = null;

/**
 * Sends the reviews, then the quiz results, then the attendance taps in
 * their outboxes, one by one. Each one leaves its outbox only when the
 * server saves it. It stops without internet, and drops one the server
 * refuses (it would be refused again). If a send is already running, it
 * waits for that one.
 * @returns {Promise<number>} How many changes still wait to be sent.
 */
export function sendOutbox() {
  if (!navigator.onLine) return Promise.resolve(pendingCount());
  sending ??= sendAll().finally(() => {
    sending = null;
  });
  return sending;
}

/**
 * Goes through the three outboxes once (see `sendOutbox`).
 * @returns {Promise<number>} How many changes still wait to be sent.
 */
async function sendAll() {
  for (const [childId, review] of Object.entries(readOutbox())) {
    const result = await sendOne(childId, review);
    if (result === 'stop') return pendingCount();
  }
  for (const [childId, quiz] of Object.entries(readQuizOutbox())) {
    const result = await sendQuiz(childId, quiz);
    if (result === 'stop') return pendingCount();
  }
  for (const tap of Object.values(readJson(ATTENDANCE_OUTBOX_KEY))) {
    const result = await sendTap(tap);
    if (result === 'stop') return pendingCount();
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
 * Sends one quiz result and updates its outbox.
 * @param {string} childId
 * @param {QuizResult} quiz
 * @returns {Promise<'sent' | 'dropped' | 'kept' | 'stop'>} `stop` when there is no internet.
 */
async function sendQuiz(childId, quiz) {
  try {
    await Promise.race([
      adapter.saveQuizResult(childId, quiz),
      wait(SEND_TIMEOUT_MS).then(() => {
        throw new ProgressError('offline');
      }),
    ]);
  } catch (error) {
    if (error.type === 'offline') return 'stop';
    if (error.type === 'not-allowed') {
      // E.g. the student left the teacher's group: retrying will not help
      console.warn(`Quiz of ${childId} refused; dropped`, error);
      writeJson(
        QUIZ_OUTBOX_KEY,
        removeSentQuiz(readQuizOutbox(), childId, quiz),
      );
      return 'dropped';
    }
    console.warn(`Quiz of ${childId} failed; kept to retry`, error);
    return 'kept';
  }
  writeJson(QUIZ_OUTBOX_KEY, removeSentQuiz(readQuizOutbox(), childId, quiz));
  return 'sent';
}

/**
 * Sends one attendance tap and updates its outbox.
 * @param {import('./attendance.js').AttendanceTap} tap
 * @returns {Promise<'sent' | 'dropped' | 'kept' | 'stop'>} `stop` when there is no internet.
 */
async function sendTap(tap) {
  const save = tap.absent ? adapter.saveAbsent : adapter.savePresent;
  try {
    await Promise.race([
      save(tap.childId, tap.day),
      wait(SEND_TIMEOUT_MS).then(() => {
        throw new ProgressError('offline');
      }),
    ]);
  } catch (error) {
    if (error.type === 'offline') return 'stop';
    if (error.type === 'not-allowed') {
      // E.g. the student left the teacher's group: retrying will not help
      console.warn(`Attendance of ${tap.childId} refused; dropped`, error);
      removeTap(tap);
      return 'dropped';
    }
    console.warn(`Attendance of ${tap.childId} failed; kept to retry`, error);
    return 'kept';
  }
  removeTap(tap);
  return 'sent';
}

/**
 * Takes a tap out of the attendance outbox on the phone.
 * @param {import('./attendance.js').AttendanceTap} tap
 */
function removeTap(tap) {
  const outbox = readJson(ATTENDANCE_OUTBOX_KEY);
  writeJson(ATTENDANCE_OUTBOX_KEY, removeSentAttendance(outbox, tap));
}

/**
 * How many reviews, quiz results and attendance taps wait to be sent, for
 * the list's "unsent" note (`teachers.progress.unsent-many`).
 * @returns {number}
 */
export function pendingCount() {
  const reviews = Object.keys(readOutbox()).length;
  const quizzes = Object.keys(readQuizOutbox()).length;
  const taps = Object.keys(readJson(ATTENDANCE_OUTBOX_KEY)).length;
  return reviews + quizzes + taps;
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
  return seenIds(readSeen(SEEN_KEY), today());
}

/**
 * Reads a list of students of the day, as stored: the ones seen
 * (`SEEN_KEY`) or the ones quizzed (`QUIZ_DONE_KEY`).
 * @param {string} key
 * @returns {import('./seen-today.js').SeenToday | null}
 */
function readSeen(key) {
  const seen = readJson(key);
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
  localStorage.removeItem(QUIZ_DONE_KEY);
}

/**
 * Reads the outbox from the phone.
 * @returns {Outbox}
 */
function readOutbox() {
  return /** @type {Outbox} */ (readJson(OUTBOX_KEY));
}

/**
 * Reads the quiz outbox from the phone.
 * @returns {QuizOutbox}
 */
function readQuizOutbox() {
  return /** @type {QuizOutbox} */ (readJson(QUIZ_OUTBOX_KEY));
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
