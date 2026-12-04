/**
 * @file Progress: reads each child's task progress (ADR 0024), saves the
 * tasks the family marks as done, and keeps a copy on the phone, so the path can be seen without internet. It does not
 * know which server is behind it (Firebase today, PHP tomorrow). It is the
 * only thing the screens import for progress.
 */

import * as adapter from './firebase/progress-adapter.js';
import { toProgress } from '../progress/js/to-progress.js';
import { markDone } from '../progress/js/task-state.js';

/**
 * @typedef {import('../progress/js/task-state.js').TaskProgress} TaskProgress
 * @typedef {import('../progress/js/task-state.js').ClassTask} ClassTask
 */

/**
 * Name the copies are stored under in `localStorage`: one object with the
 * progress of each child, by id, e.g. `{ "ana-123": { markedUpTo: 4, ... } }`.
 */
export const PROGRESS_KEY = 'progress';

/**
 * Progress error types. The screen shows a different message for each.
 * - `offline`: there is no internet and no copy on the phone.
 * - `not-allowed`: the server refused it (e.g. the child left the family).
 * - `unknown`: any other error, also a damaged document.
 * @typedef {'offline' | 'not-allowed' | 'unknown'} ProgressErrorType
 */

/** Progress error, with its type so the screen knows what to show. */
export class ProgressError extends Error {
  /**
   * @param {ProgressErrorType} type - What went wrong.
   * @param {ErrorOptions} [options] - Extra details, such as the `cause` of the error.
   */
  constructor(type, options) {
    super(`Progress failed: ${type}`, options);
    this.name = 'ProgressError';
    this.type = type;
  }
}

/**
 * What `getChildProgress` returns: the progress and where it came from.
 * @typedef {object} ChildProgress
 * @property {TaskProgress} progress - The child's progress.
 * @property {boolean} offline - `true` if it came from the copy on the phone
 *   because there is no internet; the screen warns it may be out of date.
 */

/**
 * Returns one child's progress and saves a copy on the phone. Like the
 * notices, only the `offline` error uses the copy: if the server refuses
 * it, the old copy is never shown.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @returns {Promise<ChildProgress>} The progress, fresh from the server or from the copy.
 * @throws {ProgressError} If the server refuses it, the data is damaged, or there is no internet and no copy.
 */
export async function getChildProgress(childId) {
  const saved = readSaved();
  try {
    const progress = toProgress(await adapter.getProgressData(childId));
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ ...saved, [childId]: progress }),
    );
    return { progress, offline: false };
  } catch (error) {
    const copy = saved[childId];
    if (error.type === 'offline' && copy) {
      return { progress: copy, offline: true };
    }
    if (error instanceof ProgressError) throw error;
    // A TypeError from `toProgress`: the document on the server is damaged
    throw new ProgressError('unknown', { cause: error });
  }
}

/**
 * Marks one task as done and saves it: on the server and in the copy on the
 * phone. Without internet it fails right away, so the family is not left
 * waiting: Firestore would keep the write until the internet comes back.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {TaskProgress} progress - The progress the screen shows now.
 * @param {ClassTask} task - The task the family marked, e.g. { classId: "g7-c003", state: "pending" }.
 * @returns {Promise<TaskProgress>} The new progress, to draw the path again.
 * @throws {ProgressError} If there is no internet or the server refuses it.
 */
export async function markTaskDone(childId, progress, task) {
  if (!navigator.onLine) throw new ProgressError('offline');
  const next = markDone(progress, task);
  await adapter.saveProgressData(childId, next);
  localStorage.setItem(
    PROGRESS_KEY,
    JSON.stringify({ ...readSaved(), [childId]: next }),
  );
  return next;
}

/**
 * Reads the copies saved on the phone. A damaged copy is dropped: the
 * server gives a new one on the next read.
 * @returns {Record<string, TaskProgress>} The progress of each child, by id; empty if there is none.
 */
function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}');
    /** @type {Record<string, TaskProgress>} */
    const clean = {};
    for (const [childId, data] of Object.entries(saved)) {
      clean[childId] = toProgress(data);
    }
    return clean;
  } catch {
    return {};
  }
}

/**
 * Returns the copy of one child's progress saved on the phone, with no
 * read. For screens opened from the task screen, which just saved it.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @returns {TaskProgress | null} The copy, or `null` if there is none.
 */
export function getSavedProgress(childId) {
  return readSaved()[childId] ?? null;
}

/** Erases the copies from the phone, on logout. */
export function clearProgress() {
  localStorage.removeItem(PROGRESS_KEY);
}
