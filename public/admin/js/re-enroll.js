/**
 * @file Pure logic to enroll a student again each school year (ADR 0049):
 * what the form suggests and what saving it changes. It does not know
 * Firebase or the screen.
 */

import {
  classOfPoint,
  classPoints,
  cleanReviewedClasses,
} from '../../progress/js/review-state.js';
import { schoolYearOf, toGroupId } from './enroll.js';
import { classIdsBeforeClass } from '../../progress/js/year-end.js';

/** @typedef {import('../../progress/js/review-state.js').ReviewClass} ReviewClass */

/**
 * The part of `progress` that a later first class changes.
 * @typedef {object} MathProgress
 * @property {string | null} reviewedUpTo - The teacher's marker, e.g. `'g7-c058'`.
 * @property {string[]} wrongExercises - Points to fix, e.g. `['g7-c003-e1-b']`.
 * @property {string[]} [notDone] - Classes not done (ADR 0078), e.g. `['g7-c002']`.
 * @property {string[]} masteredClasses - e.g. `['g7-c001']`.
 */

/**
 * A family's children and the groups whose notices it reads.
 * @typedef {object} Family
 * @property {{ id: string, name: string, grade: number, groupId: string }[]} children
 * @property {string[]} groupIds
 */

/**
 * Tells if there is nothing to enroll: the student already is in that school
 * year. Saving again would restart their year. A withdrawn student can enroll
 * again to come back.
 * @param {{ schoolYear: number | null, withdrawnOn: string | null }} last - The last enrollment.
 * @param {number} newYear - The school year to enroll in, e.g. `2028`.
 * @returns {boolean}
 */
export function isEnrolled(last, newYear) {
  return last.schoolYear === newYear && last.withdrawnOn === null;
}

/**
 * Suggests the next grade, in the same section, if the last enrollment was
 * the year before. Otherwise the admin chooses.
 * @param {{ groupId: string, schoolYear: number | null }} last - The last enrollment; `schoolYear` is `null` in old records.
 * @param {number} newYear - The school year to enroll in, e.g. `2028`.
 * @returns {{ grade: number, section: number } | null} `null` if there is nothing to suggest.
 */
export function suggestGroup(last, newYear) {
  if (last.schoolYear !== newYear - 1) return null;
  const [grade, section] = last.groupId.split('-').map(Number);
  // 9.º is the last grade in Balam
  if (grade >= 9) return null;
  return { grade: grade + 1, section };
}

/**
 * Finds the class where the student stopped: the first one the teacher has
 * not fully reviewed.
 * @param {ReviewClass[]} classes - Every class of every grade, in teaching order.
 * @param {string | null} reviewedUpTo - The teacher's marker.
 * @returns {string | null} e.g. `'g7-c059'`, or `null` if every class is reviewed.
 * @throws {TypeError} If the marker's class is not in `classes`.
 */
export function suggestFirstClass(classes, reviewedUpTo) {
  if (reviewedUpTo === null) return classes[0].id;
  const classId = classOfPoint(reviewedUpTo);
  // A class with no lesson yet: the first one after it
  const isMissing = !classes.some((each) => each.id === classId);
  if (isMissing && classIdsBeforeClass(classes.at(-1).id).includes(classId)) {
    return classes.find((each) => each.id > classId).id;
  }
  const index = positionOf(classes, classId);
  const current = classes[index];
  // A marker on a class id means the whole class
  const isWhole =
    reviewedUpTo === current.id || reviewedUpTo === classPoints(current).at(-1);
  if (!isWhole) return current.id;
  return classes[index + 1]?.id ?? null;
}

/**
 * The classes the admin can choose as the first one: the suggested one and
 * those after it.
 * @template {ReviewClass} T
 * @param {T[]} classes - Every class of every grade, in teaching order.
 * @param {string | null} reviewedUpTo - The teacher's marker.
 * @returns {T[]} The first one is the suggested one; empty if every class is reviewed.
 * @throws {TypeError} If the marker's class is not in `classes`.
 */
export function firstClassChoices(classes, reviewedUpTo) {
  const suggested = suggestFirstClass(classes, reviewedUpTo);
  if (suggested === null) return [];
  return classes.slice(positionOf(classes, suggested));
}

