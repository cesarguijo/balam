import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  parsePoint,
  pointState,
  tapPoint,
  toggleFix,
  countChanges,
  nextClasses,
  classesToFix,
  byExercise,
} from '../../public/teachers/js/review-view.js';
import { classPoints } from '../../public/progress/js/review-state.js';

/**
 * Class 1: one exercise with two items. Class 2: one exercise with items and
 * one without. Class 3: no exercises loaded yet.
 */
const CLASSES = [
  { id: 'g7-c001', exercises: [{ number: 1, items: ['x', 'y'] }] },
  {
    id: 'g7-c002',
    exercises: [{ number: 2, items: ['x', 'y'] }, { number: 3 }],
  },
  { id: 'g7-c003' },
];
const POINTS = CLASSES.flatMap(classPoints);
const NOTHING = { reviewedUpTo: null, wrongExercises: [] };

describe('parsePoint', () => {
  test('reads an item', () => {
    assert.deepEqual(parsePoint('g7-c002-e2-b'), {
      classId: 'g7-c002',
      exercise: 2,
      item: 1,
    });
  });

  test('reads a whole exercise', () => {
    assert.deepEqual(parsePoint('g7-c002-e3'), {
      classId: 'g7-c002',
      exercise: 3,
      item: null,
    });
  });

  test('reads a whole class', () => {
    assert.deepEqual(parsePoint('g7-c003'), {
      classId: 'g7-c003',
      exercise: null,
      item: null,
    });
  });
});

describe('pointState', () => {
  const review = {
    reviewedUpTo: 'g7-c002-e2-a',
    wrongExercises: ['g7-c001-e1-b'],
  };

  test('a point in the list is wrong', () => {
    assert.equal(pointState(review, POINTS, 'g7-c001-e1-b'), 'wrong');
  });

  test('a point up to the marker is right', () => {
    assert.equal(pointState(review, POINTS, 'g7-c002-e2-a'), 'right');
  });

  test('a point after the marker is not reviewed', () => {
    assert.equal(pointState(review, POINTS, 'g7-c002-e2-b'), 'unreviewed');
  });
});

describe('tapPoint', () => {
  test('a tap on a point not reviewed marks everything up to it right', () => {
    assert.deepEqual(tapPoint(NOTHING, POINTS, 'g7-c002-e2-a'), {
      reviewedUpTo: 'g7-c002-e2-a',
      wrongExercises: [],
    });
  });

  test('a tap on a right point makes it wrong', () => {
    const review = { reviewedUpTo: 'g7-c002-e2-a', wrongExercises: [] };
    assert.deepEqual(tapPoint(review, POINTS, 'g7-c001-e1-b'), {
      reviewedUpTo: 'g7-c002-e2-a',
      wrongExercises: ['g7-c001-e1-b'],
    });
  });

  test('a tap on a wrong point takes it and what follows back to not reviewed', () => {
    const review = {
      reviewedUpTo: 'g7-c002-e2-b',
      wrongExercises: ['g7-c001-e1-a', 'g7-c002-e2-a'],
    };
    assert.deepEqual(tapPoint(review, POINTS, 'g7-c002-e2-a'), {
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    });
  });

  test('three taps on the first point leave nothing reviewed', () => {
    let review = tapPoint(NOTHING, POINTS, 'g7-c001-e1-a');
    review = tapPoint(review, POINTS, 'g7-c001-e1-a');
    review = tapPoint(review, POINTS, 'g7-c001-e1-a');
    assert.deepEqual(review, NOTHING);
  });

  test('three taps on a point come back to where it started', () => {
    const start = { reviewedUpTo: 'g7-c001-e1-b', wrongExercises: [] };
    let review = tapPoint(start, POINTS, 'g7-c002-e2-b');
    review = tapPoint(review, POINTS, 'g7-c002-e2-b');
    review = tapPoint(review, POINTS, 'g7-c002-e2-b');
    assert.equal(pointState(review, POINTS, 'g7-c002-e2-a'), 'right');
    assert.equal(pointState(review, POINTS, 'g7-c002-e2-b'), 'unreviewed');
  });
});

