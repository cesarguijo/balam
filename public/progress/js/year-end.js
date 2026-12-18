/** @file Where each school year ends in the one path (ADR 0018, ADR 0173). */

/** Classes of each grade, as the Guía del Docente counts them. */
export const CLASSES_PER_GRADE = { 7: 115, 8: 118, 9: 125 };

/**
 * Gives the position of the last class of a grade's year: its classes plus the
 * ones of the grades before it, e.g. 8th grade ends at 115 + 118 = 233.
 * @param {number} grade - 7, 8 or 9.
 * @returns {number}
 */
export function yearEndOfGrade(grade) {
  return Object.entries(CLASSES_PER_GRADE)
    .filter(([each]) => Number(each) <= grade)
    .reduce((total, [, classes]) => total + classes, 0);
}

/**
 * Gives the position of a class in the whole path: the classes of the grades
 * before it plus its number, e.g. `g8-c005` is 115 + 5 = 120.
 * @param {string} pointId - A class or one of its points, e.g. "g8-c005-e1-b".
 * @returns {number}
 */
export function pathPositionOf(pointId) {
  const [gradePart, classPart] = pointId.split('-');
  const grade = Number(gradePart.slice(1));
  return yearEndOfGrade(grade - 1) + Number(classPart.slice(1));
}

/**
 * Keeps the classes up to a position of the path. The position comes from each
 * id, not from the place in the list: a grade may not have all its lessons yet.
 * @template {{ id: string }} T
 * @param {T[]} classes - In teaching order.
 * @param {number} position - Position in the whole path, e.g. 116.
 * @returns {T[]}
 */
export function classesUpTo(classes, position) {
  return classes.filter(({ id }) => pathPositionOf(id) <= position);
}

/**
 * Gives the ids of every class before one, in teaching order, also of the ones
 * with no lesson yet.
 * @param {string} classId - A class of the path, e.g. "g8-c001".
 * @returns {string[]} E.g. `g7-c001` to `g7-c115`.
 */
export function classIdsBeforeClass(classId) {
  const [gradePart, classPart] = classId.split('-');
  const sameGrade = Array.from(
    { length: Number(classPart.slice(1)) - 1 },
    (_, i) => `${gradePart}-c${String(i + 1).padStart(3, '0')}`,
  );
  return [...classIdsBefore(Number(gradePart.slice(1))), ...sameGrade];
}

/**
 * Gives the ids of every class before a grade, in teaching order. A student
 * enrolled straight into that grade knows them (ADR 0049). The ids come from
 * the counts, so no lesson has to be loaded.
 * @param {number} grade - The student's grade.
 * @returns {string[]} E.g. for 8: `g7-c001` to `g7-c115`. Empty for 7.º and
 *   for a grade without a Balam path (5.º, 10.º…).
 */
export function classIdsBefore(grade) {
  if (!(grade in CLASSES_PER_GRADE)) return [];
  return Object.entries(CLASSES_PER_GRADE)
    .filter(([each]) => Number(each) < grade)
    .flatMap(([each, classes]) =>
      Array.from(
        { length: classes },
        (_, i) => `g${each}-c${String(i + 1).padStart(3, '0')}`,
      ),
    );
}
