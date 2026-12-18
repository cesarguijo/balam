import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  canMarkDone,
  oldestPendingTask,
  tasksToFix,
  classTasks,
  countDoneClasses,
  markDone,
  findToFix,
} from '../../public/progress/js/task-state.js';

/** @typedef {import('../../public/progress/js/task-state.js').ClassTask} ClassTask */
/** @typedef {import('../../public/progress/js/task-state.js').TaskProgress} TaskProgress */
/** @typedef {import('../../public/progress/js/review-state.js').ReviewClass} ReviewClass */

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

/**
 * A progress with nothing done, plus the given fields.
 * @param {Partial<TaskProgress>} fields
 * @returns {TaskProgress}
 */
function progressWith(fields) {
  return { markedUpTo: 0, reviewedUpTo: null, wrongExercises: [], ...fields };
}

/**
 * The states of the tasks, to compare them in one line.
 * @param {Partial<TaskProgress>} fields - The progress fields.
 * @param {number} expected - Classes due by today.
 * @returns {string[]}
 */
function states(fields, expected) {
  return classTasks({
    classes: CLASSES,
    progress: progressWith(fields),
    expected,
  }).map((task) => task.state);
}

describe('classTasks', () => {
  test('nothing reviewed or marked: the due classes are pending', () => {
    assert.deepEqual(
      classTasks({ classes: CLASSES, progress: progressWith({}), expected: 2 }),
      [
        { classId: 'g7-c001', state: 'pending' },
        { classId: 'g7-c002', state: 'pending' },
      ],
    );
  });

  test('a class the family marked and the teacher did not is notReviewed', () => {
    assert.deepEqual(states({ markedUpTo: 1 }, 2), ['notReviewed', 'pending']);
  });

  test('a class half reviewed and not marked by the family is inProgress', () => {
    assert.deepEqual(states({ reviewedUpTo: 'g7-c002-e2-b' }, 2), [
      'reviewed',
      'inProgress',
    ]);
  });

  test('a class half reviewed that the family marked is notReviewed', () => {
    assert.deepEqual(
      states({ markedUpTo: 2, reviewedUpTo: 'g7-c002-e2-b' }, 2),
      ['reviewed', 'notReviewed'],
    );
  });

  test('the teacher can review a class the family never marked', () => {
    assert.deepEqual(states({ reviewedUpTo: 'g7-c002-e3' }, 2), [
      'reviewed',
      'reviewed',
    ]);
  });

  test('a class to fix can sit behind the class the student is on', () => {
    assert.deepEqual(
      states(
        { reviewedUpTo: 'g7-c002-e3', wrongExercises: ['g7-c001-e1-a'] },
        3,
      ),
      ['needsFixing', 'reviewed', 'pending'],
    );
  });

  test('a student ahead shows the classes reviewed after the due date', () => {
    assert.deepEqual(states({ reviewedUpTo: 'g7-c003' }, 1), [
      'reviewed',
      'reviewed',
      'reviewed',
    ]);
  });

  test('a mark in a lesson the app does not have yet reviews every class', () => {
    assert.deepEqual(states({ reviewedUpTo: 'g7-c042-e1-a' }, 3), [
      'reviewed',
      'reviewed',
      'reviewed',
    ]);
  });

  test('shows the classes the family marked ahead of the date', () => {
    assert.equal(states({ markedUpTo: 3 }, 1).length, 3);
  });
});

describe('classTasks with classes that start later in the path', () => {
  // The same classes, as the first three of 8th grade: 115 classes come before
  const classes = CLASSES.map((lessonClass) => ({
    ...lessonClass,
    id: lessonClass.id.replace('g7', 'g8'),
  }));

  /**
   * @param {Partial<TaskProgress>} fields
   * @param {number} expected - Position in the whole path, e.g. 116.
   */
  const statesFrom = (fields, expected) =>
    classTasks({
      classes,
      progress: progressWith(fields),
      expected,
    }).map((task) => task.state);

  test('the expected position counts the classes before', () => {
    // 116 is the first class of the list
    assert.deepEqual(statesFrom({}, 116), ['pending']);
  });

  test('markedUpTo is a position in the whole path', () => {
    assert.deepEqual(statesFrom({ markedUpTo: 116 }, 117), [
      'notReviewed',
      'pending',
    ]);
  });

  test('a mark before the list does not mark its classes', () => {
    // Marked in 7th grade only: nothing of the list is marked
    assert.deepEqual(statesFrom({ markedUpTo: 60 }, 116), ['pending']);
  });

  test('a position before the list shows no task', () => {
    assert.deepEqual(statesFrom({}, 0), []);
  });
});

describe('classTasks with a grade that is not complete', () => {
  // g7-c002 to g7-c115 have no lesson, as if only one class of 7th was loaded
  const classes = [
    { ...CLASSES[0], id: 'g7-c001' },
    { ...CLASSES[0], id: 'g8-c001' },
  ];
  const shown = (/** @type {Partial<TaskProgress>} */ fields, expected) =>
    classTasks({ classes, progress: progressWith(fields), expected }).map(
      (task) => task.state,
    );

  test('a class of 8th is at its position, not at its place in the list', () => {
    assert.deepEqual(shown({}, 2), ['pending']);
    assert.deepEqual(shown({}, 116), ['pending', 'pending']);
  });

  test('markedUpTo does not mark a class after the gap', () => {
    assert.deepEqual(shown({ markedUpTo: 115 }, 116), [
      'notReviewed',
      'pending',
    ]);
  });
});

