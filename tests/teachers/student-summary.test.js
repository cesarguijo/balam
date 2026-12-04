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
