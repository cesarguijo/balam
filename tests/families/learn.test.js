import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bubbleKind,
  countDone,
  currentStep,
  isPracticed,
  learnKind,
  learnedPieces,
  inReviewOrder,
  reviewOrder,
  updateMistakes,
  learnSteps,
  nextPart,
  practiceId,
  pathState,
  reviewedExercises,
  ringCount,
  ringPieces,
  wrongPieces,
} from '../../public/families/js/learn.js';

const lessonClass = {
  id: 'g7-c002',
  exercises: [2, 3, 4].map((number) => ({ number, items: ['x', 'y'] })),
};
const steps = learnSteps(lessonClass, 'learn', []);

describe('learnKind', () => {
  test('is learn only on the task to do now', () => {
    assert.equal(learnKind('pending', true), 'learn');
    assert.equal(learnKind('inProgress', true), 'learn');
    assert.equal(learnKind('pending', false), 'review');
  });

  test('is review on the classes already done', () => {
    assert.equal(learnKind('notReviewed', false), 'review');
    assert.equal(learnKind('mastered', false), 'review');
  });

  test('is fix when the teacher marked something wrong', () => {
    assert.equal(learnKind('needsFixing', false), 'fix');
  });

  test('is learn on a half reviewed class with something wrong', () => {
    assert.equal(learnKind('needsFixing', true), 'learn');
  });
});

describe('learnSteps', () => {
  test('gives every exercise of the class', () => {
    assert.deepEqual(
      steps.map(({ exercise }) => exercise.number),
      [2, 3, 4],
    );
  });

  test('to fix, gives only the wrong ones and their wrong items', () => {
    const wrong = learnSteps(lessonClass, 'fix', ['g7-c002-e4-b']);
    assert.deepEqual(
      wrong.map(({ exercise, items }) => [exercise.number, items]),
      [[4, [1]]],
    );
  });

  test('half reviewed, gives the correction first and then the rest', () => {
    const half = learnSteps(
      lessonClass,
      'learn',
      ['g7-c002-e2-b'],
      ['g7-c002-e2', 'g7-c002-e3'],
    );
    assert.deepEqual(
      half.map(({ id, fix, items }) => [id, fix, items]),
      [
        ['g7-c002-e2-fix', true, [1]],
        ['g7-c002-e4', false, []],
      ],
    );
  });

  test('gives none when the class has no exercises yet', () => {
    assert.deepEqual(learnSteps({ id: 'g7-c009' }, 'learn', []), []);
  });
});

test('countDone ignores the exercises of other classes', () => {
  assert.equal(countDone(steps, ['g7-c002-e3', 'g7-c001-e1']), 1);
});

describe('currentStep', () => {
  /** The position while learning class 2, with these exercises done. */
  const position = (done, changes = {}) =>
    currentStep({ kind: 'learn', steps, done, ...changes });

  test('is the first exercise not done', () => {
    assert.equal(position([]), 0);
    assert.equal(position(['g7-c002-e2']), 1);
    assert.equal(position(['g7-c002-e2', 'g7-c002-e4']), 1);
  });

  test('is the last one when all are done', () => {
    assert.equal(position(['g7-c002-e2', 'g7-c002-e3', 'g7-c002-e4']), 2);
  });

  test('is the one the route asks for', () => {
    assert.equal(position([], { wanted: 4 }), 2);
  });

  test('ignores an exercise that is not in the class', () => {
    assert.equal(position([], { wanted: 99 }), 0);
  });

  test('reviewing starts from the first one', () => {
    assert.equal(position(['g7-c002-e2'], { kind: 'review' }), 0);
  });
});

describe('ringCount', () => {
  const input = { total: 3, learned: 1, wrong: 2 };

  test('is full on a class already done', () => {
    assert.equal(ringCount({ ...input, state: 'mastered' }), 3);
    assert.equal(ringCount({ ...input, state: 'reviewed' }), 3);
    assert.equal(ringCount({ ...input, state: 'not-reviewed' }), 3);
  });

  test('leaves out the exercises to fix', () => {
    assert.equal(ringCount({ ...input, state: 'needs-fixing' }), 1);
  });

  test('counts the exercises done on the current class', () => {
    assert.equal(ringCount({ ...input, state: 'current' }), 1);
  });

  test('is empty on a class not started', () => {
    assert.equal(ringCount({ ...input, state: 'pending' }), 0);
    assert.equal(ringCount({ ...input, state: 'future' }), 0);
  });
});

