import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  classPoints,
  classOfPoint,
  cleanReviewedClasses,
  reviewedCount,
  classesBehind,
  classesAhead,
  nextPoints,
  reviewUpTo,
  markWrong,
  markFixed,
  callOrder,
} from '../../public/progress/js/review-state.js';

/** @typedef {import('../../public/progress/js/review-state.js').ReviewClass} ReviewClass */
/** @typedef {import('../../public/progress/js/review-state.js').Review} Review */

/**
 * Three classes: one exercise with two items; one exercise with items and
 * one without; and one class with no exercises loaded yet.
 * @type {ReviewClass[]}
 */
const CLASSES = [
  { id: 'g7-c001', exercises: [{ number: 1, items: ['x', 'y'] }] },
  {
    id: 'g7-c002',
    exercises: [{ number: 2, items: ['x', 'y', 'z'] }, { number: 3 }],
  },
  { id: 'g7-c003' },
];

const POINTS = CLASSES.flatMap(classPoints);

/** @type {Review} */
const NOTHING = { reviewedUpTo: null, wrongExercises: [] };

describe('classPoints', () => {
  test('gives one point per item', () => {
    assert.deepEqual(classPoints(CLASSES[0]), ['g7-c001-e1-a', 'g7-c001-e1-b']);
  });

  test('an exercise without items is one point', () => {
    assert.deepEqual(classPoints(CLASSES[1]), [
      'g7-c002-e2-a',
      'g7-c002-e2-b',
      'g7-c002-e2-c',
      'g7-c002-e3',
    ]);
  });

  test('a class without exercises is one point', () => {
    assert.deepEqual(classPoints(CLASSES[2]), ['g7-c003']);
  });
});

describe('classOfPoint', () => {
  test('gives the class of an item, an exercise or a class', () => {
    assert.equal(classOfPoint('g7-c002-e2-b'), 'g7-c002');
    assert.equal(classOfPoint('g7-c002-e3'), 'g7-c002');
    assert.equal(classOfPoint('g7-c003'), 'g7-c003');
  });
});

describe('reviewedCount', () => {
  test('is 0 with no marker', () => {
    assert.equal(reviewedCount(POINTS, null), 0);
  });

  test('counts up to the marker', () => {
    assert.equal(reviewedCount(POINTS, 'g7-c002-e2-a'), 3);
  });

  test('a marker on a class id means the whole class', () => {
    assert.equal(reviewedCount(POINTS, 'g7-c002'), 6);
  });

  test('fails with a point that does not exist in a given class', () => {
    assert.throws(() => reviewedCount(POINTS, 'g7-c002-e9-a'), TypeError);
  });
});

describe('reviewedCount with lessons the app does not have yet', () => {
  test('a marker after the given classes reviews every point', () => {
    assert.equal(reviewedCount(POINTS, 'g7-c042-e1-a'), POINTS.length);
  });
});

describe('reviewedCount across grades (ADR 0173)', () => {
  const POINTS_8 = ['g8-c001-e1', 'g8-c012-e1', 'g8-c012-e2'];

  test('a marker in an earlier grade reviews none of the points', () => {
    // Class 110 is after class 12, but 7th grade comes before 8th
    assert.equal(reviewedCount(POINTS_8, 'g7-c110-e1'), 0);
  });

  test('a marker in a later grade reviews every point', () => {
    assert.equal(reviewedCount(POINTS_8, 'g9-c001'), POINTS_8.length);
  });

  test('a marker on a missing class of 7th counts the points before it', () => {
    const points = ['g7-c001-e1', ...POINTS_8];
    assert.equal(reviewedCount(points, 'g7-c115'), 1);
  });

  test('a marker in a later class of the same grade reviews every point', () => {
    assert.equal(reviewedCount(POINTS_8, 'g8-c013'), POINTS_8.length);
  });
});

/**
 * Tasks with the given states, as `classTasks` gives them.
 * @param {...import('../../public/progress/js/task-state.js').TaskState} taskStates
 * @returns {import('../../public/progress/js/task-state.js').ClassTask[]}
 */
function tasks(...taskStates) {
  return taskStates.map((state, index) => ({
    classId: `g7-c00${index + 1}`,
    state,
  }));
}

describe('classesBehind', () => {
  test('counts the due classes not fully reviewed', () => {
    assert.equal(
      classesBehind(tasks('reviewed', 'inProgress', 'pending'), 3),
      2,
    );
  });

  test('a class to fix does not count as behind', () => {
    assert.equal(classesBehind(tasks('needsFixing'), 1), 0);
  });

  test('is never below 0 for a student ahead', () => {
    assert.equal(
      classesBehind(tasks('reviewed', 'reviewed', 'reviewed'), 1),
      0,
    );
  });
});

describe('classesAhead', () => {
  test('counts the classes reviewed after the due date', () => {
    assert.equal(
      classesAhead(tasks('reviewed', 'reviewed', 'needsFixing'), 1),
      2,
    );
  });

  test('is 0 for a student behind', () => {
    assert.equal(classesAhead(tasks('reviewed', 'pending'), 2), 0);
  });
});

