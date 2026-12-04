import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fromArrayJsonToNotice,
  getCutoffDate,
  isEdited,
  isForAll,
  MAX_NOTICE_LENGTH,
  missingGroups,
  noticeTextError,
  shareButtonText,
  splitNotice,
  targetGroups,
  toNotice,
} from '../public/js/notice.js';

describe('splitNotice', () => {
  test('One line text', () => {
    const result = splitNotice('All classes are cancelled');
    const expectedResult = {
      title: 'All classes are cancelled',
      body: '',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('Several lines text', () => {
    const result = splitNotice(
      'Classes suspended.\nThere are no classes tomorrow due to the holiday.',
    );
    const expectedResult = {
      title: 'Classes suspended.',
      body: 'There are no classes tomorrow due to the holiday.',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('Blank lines at the beginning of the text', () => {
    const result = splitNotice(
      '\n\nClasses suspended.\nThere are no classes tomorrow.',
    );
    const expectedResult = {
      title: 'Classes suspended.',
      body: 'There are no classes tomorrow.',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('Spaces around the title and the body.', () => {
    const result = splitNotice(
      '  Classes suspended.  \n  There are no classes tomorrow.  ',
    );
    const expectedResult = {
      title: 'Classes suspended.',
      body: 'There are no classes tomorrow.',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('One line with spaces', () => {
    const result = splitNotice(' Classes suspended. ');
    const expectedResult = {
      title: 'Classes suspended.',
      body: '',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('Line breaks in Windows', () => {
    const result = splitNotice(
      'Classes suspended.\r\nThere are no classes tomorrow.',
    );
    const expectedResult = {
      title: 'Classes suspended.',
      body: 'There are no classes tomorrow.',
    };
    assert.deepEqual(result, expectedResult);
  });

  test('Empty text or text containing only spaces', () => {
    const result = splitNotice('   ');
    const expectedResult = {
      title: '',
      body: '',
    };
    assert.deepEqual(result, expectedResult);
    assert.deepEqual(splitNotice(''), expectedResult);
  });
});

describe('getCutoffDate', () => {
  test('Normal case', () => {
    const testDate = new Date(2026, 10, 18, 10, 0, 0, 0);
    const result = getCutoffDate(testDate);
    const expectedResult = new Date(2026, 10, 11, 10, 0, 0);
    assert.deepEqual(result, expectedResult);
  });
  test('now does not change', () => {
    const now = new Date();
    const nowAgain = new Date(now);
    getCutoffDate(now);
    assert.deepEqual(now, nowAgain);
  });
  test('change the month', () => {
    const now = new Date(2026, 11, 3, 10, 0, 0, 0);
    const expectedResult = new Date(2026, 10, 26, 10, 0, 0, 0);
    const result = getCutoffDate(now);
    assert.deepEqual(result, expectedResult);
  });
});

describe('toNotice', () => {
  const validData = {
    text: 'Classes suspended.\nThere are no classes tomorrow.',
    createdAt: new Date(2026, 10, 10, 10, 0, 0, 0),
    updatedAt: new Date(2026, 10, 10, 10, 0, 0, 0),
    groupIds: ['id-group'],
    authorUid: 'id-author',
  };
  test('A valid notice', () => {
    const result = toNotice('an-id', validData);
    const expected = {
      id: 'an-id',
      text: 'Classes suspended.\nThere are no classes tomorrow.',
      createdAt: new Date(2026, 10, 10, 10, 0, 0, 0),
      updatedAt: new Date(2026, 10, 10, 10, 0, 0, 0),
      groupIds: ['id-group'],
      deleted: false,
    };
    assert.deepEqual(result, expected);
  });

  test('A deleted notice keeps deleted: true', () => {
    const result = toNotice('an-id', { ...validData, deleted: true });
    assert.equal(result.deleted, true);
  });

  test('Only deleted: true counts as deleted', () => {
    const result = toNotice('an-id', { ...validData, deleted: 'yes' });
    assert.equal(result.deleted, false);
  });

  describe('throws TypeError if', () => {
    test('data is not an object', () => {
      assert.throws(() => toNotice('an-id', null), {
        name: 'TypeError',
        message: 'The notice is not an object',
      });
    });

    test('data has no text', () => {
      assert.throws(() => toNotice('an-id', { ...validData, text: 42 }), {
        name: 'TypeError',
        message: 'The notice has no text',
      });
    });

    test('data has an empty text', () => {
      assert.throws(() => toNotice('an-id', { ...validData, text: '' }), {
        name: 'TypeError',
        message: 'The notice has no text',
      });
      assert.throws(() => toNotice('an-id', { ...validData, text: '   ' }), {
        name: 'TypeError',
        message: 'The notice has no text',
      });
    });

    test('createdAt is not a date', () => {
      assert.throws(
        () => toNotice('an-id', { ...validData, createdAt: '2026-11-10' }),
        {
          name: 'TypeError',
          message: 'The notice has no valid creation date',
        },
      );
      assert.throws(
        () =>
          toNotice('an-id', {
            ...validData,
            createdAt: new Date('not a date'),
          }),
        {
          name: 'TypeError',
          message: 'The notice has no valid creation date',
        },
      );
    });

    test('updatedAt is not a date', () => {
      assert.throws(
        () =>
          toNotice('an-id', {
            ...validData,
            updatedAt: new Date('not a date'),
          }),
        {
          name: 'TypeError',
          message: 'The notice has no valid edit date',
        },
      );
    });
  });
});

describe('fromArrayJsonToNotice', () => {
  test('Returns the same notices that were saved', () => {
    const validNotices = [
      {
        id: 'first-id-notice',
        text: 'This is a message',
        createdAt: new Date(2026, 10, 10, 10, 0, 0, 0),
        updatedAt: new Date(2026, 10, 11, 10, 0, 0, 0),
        groupIds: ['id-group'],
        deleted: false,
      },
      {
        id: 'second-id-notice',
        text: 'This is another message',
        createdAt: new Date(2026, 10, 12, 10, 0, 0, 0),
        updatedAt: new Date(2026, 10, 12, 10, 0, 0, 0),
        groupIds: ['id-group'],
        deleted: false,
      },
    ];

    const noticesString = JSON.stringify(validNotices);
    const result = fromArrayJsonToNotice(noticesString);
    assert.deepEqual(result, validNotices);
  });

  test('Throw error if the json is not an array', () => {
    const notAnArray = { object: 'not an array' };

    const noticesString = JSON.stringify(notAnArray);
    assert.throws(() => fromArrayJsonToNotice(noticesString), {
      name: 'TypeError',
      message: 'The JSON is not a Notice[]',
    });
  });

  test('Throw error if the json is broken', () => {
    assert.throws(() => fromArrayJsonToNotice('[{"id":"x"'), {
      name: 'SyntaxError',
    });
  });

  test('Throw error if the content is not a Notice[]', () => {
    assert.throws(() => fromArrayJsonToNotice('[{"text": 42}]'), {
      name: 'TypeError',
      message: 'The notice has no id',
    });
  });
});

describe('noticeTextError', () => {
  test('Empty text', () => {
    assert.equal(noticeTextError(''), 'empty');
  });

  test('Only spaces and line breaks', () => {
    assert.equal(noticeTextError('  \n \n  '), 'empty');
  });

  test('Normal notice', () => {
    assert.equal(noticeTextError('No classes\nSee you on Monday'), null);
  });

  test('Exactly the maximum length', () => {
    assert.equal(noticeTextError('a'.repeat(MAX_NOTICE_LENGTH)), null);
  });

  test('One character over the maximum', () => {
    assert.equal(
      noticeTextError('a'.repeat(MAX_NOTICE_LENGTH + 1)),
      'too-long',
    );
  });

  test('Outer spaces do not count toward the length', () => {
    const text = `  ${'a'.repeat(MAX_NOTICE_LENGTH)}  `;
    assert.equal(noticeTextError(text), null);
  });
});

describe('targetGroups', () => {
  test('"all" gives every group of the teacher', () => {
    assert.deepEqual(targetGroups('all', ['7-1', '8-2']), ['7-1', '8-2']);
  });

  test('one group gives a list with only that group', () => {
    assert.deepEqual(targetGroups('7-1', ['7-1', '8-2']), ['7-1']);
  });
});

describe('isForAll', () => {
  test('"all" is for every group', () => {
    assert.equal(isForAll('all'), true);
  });

  test('one group is not for every group', () => {
    assert.equal(isForAll('7-1'), false);
  });
});

describe('isEdited', () => {
  const firstDate = new Date(2026, 11, 5, 10, 5, 2);
  const secondDate = new Date(2026, 11, 5, 10, 5, 3);
  const cases = [
    {
      testName: 'Return false if the dates are equal',
      input: /** @type {import('../public/js/notice.js').Notice} */ ({
        id: '',
        text: 'string',
        createdAt: firstDate,
        updatedAt: firstDate,
        groupIds: [],
      }),
      expectedOutput: false,
    },
    {
      testName: 'Return true if updatedAt is later than createdAt',
      input: /** @type {import('../public/js/notice.js').Notice} */ ({
        id: '',
        text: 'string',
        createdAt: firstDate,
        updatedAt: secondDate,
        groupIds: [],
      }),
      expectedOutput: true,
    },
  ];
  cases.forEach((value) => {
    test(value.testName, () => {
      assert.equal(isEdited(value.input), value.expectedOutput);
    });
  });
});

describe('missingGroups', () => {
  test('gives the teacher groups the notice does not have yet', () => {
    assert.deepEqual(missingGroups(['7-1'], ['7-1', '8-2', '9-3']), [
      '8-2',
      '9-3',
    ]);
  });

  test('gives an empty list when the notice is already in every group', () => {
    assert.deepEqual(missingGroups(['7-1', '8-2'], ['7-1', '8-2']), []);
  });
});

describe('shareButtonText', () => {
  test('says only "Compartir" while no group is on', () => {
    assert.equal(shareButtonText(0), 'Compartir');
  });

  test('uses the singular for one group', () => {
    assert.equal(shareButtonText(1), 'Compartir en 1 grupo');
  });

  test('uses the plural for several groups', () => {
    assert.equal(shareButtonText(2), 'Compartir en 2 grupos');
  });
});