describe('reviewedExercises', () => {
  const classes = [{ id: 'g7-c001', exercises: [{ number: 1 }] }, lessonClass];

  test('gives the exercises with every item reviewed', () => {
    assert.deepEqual(reviewedExercises(classes, lessonClass, 'g7-c002-e3-a'), [
      'g7-c002-e2',
    ]);
  });

  test('is empty when the teacher has not reached the class', () => {
    assert.deepEqual(reviewedExercises(classes, lessonClass, null), []);
    assert.deepEqual(reviewedExercises(classes, lessonClass, 'g7-c001-e1'), []);
  });
});

describe('bubbleKind', () => {
  const kind = (state, wrong = 0, allPracticed = false) =>
    bubbleKind({ state, wrong, allPracticed });

  test('the current class: practice first, then the task', () => {
    assert.equal(kind('current'), 'practice');
    assert.equal(kind('current', 0, true), 'task');
  });

  test('mistakes to correct come before anything', () => {
    assert.equal(kind('needs-fixing', 1), 'fix');
    assert.equal(kind('current', 1, true), 'fix');
  });

  test('a done class is to review', () => {
    assert.equal(kind('reviewed'), 'review');
    assert.equal(kind('not-reviewed'), 'review');
  });

  test('a future class is locked', () => {
    assert.equal(kind('future'), 'locked');
  });
});

describe('pathState', () => {
  test('a class after the one to do now stays locked, to keep the order', () => {
    assert.equal(pathState('pending'), 'future');
    assert.equal(pathState('to-do'), 'future');
  });

  test('the others do not change', () => {
    assert.equal(pathState('current'), 'current');
    assert.equal(pathState('needs-fixing'), 'needs-fixing');
  });
});

describe('updateMistakes', () => {
  test('a mistake adds one', () => {
    assert.equal(updateMistakes(0, false), 1);
    assert.equal(updateMistakes(2, false), 3);
  });

  test('a practice without mistakes takes one away, never below zero', () => {
    assert.equal(updateMistakes(2, true), 1);
    assert.equal(updateMistakes(0, true), 0);
  });
});

describe('review order', () => {
  const book = [5, 8, 9].map((number) => ({
    id: `g7-c004-e${number}`,
    exercise: { number },
  }));

  test('the most missed exercise goes first', () => {
    const mistakes = { 'g7-c004-e8': 3, 'g7-c004-e9': 1 };
    assert.deepEqual(reviewOrder(book, mistakes), [8, 9, 5]);
  });

  test('without mistakes it keeps the book order', () => {
    assert.deepEqual(reviewOrder(book, {}), [5, 8, 9]);
  });

  test('puts the steps in the order of the route', () => {
    const numbers = inReviewOrder(book, [8, 9, 5]).map(
      (step) => step.exercise.number,
    );
    assert.deepEqual(numbers, [8, 9, 5]);
  });

  test('an order that does not match keeps every step', () => {
    assert.deepEqual(inReviewOrder(book, []), book);
    assert.equal(inReviewOrder(book, [9]).length, 3);
    assert.equal(inReviewOrder(book, [9])[0].exercise.number, 9);
  });
});

describe('practiceId', () => {
  test('with several practices, each one is named by its part', () => {
    assert.equal(practiceId('g7-c022', 8, 2, 3), 'g7-c022-e8-p2');
    assert.equal(practiceId('g7-c022', 8, 3, 3), 'g7-c022-e8-p3');
  });

  test('an exercise with one practice is named by the exercise', () => {
    assert.equal(practiceId('g7-c005', 9, 1, 1), 'g7-c005-e9');
  });
});