describe('nextPoints', () => {
  test('gives the points after the marker', () => {
    assert.deepEqual(nextPoints(POINTS, 'g7-c001-e1-b', 2), [
      'g7-c002-e2-a',
      'g7-c002-e2-b',
    ]);
  });

  test('starts at the beginning with no marker', () => {
    assert.deepEqual(nextPoints(POINTS, null, 1), ['g7-c001-e1-a']);
  });

  test('is empty at the end of the grade', () => {
    assert.deepEqual(nextPoints(POINTS, 'g7-c003', 5), []);
  });
});

describe('reviewUpTo', () => {
  test('moves the marker forward and keeps the wrong points', () => {
    const review = {
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    };
    assert.deepEqual(reviewUpTo(review, POINTS, 'g7-c002-e3'), {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: ['g7-c001-e1-a'],
    });
  });

  test('moving it back drops the wrong points after it', () => {
    const review = {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: ['g7-c001-e1-a', 'g7-c002-e2-c'],
    };
    assert.deepEqual(reviewUpTo(review, POINTS, 'g7-c002-e2-a'), {
      reviewedUpTo: 'g7-c002-e2-a',
      wrongExercises: ['g7-c001-e1-a'],
    });
  });

  test('does not change the review it gets', () => {
    const review = { reviewedUpTo: null, wrongExercises: [] };
    reviewUpTo(review, POINTS, 'g7-c001-e1-a');
    assert.deepEqual(review, { reviewedUpTo: null, wrongExercises: [] });
  });
});

describe('markWrong', () => {
  test('adds a reviewed point to the wrong ones', () => {
    const review = { reviewedUpTo: 'g7-c002-e3', wrongExercises: [] };
    assert.deepEqual(markWrong(review, POINTS, 'g7-c001-e1-b'), {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: ['g7-c001-e1-b'],
    });
  });

  test('a point after the marker moves the marker to it', () => {
    assert.deepEqual(markWrong(NOTHING, POINTS, 'g7-c002-e2-b'), {
      reviewedUpTo: 'g7-c002-e2-b',
      wrongExercises: ['g7-c002-e2-b'],
    });
  });

  test('a point already wrong is not added twice', () => {
    const review = {
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    };
    assert.deepEqual(markWrong(review, POINTS, 'g7-c001-e1-a'), review);
  });
});

describe('markFixed', () => {
  test('takes the point out of the wrong ones and keeps the marker', () => {
    const review = {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: ['g7-c001-e1-a', 'g7-c001-e1-b'],
    };
    assert.deepEqual(markFixed(review, 'g7-c001-e1-a'), {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: ['g7-c001-e1-b'],
    });
  });
});

describe('callOrder', () => {
  const students = [
    { id: 'a', name: 'Ana', behind: 1, toFix: 0 },
    { id: 'b', name: 'Beto', behind: 3, toFix: 0 },
    { id: 'c', name: 'Carla', behind: 1, toFix: 2 },
    { id: 'd', name: 'Dani', behind: 5, toFix: 4 },
    { id: 'e', name: 'Álvaro', behind: 1, toFix: 0 },
  ];

  test('most behind first, then most to fix, then by name', () => {
    assert.deepEqual(
      callOrder(students, []).map((student) => student.id),
      ['d', 'b', 'c', 'e', 'a'],
    );
  });

  test('leaves out the absent students', () => {
    assert.deepEqual(
      callOrder(students, ['d', 'c']).map((student) => student.id),
      ['b', 'e', 'a'],
    );
  });
});

describe('cleanReviewedClasses', () => {
  /** Class 1 with two points: "g7-c001-e1" and "g7-c001-e2". */
  const classes = [
    { id: 'g7-c001', exercises: [{ number: 1 }, { number: 2 }] },
  ];

  test('is 0 when nothing is reviewed', () => {
    assert.equal(
      cleanReviewedClasses({ classes, reviewedUpTo: null, wrongExercises: [] }),
      0,
    );
  });

  test('counts every class up to a marker on a class id', () => {
    assert.equal(
      cleanReviewedClasses({
        classes,
        reviewedUpTo: 'g7-c010',
        wrongExercises: [],
      }),
      10,
    );
  });

  test("leaves out the marker's class when the marker is not on its last point", () => {
    assert.equal(
      cleanReviewedClasses({
        classes,
        reviewedUpTo: 'g7-c001-e1',
        wrongExercises: [],
      }),
      0,
    );
    assert.equal(
      cleanReviewedClasses({
        classes,
        reviewedUpTo: 'g7-c001-e2',
        wrongExercises: [],
      }),
      1,
    );
  });

  test('leaves out each class with a wrong item, once', () => {
    assert.equal(
      cleanReviewedClasses({
        classes,
        reviewedUpTo: 'g7-c010',
        wrongExercises: ['g7-c001-e1', 'g7-c001-e2', 'g7-c004'],
      }),
      8,
    );
  });

  test('counts positions in the whole path, so 8th grade comes after the 115 of 7th (ADR 0173)', () => {
    assert.equal(
      cleanReviewedClasses({
        classes: [],
        reviewedUpTo: 'g8-c005',
        wrongExercises: ['g7-c100-e1', 'g8-c002-e1'],
      }),
      118,
    );
  });
});
