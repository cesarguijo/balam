/**
 * @file Firebase progress adapter: fulfills the progress.js contract using
 * Firestore. It only talks to the server; checking the data is the job of
 * `toProgress`.
 *
 * Each student has one document, `progress/{childId}` (ADR 0028):
 * - `groupId` (string): the student's group, e.g. `'7-1'`; the rules let the
 *   teachers of that group read it.
 * - `familyUids` (string[]): the families that can read it.
 * - `name` (string): a copy of the child's name, for the teacher's group
 *   list (ADR 0029). Only the scripts write it.
 * - `createdAt`, `updatedAt` (Timestamp) and `deletedAt` (Timestamp | null):
 *   set by the server (ADR 0030). Every write sets `updatedAt`, so the
 *   teacher's phone downloads only what changed; `deletedAt` takes a student
 *   out of the group lists. Only the scripts set `deletedAt`.
 * - `withdrawnOn` (string | null): last day attended, set by Balam Admin. The
 *   student stays in the lists with a label (ADR 0048).
 * - `markedUpTo` (number): the family marked classes 1 to this one. Only the
 *   family writes it.
 * - `reviewedUpTo` (string | null) and `wrongExercises` (string[]): the
 *   teacher's review, e.g. `'g7-c005-e3-b'` and `['g7-c002-e1-a']`. Only the
 *   teacher writes them.
 * - `notDone` (string[]): classes the teacher saw not done (ADR 0078), e.g.
 *   `['g7-c002']`. Missing if none. Only the teacher writes it.
 * - `masteredClasses` (string[]): classes the student remembered in a weekly
 *   quiz (ADR 0020), e.g. `['g7-c001']`. Only the teacher writes it.
 * - `yearStartMastered` (number): how many classes were mastered at
 *   enrollment (ADR 0032). The scripts and Balam Admin write it.
 *   Enrolling again (`admin/js/re-enroll-adapter.js`, ADR 0049) also writes
 *   the group and the teacher's fields above.
 * - `yearStartReviewed` (number): classes reviewed with nothing wrong at
 *   enrollment, so this year's homework starts from there (ADR 0045). Balam
 *   Admin writes it.
 * - `lastQuizReviewedUpTo` (string | null): the `reviewedUpTo` on the day of
 *   the last weekly quiz (ADR 0033). Only the teacher writes it.
 *
 * Each app writes only its own fields, so a late write never overwrites the
 * other's. It is created empty when the child is enrolled
 * (`scripts/create-family.js`).
 */

import {
  getConnection,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
  arrayRemove,
  arrayUnion,
} from './connection.js';

// Circular import on purpose, like notices-adapter.js: ProgressError is only
// used inside the function, when both modules have finished loading.
import { ProgressError } from '../progress.js';
import { translateProgressError } from './errors.js';

/**
 * Most documents one page of a group query reads. A class in Honduras has
 * around 35 students, so the first download of a group is one page; a
 * bigger download continues in more pages.
 */
const PAGE_SIZE = 60;

/**
 * Reads one student's progress document. One read per child.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @returns {Promise<unknown>} The raw data, checked later by `toProgress`.
 * @throws {ProgressError} If there is no internet or the rules refuse it.
 *   A missing document is refused too: the rules cannot check its
 *   `familyUids`. The scripts create it together with the family.
 */