describe('toggleFix', () => {
  const saved = {
    reviewedUpTo: 'g7-c002-e2-a',
    wrongExercises: ['g7-c001-e1-b'],
  };

  test('"Marcar corregido" takes the point out of the wrong ones', () => {
    assert.deepEqual(toggleFix(saved, POINTS, 'g7-c001-e1-b'), {
      reviewedUpTo: 'g7-c002-e2-a',
      wrongExercises: [],
    });
  });

  test('a second tap puts it back, never not reviewed', () => {
    const fixed = toggleFix(saved, POINTS, 'g7-c001-e1-b');
    assert.deepEqual(toggleFix(fixed, POINTS, 'g7-c001-e1-b'), saved);
  });
});

describe('countChanges', () => {
  test('counts the points that changed state', () => {
    const draft = {
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    };
    assert.equal(countChanges(NOTHING, draft, POINTS), 2);
  });

  test('is 0 when nothing changed', () => {
    assert.equal(countChanges(NOTHING, NOTHING, POINTS), 0);
  });

  test('a fixed point counts as a change', () => {
    const saved = {
      reviewedUpTo: 'g7-c001-e1-b',
      wrongExercises: ['g7-c001-e1-a'],
    };
    const draft = { reviewedUpTo: 'g7-c001-e1-b', wrongExercises: [] };
    assert.equal(countChanges(saved, draft, POINTS), 1);
  });
});

describe('nextClasses', () => {
  test('shows the rest of the current class and the next class', () => {
    const parts = nextClasses(CLASSES, {
      reviewedUpTo: 'g7-c001-e1-a',
      wrongExercises: [],
    });
    assert.deepEqual(
      parts.map((part) => [part.lessonClass.id, part.points]),
      [
        ['g7-c001', ['g7-c001-e1-b']],
        ['g7-c002', ['g7-c002-e2-a', 'g7-c002-e2-b', 'g7-c002-e3']],
      ],
    );
  });

  test('the last class has no class after it', () => {
    const parts = nextClasses(CLASSES, {
      reviewedUpTo: 'g7-c002-e3',
      wrongExercises: [],
    });
    assert.deepEqual(
      parts.map((part) => [part.lessonClass.id, part.points]),
      [['g7-c003', ['g7-c003']]],
    );
  });

  test('is empty when every class is reviewed', () => {
    assert.deepEqual(
      nextClasses(CLASSES, { reviewedUpTo: 'g7-c003', wrongExercises: [] }),
      [],
    );
  });
});

describe('classesToFix', () => {
  test('gives each class with its wrong points, in book order', () => {
    const parts = classesToFix(CLASSES, ['g7-c002-e3', 'g7-c001-e1-b']);
    assert.deepEqual(
      parts.map((part) => [part.lessonClass.id, part.points]),
      [
        ['g7-c001', ['g7-c001-e1-b']],
        ['g7-c002', ['g7-c002-e3']],
      ],
    );
  });

  test('is empty when nothing is wrong', () => {
    assert.deepEqual(classesToFix(CLASSES, []), []);
  });
});

describe('byExercise', () => {
  test('groups the points of a class by exercise', () => {
    assert.deepEqual(
      byExercise(['g7-c002-e2-a', 'g7-c002-e2-b', 'g7-c002-e3']),
      [
        { exercise: 2, points: ['g7-c002-e2-a', 'g7-c002-e2-b'] },
        { exercise: 3, points: ['g7-c002-e3'] },
      ],
    );
  });

  test('a class with no exercises is one group', () => {
    assert.deepEqual(byExercise(['g7-c003']), [
      { exercise: null, points: ['g7-c003'] },
    ]);
  });
});