/**
 * Starts the student's year at a class. A class later than the suggested one
 * counts every class before it as already known: mastered, reviewed and with
 * nothing to fix. The suggested class changes no marks.
 * @param {MathProgress} progress - It is not changed.
 * @param {ReviewClass[]} classes - Every class of every grade, in teaching order.
 * @param {string | null} firstClass - The class the admin chose, or `null` to keep the suggested one.
 * @returns {MathProgress & { yearStartMastered: number, yearStartReviewed: number }}
 * @throws {TypeError} If the class does not exist.
 * @throws {RangeError} If the class is before the suggested one.
 */
export function startYearAt(progress, classes, firstClass) {
  const suggested = suggestFirstClass(classes, progress.reviewedUpTo);
  const marks = {
    reviewedUpTo: progress.reviewedUpTo,
    wrongExercises: [...progress.wrongExercises],
    masteredClasses: [...progress.masteredClasses],
    ...(progress.notDone && { notDone: [...progress.notDone] }),
  };
  if (firstClass !== null && firstClass !== suggested) {
    const start = positionOf(classes, firstClass);
    if (suggested === null || start < positionOf(classes, suggested)) {
      throw new RangeError(`${firstClass} is before where the student stopped`);
    }
    const known = classIdsBeforeClass(firstClass);
    marks.reviewedUpTo = known.at(-1);
    marks.wrongExercises = marks.wrongExercises.filter(
      (point) => !known.includes(classOfPoint(point)),
    );
    if (marks.notDone) {
      marks.notDone = marks.notDone.filter((id) => !known.includes(id));
    }
    // The Set drops the repeated ones
    marks.masteredClasses = [...new Set([...marks.masteredClasses, ...known])];
  }
  return {
    ...marks,
    yearStartMastered: marks.masteredClasses.length,
    // Homework starts from here: reviewed classes are not always mastered
    yearStartReviewed: cleanReviewedClasses({ classes, ...marks }),
  };
}

/**
 * Finds a class in the list.
 * @param {ReviewClass[]} classes
 * @param {string} classId - e.g. `'g7-c003'`.
 * @returns {number} Its position, from 0.
 * @throws {TypeError} If it is not there.
 */
function positionOf(classes, classId) {
  const index = classes.findIndex(({ id }) => id === classId);
  if (index === -1) throw new TypeError(`There is no class ${classId}`);
  return index;
}

/**
 * Moves a child to a new group inside the family. The old group leaves
 * `groupIds`, unless a sibling is also in it. Siblings' groups are not added:
 * a sibling may not be enrolled yet.
 * @param {Family} family - It is not changed.
 * @param {string} childId
 * @param {number} grade - The new grade.
 * @param {string} groupId - The new group, e.g. `'8-1'`.
 * @returns {{ children: Family['children'], groupIds: string[] }}
 * @throws {TypeError} If the child is not in the family.
 */
export function moveChild(family, childId, grade, groupId) {
  const child = family.children.find(({ id }) => id === childId);
  if (!child) throw new TypeError(`The family has no child ${childId}`);
  const shared = family.children.some(
    (other) => other.id !== childId && other.groupId === child.groupId,
  );
  const kept = family.groupIds.filter((id) => shared || id !== child.groupId);
  return {
    children: family.children.map((other) =>
      other.id === childId ? { ...other, grade, groupId } : other,
    ),
    groupIds: [...new Set([...kept, groupId])],
  };
}

/**
 * Builds what enrolling a student again changes in each document. The
 * adapter adds `updatedAt` with the server's time.
 * @param {object} input
 * @param {string} input.studentId
 * @param {{ grade: number, section: number, enrolledOn: string }} input.placement - From `checkPlacement`.
 * @param {string | null} input.firstClass - The class the admin chose, or `null` to keep the suggested one.
 * @param {MathProgress} input.progress
 * @param {Family | null} input.family - `null` if the student has no account.
 * @param {ReviewClass[]} input.classes - Every class of every grade, in teaching order.
 * @param {string} input.lastDay - Last day of the school year, as `YYYY-MM-DD`.
 */
export function toReEnrollUpdates({
  studentId,
  placement,
  firstClass,
  progress,
  family,
  classes,
  lastDay,
}) {
  const { grade, section, enrolledOn } = placement;
  const groupId = toGroupId(grade, section);
  const enrollment = { groupId, enrolledOn, withdrawnOn: null };
  return {
    studentUpdate: {
      ...enrollment,
      schoolYear: schoolYearOf(enrolledOn, lastDay),
    },
    progressUpdate: {
      ...enrollment,
      ...startYearAt(progress, classes, firstClass),
    },
    familyUpdate: family ? moveChild(family, studentId, grade, groupId) : null,
  };
}
