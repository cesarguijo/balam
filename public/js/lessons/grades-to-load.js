/**
 * @file Which grades each app has to load (ADR 0173). Pure functions: same
 * input, same output, and they do not touch the screen or Firebase.
 */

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
function gradeOfGroup(groupId) {
  return Number(groupId.split('-')[0]);
}

/**
 * @param {string} classId - E.g. `'g7-c059'`.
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
 * Each child needs every grade from the one of the current class to the one of
 * the group.
 * @param {ChildToLoad[]} children
 * @returns {number[]} E.g. `[7, 8]`.
 */
export function familyGradesToLoad(children) {
  const grades = children.flatMap(({ currentClassId, groupId }) => {
    const groupGrade = gradeOfGroup(groupId);
    const classGrade = currentClassId
      ? gradeOfClass(currentClassId)
      : groupGrade;
    const first = Math.min(classGrade, groupGrade);
    const last = Math.max(classGrade, groupGrade);
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
  });
  return sortedUnique(grades);
}

/**
 * @param {string[]} groupIds - Every group of the teacher, e.g. `['7-1']`.
 * @returns {number[]} E.g. `[7]`.
 */
export function teacherGradesToLoad(groupIds) {
  return sortedUnique(groupIds.map(gradeOfGroup));
}
