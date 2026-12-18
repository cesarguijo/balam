import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { GRADE_7, UNITS_7 } from '../public/js/catalog/grade-7.js';
import { GRADE_8, UNITS_8 } from '../public/js/catalog/grade-8.js';
import { GRADE_9, UNITS_9 } from '../public/js/catalog/grade-9.js';
import { LESSONS_7 } from '../public/js/lessons/grade-7/index.js';
import { LESSONS_8 } from '../public/js/lessons/grade-8/index.js';
import { loadLessons } from '../public/js/lessons/load-lessons.js';
import { CLASSES_PER_GRADE } from '../public/progress/js/year-end.js';

// Classes already moved to lesson files (ADR 0021). The file name gives
// their grade, unit and lesson, so they are added back here.
const moved7 = LESSONS_7.flatMap(({ unit, lesson, classes }) =>
  classes.map((c) => ({ ...c, grade: 7, unit, lesson })),
);

const moved8 = LESSONS_8.flatMap(({ unit, lesson, classes }) =>
  classes.map((c) => ({ ...c, grade: 8, unit, lesson })),
);

/**
 * Builds a class id, for example `classId(7, 42)` → `'g7-c042'`.
 * @param {number} grade - School grade.
 * @param {number} number - Class number in the teacher's guide.
 * @returns {string} The class id.
 */
function classId(grade, number) {
  return `g${grade}-c${String(number).padStart(3, '0')}`;
}

/**
 * Lists the ids the catalog should have, in order. It walks the units and
 * counts every class like the teacher's guide does: first the section classes,
 * then the exercise classes at the end of the unit. Exercise classes not yet
 * in a lesson file are counted but have no id, so they leave a gap.
 * @param {number} grade - School grade.
 * @param {typeof UNITS_7} units - Units of that grade.
 * @param {string[]} present - Ids the catalog has, to know which exercise
 *   classes are already in a lesson file.
 * @returns {string[]} Expected ids, for example `['g7-c001', 'g7-c002', …]`.
 */
function expectedIds(grade, units, present) {
  const ids = [];
  let number = 0;
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      for (const section of lesson.sections) {
        for (let i = 0; i < section.classes; i++) {
          number += 1;
          ids.push(classId(grade, number));
        }
      }
    }
    for (let i = 0; i < unit.exerciseClasses; i++) {
      number += 1;
      const id = classId(grade, number);
      if (present.includes(id)) ids.push(id);
    }
  }
  return ids;
}

/**
 * Adds up the classes of some sections.
 * @param {{ classes: number }[]} sections - Sections of a lesson or unit.
 * @returns {number} Total classes.
 */
function sumClasses(sections) {
  return sections.reduce((total, section) => total + section.classes, 0);
}

const catalogs = [
  { grade: 7, units: UNITS_7, classes: [...moved7, ...GRADE_7] },
  { grade: 8, units: UNITS_8, classes: [...moved8, ...GRADE_8] },
  { grade: 9, units: UNITS_9, classes: GRADE_9 },
];

for (const { grade, units, classes } of catalogs) {
  const totalClasses = CLASSES_PER_GRADE[grade];

  describe(`grade ${grade} catalog`, () => {
    test('lesson files follow the catalog ids, in order, with no gaps', async () => {
      const lessons = await loadLessons([grade]);
      const ids = lessons.flatMap((lesson) => lesson.classes).map((c) => c.id);
      const firstIds = ids.map((_, i) => classId(grade, i + 1));
      assert.deepEqual(ids, firstIds);
    });

    test(`adds up to ${totalClasses} classes, counting exercise classes`, () => {
      const total = units.reduce(
        (sum, unit) =>
          sum +
          sumClasses(unit.lessons.flatMap((lesson) => lesson.sections)) +
          unit.exerciseClasses,
        0,
      );
      assert.equal(total, totalClasses);
    });

    test('ids follow the class numbers of the teacher guide', () => {
      const ids = classes.map((lesson) => lesson.id);
      assert.deepEqual(ids, expectedIds(grade, units, ids));
    });

    test(`every class belongs to grade ${grade}`, () => {
      const wrong = classes.filter((lesson) => lesson.grade !== grade);
      assert.deepEqual(
        wrong.map((lesson) => lesson.id),
        [],
      );
    });

    test('each lesson has as many classes as its sections, numbered from 1', () => {
      for (const unit of units) {
        for (const lesson of unit.lessons) {
          const numbers = classes
            .filter((c) => c.unit === unit.unit && c.lesson === lesson.lesson)
            .map((c) => c.number);
          const expected = Array.from(
            { length: sumClasses(lesson.sections) },
            (_, i) => i + 1,
          );
          assert.deepEqual(
            numbers,
            expected,
            `unit ${unit.unit}, lesson ${lesson.lesson}`,
          );
        }
      }
    });

    test('every class has an objective', () => {
      const missing = classes.filter(
        (lesson) =>
          typeof lesson.objective !== 'string' ||
          lesson.objective.trim() === '',
      );
      assert.deepEqual(
        missing.map((lesson) => lesson.id),
        [],
      );
    });

    test("every class has a book page inside its unit's pages", () => {
      const wrong = classes.filter((lesson) => {
        const unit = units.find((u) => u.unit === lesson.unit);
        return (
          !Number.isInteger(lesson.bookPage) ||
          lesson.bookPage < unit.startPage ||
          lesson.bookPage > unit.endPage
        );
      });
      assert.deepEqual(
        wrong.map((lesson) => lesson.id),
        [],
      );
    });

    test('book pages never go back', () => {
      const wrong = classes.filter(
        (lesson, i) => i > 0 && lesson.bookPage < classes[i - 1].bookPage,
      );
      assert.deepEqual(
        wrong.map((lesson) => lesson.id),
        [],
      );
    });
  });
}

describe('grade 7 lesson files', () => {
  test('every class has an exercises list, even an empty one', () => {
    // The path counts the pieces of each class with exercises.reduce
    const missing = moved7
      .filter((c) => !Array.isArray(c.exercises))
      .map((c) => c.id);
    assert.deepEqual(missing, []);
  });
});
