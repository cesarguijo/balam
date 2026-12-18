/**
 * @file Which grades each app has to load (ADR 0173). Pure functions: same
 * input, same output, and they do not touch the screen or Firebase.
 */

import { classOfPoint } from '../../progress/js/review-state.js';
import { pathPositionOf, yearEndOfGrade } from '../../progress/js/year-end.js';

/**
 * A child of the family.
 * @typedef {object} ChildToLoad
 * @property {string | null} currentClassId - Class the child is working on,
 *   e.g. `'g7-c059'`, or `null` if unknown.
 * @property {string} groupId - E.g. `'8-1'`.
 */

/**
 * @param {string} groupId - E.g. `'8-1'`.
 * @returns {number} The grade, e.g. `8`.
 */
export function gradeOfGroup(groupId) {
  return Number(groupId.split('-')[0]);
}

/**
 * @param {string} classId - A class or one of its points, e.g. `'g7-c059'`.
 * @returns {number} The grade, e.g. `7`.
 */
function gradeOfClass(classId) {
  return Number(classId.slice(1, classId.indexOf('-')));
}

/**
 * @param {number[]} grades - In any order, maybe repeated.
 * @returns {number[]} Sorted, each grade once.
 */
function sortedUnique(grades) {
  return [...new Set(grades)].sort((a, b) => a - b);
}

/**
 * @param {number} a - A grade, e.g. `9`.
 * @param {number} b - Another grade, e.g. `7`.
 * @returns {number[]} Every grade between them, e.g. `[7, 8, 9]`.
 */
function gradesBetween(a, b) {
  const first = Math.min(a, b);
  const last = Math.max(a, b);
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

/**
 * The grade whose path the child is on now. A class at the end of its grade
 * belongs to the next one: when a child finishes 7th grade the path changes to
 * 8th. The app loads one grade at a time (ADR 0173).
 * @param {string} classOrPoint - E.g. `'g7-c059'` or `'g7-c115-e2-b'`.
 * @returns {number} E.g. `7`, or `8` right after `g7-c115`.
 */
export function gradeOfFrontier(classOrPoint) {
  const classId = classOfPoint(classOrPoint);
  const grade = gradeOfClass(classId);
  const isLastOfGrade = pathPositionOf(classId) === yearEndOfGrade(grade);
  return isLastOfGrade ? Math.min(grade + 1, 9) : grade;
}

/**
 * Each child loads only the grade of their path now (ADR 0173). A child with
 * no current class loads the grade of their group.
 * @param {ChildToLoad[]} children
 * @returns {number[]} E.g. `[7]`.
 */
export function familyGradesToLoad(children) {
  const grades = children.map(({ currentClassId, groupId }) =>
    currentClassId ? gradeOfFrontier(currentClassId) : gradeOfGroup(groupId),
  );
  return sortedUnique(grades);
}

/**
 * Balam Admin, one group on screen: the grade of the group and the grades of
 * its students' markers. Luis, in 8-1 and still on 7th grade, adds 7.
 * @param {string} groupId - E.g. `'8-1'`.
 * @param {(string | null)[]} markers - Each student's `reviewedUpTo`.
 * @returns {number[]} E.g. `[7, 8]`.
 */
export function groupGradesToLoad(groupId, markers) {
  // `null` stands for the group itself, so a group with no students loads its grade
  const children = [null, ...markers].map((currentClassId) => ({
    currentClassId,
    groupId,
  }));
  return familyGradesToLoad(children);
}

/**
 * Balam Admin, re-enrolling one student: from the grade of the marker to the
 * grade after the last group, so the admin can choose a class of the new
 * year. 9th grade is the last one.
 * @param {{ groupId: string, reviewedUpTo: string | null }} record - The
 *   last group, e.g. `'7-1'`, and the teacher's marker.
 * @returns {number[]} E.g. `[7, 8]`.
 */
export function reEnrollGradesToLoad({ groupId, reviewedUpTo }) {
  const groupGrade = gradeOfGroup(groupId);
  const nextGrade = Math.min(groupGrade + 1, 9);
  const markerGrade = reviewedUpTo ? gradeOfClass(reviewedUpTo) : groupGrade;
  return sortedUnique([
    ...gradesBetween(markerGrade, groupGrade),
    ...gradesBetween(groupGrade, nextGrade),
  ]);
}

/**
 * Finds the earliest class the path has to show: the class of the last
 * reviewed point, of a wrong point or of a class not done (ADR 0028). The
 * ids sort as text because the grade has one digit and the class three.
 * Right after the last reviewed class of a grade this gives that grade, one
 * more than needed: a small download, and the path still opens.
 * @param {{ reviewedUpTo: string | null, wrongExercises: string[], notDone?: string[] } | null} progress
 *   The child's progress, or `null` if the phone has none.
 * @returns {string | null} E.g. `'g7-c059'`; `null` when nothing is reviewed.
 */
export function earliestOpenClass(progress) {
  if (!progress) return null;
  const points = [
    progress.reviewedUpTo,
    ...progress.wrongExercises,
    ...(progress.notDone ?? []),
  ].filter((point) => point !== null);
  return points.map(classOfPoint).sort()[0] ?? null;
}

/**
 * Teachers, one group on screen: its grade, and the earlier ones only if a
 * student is still working there. Luis, in 8-1 and still on 7th grade, adds 7.
 * The grades have no gaps, so positions in the path can be counted.
 * @param {string} groupId - E.g. `'8-1'`.
 * @param {Parameters<typeof earliestOpenClass>[0][]} progresses - Of each
 *   student of the group.
 * @returns {number[]} E.g. `[7, 8]`.
 */
export function teacherGroupGradesToLoad(groupId, progresses) {
  const open = progresses.map(earliestOpenClass);
  const [first] = groupGradesToLoad(groupId, open);
  return gradesBetween(first, gradeOfGroup(groupId));
}
