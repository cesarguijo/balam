/**
 * @file Student converter for the teacher's group list (ADR 0028, ADR 0029,
 * ADR 0030): turns one progress document into a Student with its name, its
 * progress and the dates the sync needs. It is pure (it does not import
 * Firebase or use the browser) so it can be tested in Node.
 */

import {
  assertInteger,
  assertObject,
  assertText,
  assertTextItems,
} from '../../js/utils.js';
import { toProgress } from '../../progress/js/to-progress.js';

/** @typedef {import('../../progress/js/task-state.js').TaskProgress} TaskProgress */

/**
 * A student as the teacher's screens use it.
 * @typedef {object} Student
 * @property {string} id - The child's id, e.g. `'child-1'`.
 * @property {string} name - E.g. `'Ana'`.
 * @property {string} groupId - E.g. `'7-1'`.
 * @property {TaskProgress} progress - The family's mark, the teacher's review and the quiz results (ADR 0032, ADR 0033).
 * @property {string[]} absences - Days the student was absent, as `YYYY-MM-DD`.
 * @property {string | null} [lastQuizReviewedUpTo] - `reviewedUpTo` on the day of the last quiz (ADR 0033); `null` before the first one.
 * @property {number} updatedAt - Last change on the server, in milliseconds (ADR 0030).
 * @property {number | null} deletedAt - When the student was taken out, in milliseconds; `null` while they are in the group.
 * @property {string | null} [withdrawnOn] - Last day attended, as `YYYY-MM-DD`; `null` while they are here (ADR 0048). Copies saved before have none.
 */

/**
 * Turns a progress document of unknown shape into a Student, or fails. The
 * adapter gives the dates as milliseconds, which the copy on the phone keeps
 * as they are.
 * @param {string} id - The document id, which is the child's id.
 * @param {unknown} data - The document's data, with its dates in milliseconds.
 * @returns {Student}
 * @throws {TypeError} If the data has no name, no groupId, no updatedAt, a bad deletedAt or a bad progress.
 */
export function toStudent(id, data) {
  assertObject(data, `The progress of ${id} is not an object`);
  assertText(data.name, `The progress of ${id} has no text name`);
  assertText(data.groupId, `The progress of ${id} has no text groupId`);
  assertInteger(data.updatedAt, `The progress of ${id} has no updatedAt`);

  const deletedAt = data.deletedAt ?? null;
  if (deletedAt !== null) {
    assertInteger(deletedAt, `The progress of ${id} has a bad deletedAt`);
  }
  const withdrawnOn = data.withdrawnOn ?? null;
  if (withdrawnOn !== null) {
    assertText(withdrawnOn, `The progress of ${id} has a bad withdrawnOn`);
  }
  const absences = data.absences ?? [];
  // A non-list fails too: assertTextItems throws for it
  if (!Array.isArray(absences) || absences.length > 0) {
    assertTextItems(absences, `The progress of ${id} has a bad absences`);
  }
  const lastQuizReviewedUpTo = data.lastQuizReviewedUpTo ?? null;
  if (lastQuizReviewedUpTo !== null) {
    assertText(
      lastQuizReviewedUpTo,
      `The progress of ${id} has a bad lastQuizReviewedUpTo`,
    );
  }
  return {
    id,
    name: data.name,
    groupId: data.groupId,
    progress: toProgress(data),
    absences,
    lastQuizReviewedUpTo,
    updatedAt: data.updatedAt,
    deletedAt,
    withdrawnOn,
  };
}
