/**
 * @file The copy of a group on the teacher's phone and how a download of
 * changes updates it (ADR 0030). Like the notices, the phone asks only for
 * the documents whose `updatedAt` is newer than the newest one it has seen,
 * and a document with `deletedAt` takes the student out. Pure, tested in Node.
 */

/** @typedef {import('./to-student.js').Student} Student */

/**
 * The copy of one group.
 * @typedef {object} GroupCopy
 * @property {Student[]} students - The students in the group.
 * @property {number} syncedUpTo - The newest `updatedAt` downloaded, in milliseconds; 0 before the first download.
 */

/**
 * Puts a download of changes into a group's copy: a changed student
 * replaces the old one, a new one is added, a deleted one leaves. The
 * newest `updatedAt` seen is kept, even a deleted student's, so the next
 * download does not bring the same changes again.
 * @param {GroupCopy | null} copy - The copy now, or `null` before the first download.
 * @param {Student[]} changes - The documents downloaded, deleted ones included.
 * @returns {GroupCopy} A new copy.
 */
export function mergeChanges(copy, changes) {
  const byId = new Map((copy?.students ?? []).map((item) => [item.id, item]));
  for (const student of changes) {
    if (student.deletedAt === null) byId.set(student.id, student);
    else byId.delete(student.id);
  }
  return {
    students: [...byId.values()],
    syncedUpTo: Math.max(
      copy?.syncedUpTo ?? 0,
      ...changes.map((student) => student.updatedAt),
    ),
  };
}