describe('oldestPendingTask', () => {
  test('gives the first pending class', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'pending' },
      { classId: 'g7-c003', state: 'pending' },
    ];
    assert.equal(oldestPendingTask(tasks)?.classId, 'g7-c002');
  });

  test('a class half reviewed in class counts as pending', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'inProgress' },
    ];
    assert.equal(oldestPendingTask(tasks)?.classId, 'g7-c002');
  });

  test('a class to fix does not stop the family', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'needsFixing' },
      { classId: 'g7-c002', state: 'pending' },
    ];
    assert.equal(oldestPendingTask(tasks)?.classId, 'g7-c002');
  });

  test('gives null when the child is up to date', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'needsFixing' },
      { classId: 'g7-c002', state: 'reviewed' },
      { classId: 'g7-c003', state: 'notReviewed' },
    ];
    assert.equal(oldestPendingTask(tasks), null);
  });
});

describe('tasksToFix', () => {
  test('gives the classes to fix, in order', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'needsFixing' },
      { classId: 'g7-c002', state: 'reviewed' },
      { classId: 'g7-c003', state: 'needsFixing' },
    ];
    assert.deepEqual(tasksToFix(tasks), [tasks[0], tasks[2]]);
  });
});

describe('countDoneClasses', () => {
  test('is 0 when the student has not done any task', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'inProgress' },
      { classId: 'g7-c002', state: 'pending' },
    ];
    assert.equal(countDoneClasses(tasks), 0);
  });

  test('counts the done classes, reviewed or not, or with something to fix', () => {
    /** @type {ClassTask[]} */
    const tasks = [
      { classId: 'g7-c001', state: 'reviewed' },
      { classId: 'g7-c002', state: 'needsFixing' },
      { classId: 'g7-c003', state: 'notReviewed' },
      { classId: 'g7-c004', state: 'pending' },
    ];
    assert.equal(countDoneClasses(tasks), 3);
  });
});

describe('markDone', () => {
  test('moves markedUpTo to the class the family marked', () => {
    assert.deepEqual(markDone(progressWith({ markedUpTo: 2 }), 3), {
      markedUpTo: 3,
      reviewedUpTo: null,
      wrongExercises: [],
    });
  });

  test('may jump over classes the teacher already reviewed', () => {
    const progress = progressWith({ markedUpTo: 1, reviewedUpTo: 'g7-c003' });
    assert.equal(markDone(progress, 4).markedUpTo, 4);
  });

  test("keeps the teacher's marks", () => {
    const progress = progressWith({
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    });
    const result = markDone(progress, 2);
    assert.equal(result.reviewedUpTo, 'g7-c001-e1-b');
    assert.deepEqual(result.wrongExercises, ['g7-c001-e1-a']);
  });

  test('a class at or before the mark leaves the progress the same', () => {
    const progress = progressWith({ markedUpTo: 3 });
    assert.equal(markDone(progress, 2), progress);
    assert.equal(markDone(progress, 3), progress);
  });

  test('does not change the progress it gets', () => {
    const progress = progressWith({});
    markDone(progress, 1);
    assert.deepEqual(progress, progressWith({}));
  });
});

describe('findToFix', () => {
  const first = { number: 1, items: ['a', 'b', 'c', 'd'] };
  const second = { number: 2 };
  const lessonClass = { id: 'g7-c003', exercises: [first, second] };

  test('gives the wrong items of an exercise', () => {
    assert.deepEqual(findToFix(lessonClass, ['g7-c003-e1-b', 'g7-c003-e1-d']), [
      { exercise: first, items: [1, 3] },
    ]);
  });

  test('gives a whole exercise when it has no items', () => {
    assert.deepEqual(findToFix(lessonClass, ['g7-c003-e2']), [
      { exercise: second, items: [] },
    ]);
  });

  test('ignores the entries of other classes', () => {
    assert.deepEqual(
      findToFix(lessonClass, ['g7-c002-e1-b', 'g7-c013-e2']),
      [],
    );
  });

  test('gives an empty list when nothing went wrong', () => {
    assert.deepEqual(findToFix(lessonClass, []), []);
  });
});

describe('canMarkDone', () => {
  /** @type {ClassTask[]} */
  const tasks = [
    { classId: 'g7-c001', state: 'needsFixing' },
    { classId: 'g7-c002', state: 'notReviewed' },
    { classId: 'g7-c003', state: 'pending' },
    { classId: 'g7-c004', state: 'pending' },
  ];

  test('is true for the oldest pending class', () => {
    assert.equal(canMarkDone(tasks, 'g7-c003'), true);
  });

  test('is false for earlier classes and for later pending ones', () => {
    assert.equal(canMarkDone(tasks, 'g7-c001'), false);
    assert.equal(canMarkDone(tasks, 'g7-c002'), false);
    assert.equal(canMarkDone(tasks, 'g7-c004'), false);
  });

  test('is false when the child is up to date', () => {
    assert.equal(canMarkDone(tasks.slice(0, 2), 'g7-c002'), false);
  });
});

describe('a class to fix that is only half reviewed', () => {
  // Item a) of class 1 is wrong; the teacher has not reached item b)
  const half = progressWith({
    reviewedUpTo: 'g7-c001-e1-a',
    wrongExercises: ['g7-c001-e1-a'],
  });
  const tasksOf = (progress) =>
    classTasks({ classes: CLASSES, progress, expected: 1 });

  test('is still the task to do now', () => {
    assert.equal(oldestPendingTask(tasksOf(half))?.classId, 'g7-c001');
    assert.equal(countDoneClasses(tasksOf(half)), 0);
  });

  test('is only to fix once the family marks it', () => {
    const marked = tasksOf({ ...half, markedUpTo: 1 });
    assert.equal(oldestPendingTask(marked), null);
    assert.equal(marked[0].state, 'needsFixing');
  });
});
