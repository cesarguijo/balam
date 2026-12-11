import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bookNumber,
  expectedLesson,
  lessonOfClass,
  lessonNumber,
  nextLesson,
  yearEndPosition,
} from '../public/js/lessons.js';

/** @typedef {import('../public/js/lessons.js').Progress} Progress */
/** @typedef {import('../public/js/lessons.js').Lesson} Lesson */
/**
 * Builds a lesson for the tests. Only `id` and `grade` matter here; the other
 * fields get placeholder values.
 * @param {string} id - Lesson id, for example `'g7-c001'`.
 * @param {number} grade - Grade of the lesson.
 * @returns {Lesson} A lesson with placeholder unit, class and page.
 */
function makeLesson(id, grade) {
  return {
    id,
    grade,
    unit: 1,
    lesson: 1,
    number: 1,
    objective: '',
    bookPage: 1,
  };
}

const catalog = [
  makeLesson('g7-c001', 7),
  makeLesson('g7-c115', 7),
  makeLesson('g8-c001', 8),
];
describe('nextLesson', () => {
  /** @type {TestCase<Progress , string | null>[]} */
  const cases = [
    {
      testName: 'starts with the first lesson',
      input: { catalog, lastId: null },
      expectedOutput: 'g7-c001',
    },
    {
      testName: 'moves from 7th to 8th grade',
      input: { catalog, lastId: 'g7-c115' },
      expectedOutput: 'g8-c001',
    },
    {
      testName: 'returns null after the last lesson',
      input: { catalog, lastId: 'g8-c001' },
      expectedOutput: null,
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(nextLesson(input), expectedOutput);
    });
  });
});

/** @typedef {import('../public/js/lessons.js').ExpectedLesson} ExpectedLesson */
describe('expectedLesson', () => {
  const startDate = new Date(2027, 1, 8); // Monday, February 8 (months start at 0)

  /** @type {TestCase<ExpectedLesson, number>[]} */
  const cases = [
    {
      testName: 'counts nothing before the first week ends',
      input: {
        startDate,
        offWeeks: [],
        today: new Date(2027, 1, 12),
        totalLessons: 115,
      },
      expectedOutput: 0,
    },
    {
      testName: 'adds 4 lessons per finished week',
      input: {
        startDate,
        offWeeks: [],
        today: new Date(2027, 1, 22),

        totalLessons: 115,
      },
      expectedOutput: 8,
    },
    {
      testName: 'skips off weeks',
      input: {
        startDate,
        offWeeks: [new Date(2027, 1, 15)],
        today: new Date(2027, 2, 1),

        totalLessons: 115,
      },
      expectedOutput: 8,
    },
    {
      testName: 'counts nothing before classes start',
      input: {
        startDate,
        offWeeks: [],
        today: new Date(2027, 1, 1),

        totalLessons: 115,
      },
      expectedOutput: 0,
    },
    {
      testName: 'skips two off weeks',
      input: {
        startDate,
        offWeeks: [new Date(2027, 1, 15), new Date(2027, 1, 22)],
        today: new Date(2027, 2, 1),

        totalLessons: 115,
      },
      expectedOutput: 4,
    },
    {
      testName: 'keeps finished weeks during an off week',
      input: {
        startDate,
        offWeeks: [new Date(2027, 1, 15)],
        today: new Date(2027, 1, 17),

        totalLessons: 115,
      },
      expectedOutput: 4,
    },
    {
      testName: 'never goes above the lessons of the grade',
      input: {
        startDate,
        offWeeks: [],
        today: new Date(2028, 0, 1),
        totalLessons: 118,
      },
      expectedOutput: 118,
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(expectedLesson(input), expectedOutput);
    });
  });
});

/** @typedef {import('../public/js/lessons.js').GradeProgress} GradeProgress */
describe('expectedLesson for a late student', () => {
  const calendar = {
    startDate: new Date(2027, 1, 8),
    offWeeks: [],
    today: new Date(2027, 2, 8), // 4 finished weeks: 16 lessons
    totalLessons: 115,
  };

  test('counts only the weeks since entering (ADR 0048)', () => {
    const input = { ...calendar, enrolledOn: '2027-02-22' };
    assert.equal(expectedLesson(input), 8);
  });

  test('expects nothing from a student who entered today', () => {
    const input = { ...calendar, enrolledOn: '2027-03-08' };
    assert.equal(expectedLesson(input), 0);
  });
});

describe('lessonNumber', () => {
  /** @type {TestCase<GradeProgress, number>[]} */
  const cases = [
    {
      testName: 'counts nothing when no lesson is done',
      input: { catalog, lastId: null, grade: 7 },
      expectedOutput: 0,
    },
    {
      testName: 'counts nothing when the last lesson is not in the catalog',
      input: { catalog, lastId: 'g7-c999', grade: 7 },
      expectedOutput: 0,
    },
    {
      testName: 'counts the position of the last lesson',
      input: { catalog, lastId: 'g7-c115', grade: 7 },
      expectedOutput: 2,
    },
    {
      testName: 'counts only the lessons of the grade',
      input: { catalog, lastId: 'g8-c001', grade: 7 },
      expectedOutput: 2,
    },
    {
      testName: 'counts nothing when the last lesson is from an earlier grade',
      input: { catalog, lastId: 'g7-c115', grade: 8 },
      expectedOutput: 0,
    },
  ];
  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(lessonNumber(input), expectedOutput);
    });
  });
});

describe('bookNumber', () => {
  test('joins the lesson and the exercise with a dot', () => {
    assert.equal(bookNumber(1, 2), '1.2');
  });

  test('works with numbers of two digits', () => {
    assert.equal(bookNumber(12, 10), '12.10');
  });

  test('the exercises of the unit (lesson 0) have only their number', () => {
    assert.equal(bookNumber(0, 5), '5');
  });
});

describe('lessonOfClass', () => {
  const lessons = [
    { unit: 1, lesson: 1, classes: [{ id: 'g7-c001' }] },
    { unit: 1, lesson: 2, classes: [{ id: 'g7-c009' }] },
    { unit: 2, lesson: 1, classes: [{ id: 'g7-c030' }] },
  ];

  test('gives the lesson that has the class', () => {
    assert.equal(lessonOfClass(lessons, 'g7-c009'), 2);
  });

  test('starts again at 1 in a new unit', () => {
    assert.equal(lessonOfClass(lessons, 'g7-c030'), 1);
  });

  test('gives 0 when no lesson has the class', () => {
    assert.equal(lessonOfClass(lessons, 'g7-c999'), 0);
  });
});

describe('yearEndPosition', () => {
  const cases = [
    {
      testName: 'is the number of lessons of the first grade',
      input: { catalog, grade: 7 },
      expectedOutput: 2,
    },
    {
      testName: 'adds the lessons of the earlier grades',
      input: { catalog, grade: 8 },
      expectedOutput: 3,
    },
    {
      testName: 'is 0 when no lesson is from that grade or an earlier one',
      input: { catalog, grade: 6 },
      expectedOutput: 0,
    },
  ];
  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(yearEndPosition(input), expectedOutput);
    });
  });
});
