import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  summarize,
  initials,
} from '../../public/teachers/js/student-summary.js';

/** Three classes of one exercise with two items each. */
const CLASSES = [1, 2, 3].map((n) => ({
  id: `g7-c00${n}`,
  exercises: [{ number: n, items: ['x', 'y'] }],
}));

/**
 * A student with the given progress fields.
 * @param {object} fields
 */
function student(fields) {
  return {
    id: 'child-1',
    name: 'Ana',
    groupId: '7-1',
    progress: {
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      ...fields,
    },
  };
}

describe('summarize', () => {
  test('counts the classes behind and the items to fix', () => {
    const summary = summarize(
      student({
        reviewedUpTo: 'g7-c001-e1-b',
        wrongExercises: ['g7-c001-e1-a'],
      }),
      { classes: CLASSES, expected: 3, seenIds: [] },
    );
    assert.deepEqual(summary, {
      id: 'child-1',
      name: 'Ana',
      behind: 2,
      ahead: 0,
      toFix: 1,
      seen: false,
    });
  });

  test('counts the classes ahead', () => {
    const summary = summarize(student({ reviewedUpTo: 'g7-c003-e3-b' }), {
      classes: CLASSES,
      expected: 1,
      seenIds: [],
    });
    assert.equal(summary.ahead, 2);
    assert.equal(summary.behind, 0);
  });

  test('a date after the classes the app has counts only those', () => {
    const summary = summarize(student({ reviewedUpTo: 'g7-c002-e2-b' }), {
      classes: CLASSES,
      expected: 40,
      seenIds: [],
    });
    assert.equal(summary.behind, 1);
  });

  test('knows who was seen today', () => {
    const summary = summarize(student({}), {
      classes: CLASSES,
      expected: 1,
      seenIds: ['child-1'],
    });
    assert.equal(summary.seen, true);
  });

  test('in 8th grade the marks count from the classes of 7th (ADR 0173)', () => {
    const CLASSES_8 = CLASSES.map((lessonClass) => ({
      ...lessonClass,
      id: lessonClass.id.replace('g7', 'g8'),
    }));
    // 115 + 1: the family marked the first class of 8th grade
    const pupil = { ...student({ markedUpTo: 116 }), groupId: '8-1' };
    const summary = summarize(pupil, {
      classes: CLASSES_8,
      expected: 2,
      seenIds: [],
    });
    assert.equal(summary.behind, 2);
    assert.equal(summary.ahead, 0);
  });

  test('a pupil of 8-1 still on 7th grade is behind from there (Luis)', () => {
    const CLASSES_8 = CLASSES.map((lessonClass) => ({
      ...lessonClass,
      id: lessonClass.id.replace('g7', 'g8'),
    }));
    // Stands for 7th grade complete (115 classes) plus 3 of 8th
    const filler = Array.from({ length: 112 }, (_, i) => ({
      id: `g7-c${String(i + 4).padStart(3, '0')}`,
    }));
    const pupil = {
      ...student({ reviewedUpTo: 'g7-c002-e2-b' }),
      groupId: '8-1',
    };
    const summary = summarize(pupil, {
      classes: [...CLASSES, ...filler, ...CLASSES_8],
      expected: 2,
      seenIds: [],
    });
    // 115 of 7th + 2 of 8th − 2 reviewed
    assert.equal(summary.behind, 115);
    assert.equal(summary.ahead, 0);
  });
});

describe('initials', () => {
  test('takes the first letter of the first two words', () => {
    assert.equal(initials('Ana María López'), 'AM');
  });

  test('one word gives one letter', () => {
    assert.equal(initials('Ana'), 'A');
  });

  test('keeps accents and ignores extra spaces', () => {
    assert.equal(initials('  álvaro   cruz '), 'ÁC');
  });
});