describe('nextPart', () => {
  test('starts with the first one', () => {
    assert.equal(nextPart('g7-c022', 8, 3, []), 1);
  });

  test('goes on with the first one not saved', () => {
    assert.equal(nextPart('g7-c022', 8, 3, ['g7-c022-e8-p1']), 2);
    assert.equal(
      nextPart('g7-c022', 8, 3, ['g7-c022-e8-p1', 'g7-c022-e8-p2']),
      3,
    );
  });

  test('when all are saved, the first one, to practice again', () => {
    const all = ['g7-c022-e8-p1', 'g7-c022-e8-p2', 'g7-c022-e8-p3'];
    assert.equal(nextPart('g7-c022', 8, 3, all), 1);
  });

  test('an exercise with one practice saves the exercise itself', () => {
    assert.equal(nextPart('g7-c005', 9, 1, []), 1);
    assert.equal(nextPart('g7-c005', 9, 1, ['g7-c005-e9']), 1);
  });

  test('a record saved before the exercise had parts does not count', () => {
    assert.equal(nextPart('g7-c022', 8, 3, ['g7-c022-e8']), 1);
    assert.equal(
      nextPart('g7-c022', 8, 3, [
        'g7-c022-e8',
        'g7-c022-e8-p1',
        'g7-c022-e8-p2',
      ]),
      3,
    );
  });
});

describe('ring pieces (one per practice)', () => {
  const part = (number) => ({ part: number, type: 'division', cases: [] });
  // Exercise 8 has three practices; exercise 9 has one
  const exercises = [
    { number: 8, practiceTemplate: [part(1), part(2), part(3)] },
    { number: 9 },
  ];

  test('an exercise has one piece per practice, and one without parts has one', () => {
    assert.equal(ringPieces(exercises), 4);
    assert.equal(ringPieces([{ number: 2 }, { number: 3 }]), 2);
    assert.equal(ringPieces([]), 0);
  });

  test('wrong pieces are the pieces of the exercises to fix', () => {
    assert.equal(wrongPieces([exercises[0]]), 3);
    assert.equal(wrongPieces([exercises[1]]), 1);
    assert.equal(wrongPieces([]), 0);
  });

  const learned = (doneIds, practiced) =>
    learnedPieces({ classId: 'g7-c022', exercises, doneIds, practiced });

  test('nothing is colored at the start', () => {
    assert.equal(learned([], []), 0);
  });

  test('each practice finished colors its piece', () => {
    assert.equal(learned([], ['g7-c022-e8-p1']), 1);
    assert.equal(learned([], ['g7-c022-e8-p1', 'g7-c022-e8-p2']), 2);
  });

  test('the last practice colors its piece with the notebook, not before', () => {
    const practiced = ['g7-c022-e8-p1', 'g7-c022-e8-p2', 'g7-c022-e8-p3'];
    assert.equal(learned([], practiced), 2);
    assert.equal(learned(['g7-c022-e8'], practiced), 3);
  });

  test('an exercise done colors all its pieces, even if not practiced here', () => {
    assert.equal(learned(['g7-c022-e8', 'g7-c022-e9'], []), 4);
    assert.equal(learned(['g7-c022-e9'], []), 1);
  });
});

describe('isPracticed', () => {
  test('an exercise with one practice is practiced when it is saved', () => {
    assert.equal(isPracticed('g7-c005', 9, 1, []), false);
    assert.equal(isPracticed('g7-c005', 9, 1, ['g7-c005-e9']), true);
  });

  test('with several practices, every one has to be saved', () => {
    const all = ['g7-c022-e8-p1', 'g7-c022-e8-p2', 'g7-c022-e8-p3'];
    assert.equal(isPracticed('g7-c022', 8, 3, all), true);
    assert.equal(isPracticed('g7-c022', 8, 3, all.slice(0, 2)), false);
  });

  test('a record saved before the exercise had parts adds nothing', () => {
    // It was one practice, then it was split in three
    assert.equal(isPracticed('g7-c022', 8, 3, ['g7-c022-e8']), false);
    assert.equal(
      isPracticed('g7-c022', 8, 3, [
        'g7-c022-e8',
        'g7-c022-e8-p1',
        'g7-c022-e8-p2',
      ]),
      false,
    );
  });
});