export async function getProgressData(childId) {
  const { db } = getConnection();
  try {
    const snapshot = await getDoc(doc(db, 'progress', childId));
    return snapshot.data();
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Saves the family's mark: one write, only `markedUpTo` and the server's
 * `updatedAt`, so the teacher's next download brings it (ADR 0030).
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {number} markedUpTo - The new mark, from `markDone`.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function saveMarkedUpTo(childId, markedUpTo) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      markedUpTo,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Turns a Firestore date into milliseconds, which the copy on the phone
 * keeps as they are.
 * @param {{ toMillis: () => number } | null | undefined} value
 * @returns {number | null}
 */
function toMillis(value) {
  return value ? value.toMillis() : null;
}

/**
 * Reads the progress documents of a group changed after a moment (ADR
 * 0030): one read per document, plus one per page even when nothing
 * changed. Deleted students come too, so the phone can take them out. The
 * rules allow it only for a teacher of that group. Without internet a query
 * does not fail: Firestore answers from its memory (`fromCache`), which
 * would look like "nothing changed", so it counts as `offline`.
 * @param {string} groupId - E.g. `'7-1'`.
 * @param {number} since - The newest `updatedAt` the phone has, in milliseconds; 0 for the whole group.
 * @returns {Promise<{ id: string, data: unknown }[]>} Each document's id (the child's id) and data with its dates in milliseconds, checked later by `toStudent`.
 * @throws {ProgressError} If there is no internet or the rules refuse it.
 */
export async function getGroupChanges(groupId, since) {
  // The phone already knows it has no connection: no need to wait
  if (!navigator.onLine) throw new ProgressError('offline');
  const { db } = getConnection();
  const results = [];
  let last = null;
  try {
    do {
      const page = query(
        collection(db, 'progress'),
        where('groupId', '==', groupId),
        where('updatedAt', '>', new Date(since)),
        orderBy('updatedAt'),
        ...(last ? [startAfter(last)] : []),
        limit(PAGE_SIZE),
      );
      const snapshot = await getDocs(page);
      if (snapshot.metadata.fromCache) throw new ProgressError('offline');
      for (const item of snapshot.docs) {
        const data = item.data();
        results.push({
          id: item.id,
          data: {
            ...data,
            createdAt: toMillis(data.createdAt),
            updatedAt: toMillis(data.updatedAt),
            deletedAt: toMillis(data.deletedAt),
          },
        });
      }
      last = snapshot.docs.length === PAGE_SIZE ? snapshot.docs.at(-1) : null;
    } while (last);
  } catch (error) {
    if (error instanceof ProgressError) throw error;
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
  return results;
}

/**
 * Saves the teacher's review of one student: one write, only
 * `reviewedUpTo`, `wrongExercises` and `notDone` (ADR 0028, 0078). Saving the same review
 * twice leaves the same document, so the outbox can retry safely.
 * @param {string} childId - The child's id, e.g. `'child-1'`.
 * @param {import('../../progress/js/review-state.js').Review} review - The marks to save.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If there is no internet or the rules refuse it.
 */
export async function saveReviewData(childId, review) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      reviewedUpTo: review.reviewedUpTo,
      wrongExercises: review.wrongExercises,
      notDone: review.notDone ?? [],
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Saves a student's weekly quiz (ADR 0020, ADR 0032, ADR 0033) in one write,
 * without reading the document first:
 * - adds the classes answered right to `masteredClasses`. `arrayUnion` never
 *   removes a class and never adds one twice, as the rules require;
 * - keeps the student's `reviewedUpTo` of today as `lastQuizReviewedUpTo`,
 *   so the next quiz takes the classes reviewed by now.
 * Saving the same quiz twice leaves the same document, so the outbox can
 * retry safely.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {object} quiz - The result of the quiz.
 * @param {string[]} quiz.masteredClasses - Classes answered right, e.g. `['g7-c001']`; may be empty.
 * @param {string | null} quiz.reviewedUpTo - The student's `reviewedUpTo` on the day of the quiz.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function saveQuizResult(childId, quiz) {
  const { db } = getConnection();
  const changes = {
    lastQuizReviewedUpTo: quiz.reviewedUpTo,
    updatedAt: serverTimestamp(),
  };
  if (quiz.masteredClasses.length > 0) {
    changes.masteredClasses = arrayUnion(...quiz.masteredClasses);
  }
  try {
    await updateDoc(doc(db, 'progress', childId), changes);
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Removes one class the teacher marked as mastered by mistake (ADR 0035),
 * without reading the document first. The class comes back in the next
 * quiz by itself, because it is not mastered any more. Check
 * `canRemoveMasteredClass` first: the rules refuse the same cases.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} classId - The class to remove, e.g. `'g7-c008'`.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function removeMasteredClass(childId, classId) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      masteredClasses: arrayRemove(classId),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Marks a student absent on a day (ADR 0031): adds the date to `absences`
 * without reading the document first.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} day - The day, as `YYYY-MM-DD`.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function saveAbsent(childId, day) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      absences: arrayUnion(day),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}

/**
 * Undoes an absence marked by mistake: removes the date from `absences`.
 * @param {string} childId - The child's id, e.g. `'ana-123'`.
 * @param {string} day - The day, as `YYYY-MM-DD`.
 * @returns {Promise<void>} Fulfills when the server saved it.
 * @throws {ProgressError} If the rules refuse it or something else fails.
 */
export async function savePresent(childId, day) {
  const { db } = getConnection();
  try {
    await updateDoc(doc(db, 'progress', childId), {
      absences: arrayRemove(day),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw new ProgressError(translateProgressError(error.code), {
      cause: error,
    });
  }
}
