import { beforeEach, describe, mock, test } from 'node:test';
import assert from 'node:assert/strict';

/** @typedef {import('../public/js/notices.js').Notice} Notice */

const NOTICES_KEY = 'notices';

/**
 *
 * @param {number} days
 * @returns {Date}
 */
function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

const SIX_DAYS_AGO = daysAgo(6);
const FOUR_DAYS_AGO = daysAgo(4);
const EIGHT_DAYS_AGO = daysAgo(8);
const CUTOFF = daysAgo(7);

const validNotices = [
  {
    id: 'fist-id-notice',
    text: 'This is a message',
    createdAt: SIX_DAYS_AGO,
    updatedAt: SIX_DAYS_AGO,
    groupIds: ['7-1'],
  },
  {
    id: 'second-id-notice',
    text: 'This is another message',
    createdAt: FOUR_DAYS_AGO,
    updatedAt: FOUR_DAYS_AGO,
    groupIds: ['7-1'],
  },
];

// The type says which arguments the fake adapter receives, so the tests can
// read them from `mock.calls` (groups and `since` date).
const getNoticesUpdatedSince = mock.fn(
  /** @type {(groupIds: string[], since: Date) => Promise<Notice[]>} */ (
    () => Promise.resolve(validNotices)
  ),
);

mock.module('../public/js/firebase/notices-adapter.js', {
  namedExports: { getNoticesUpdatedSince },
});

const {
  getRecentNotices,
  clearNotices,
  NoticeError,
  mergeNotices,
  noticesForGroup,
  newestUpdate,
} = await import('../public/js/notices.js');

// localStorage does not exist in Node, so the tests use a fake one. Its data
// lives in this Map.
/** Data of the fake localStorage. */
const storage = new Map();

/**
 * Removes a key from the fake localStorage.
 * @param {string} key - Name of what was stored.
 */
function removeItem(key) {
  storage.delete(key);
}

/**
 * Returns the text stored under a key of the fake localStorage.
 * @param {string} key - Name of what was stored.
 * @returns {string | null} The text, or `null` if it does not exist (like the real one).
 */
function getItem(key) {
  return storage.get(key) ?? null;
}

/**
 * Stores a text under a key of the fake localStorage.
 * @param {string} key - Name of what is stored.
 * @param {string} value - Text that is stored.
 */
function setItem(key, value) {
  storage.set(key, value);
}

globalThis.localStorage = /** @type {Storage} */ ({
  getItem,
  setItem,
  removeItem,
});

describe('getRecentNotices', () => {
  /** `validNotices` sorted the way `getRecentNotices` returns them. */
  const newestFirst = [validNotices[1], validNotices[0]];

  beforeEach(() => {
    storage.clear();
    getNoticesUpdatedSince.mock.resetCalls();
  });

  test('there is no copy so asks for everything since the cutoff, saves a copy and returns { notices, offline: false }', () => {
    return getRecentNotices(['7-1']).then((result) => {
      const [groupIds, since] = getNoticesUpdatedSince.mock.calls[0].arguments;
      assert.deepEqual(groupIds, ['7-1']);
      // The cutoff is computed inside, so only check it is older than every notice
      assert.ok(since < SIX_DAYS_AGO);

      assert.deepEqual(result, { notices: newestFirst, offline: false });
      assert.equal(
        localStorage.getItem(NOTICES_KEY),
        JSON.stringify(newestFirst),
      );
    });
  });

  test('there is a copy so asks only for what changed after its newest updatedAt', () => {
    localStorage.setItem(NOTICES_KEY, JSON.stringify(validNotices));

    return getRecentNotices(['7-1', '8-2']).then(() => {
      const [groupIds, since] = getNoticesUpdatedSince.mock.calls[0].arguments;
      assert.deepEqual(groupIds, ['7-1', '8-2']);
      assert.deepEqual(since, FOUR_DAYS_AGO);
    });
  });

  test('there is a copy so merges the changes into it and saves the result', () => {
    localStorage.setItem(NOTICES_KEY, JSON.stringify(validNotices));
    const edited = {
      ...validNotices[0],
      text: 'Edited',
      updatedAt: new Date(),
    };
    const added = {
      id: 'new-id-notice',
      text: 'New',
      createdAt: new Date(),
      updatedAt: new Date(),
      groupIds: ['8-2'],
    };
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.resolve([edited, added]),
    );

    const expected = [added, validNotices[1], edited];
    return getRecentNotices(['7-1', '8-2']).then((result) => {
      assert.deepEqual(result, { notices: expected, offline: false });
      // Compare as data, not as text: the order of the keys may differ
      assert.deepEqual(
        JSON.parse(localStorage.getItem(NOTICES_KEY) ?? 'null'),
        JSON.parse(JSON.stringify(expected)),
      );
    });
  });

  test('there is internet and the copy is damaged so asks for everything since the cutoff', () => {
    localStorage.setItem(NOTICES_KEY, '[{"id":"x"');

    return getRecentNotices(['7-1']).then((result) => {
      const since = getNoticesUpdatedSince.mock.calls[0].arguments[1];
      assert.ok(since < SIX_DAYS_AGO);
      assert.deepEqual(result, { notices: newestFirst, offline: false });
    });
  });

  test('there is no internet and there is a copy of notices so returns { notices: filtered copy, offline: true }', () => {
    const notices = [
      ...validNotices,
      {
        id: 'old-id-notice',
        text: 'This is another message',
        createdAt: EIGHT_DAYS_AGO,
        updatedAt: EIGHT_DAYS_AGO,
        groupIds: ['7-1'],
      },
    ];

    globalThis.localStorage.setItem(NOTICES_KEY, JSON.stringify(notices));
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.reject(new NoticeError('offline')),
    );
    return getRecentNotices(['7-1']).then((recentNotices) => {
      assert.deepEqual(recentNotices, { notices: newestFirst, offline: true });
    });
  });

  test('there is no internet and there is no copy so throws a NoticeError("offline")', () => {
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.reject(new NoticeError('offline')),
    );
    return assert.rejects(getRecentNotices(['7-1']), {
      name: 'NoticeError',
      type: 'offline',
    });
  });

  test('there is no internet and the copy is not valid JSON so throws a NoticeError("offline")', () => {
    globalThis.localStorage.setItem(NOTICES_KEY, '[{"id":"x"');
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.reject(new NoticeError('offline')),
    );
    return assert.rejects(getRecentNotices(['7-1']), {
      name: 'NoticeError',
      type: 'offline',
    });
  });

  test('there is no internet and the copy has a damaged notice so throws a NoticeError("offline")', () => {
    globalThis.localStorage.setItem(NOTICES_KEY, '[{"id":"x","text":42}]');
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.reject(new NoticeError('offline')),
    );
    return assert.rejects(getRecentNotices(['7-1']), {
      name: 'NoticeError',
      type: 'offline',
    });
  });

  test('there is another error so throws the same error and does not use the copy', () => {
    globalThis.localStorage.setItem(NOTICES_KEY, JSON.stringify(validNotices));
    getNoticesUpdatedSince.mock.mockImplementationOnce(() =>
      Promise.reject(new NoticeError('not-allowed')),
    );
    return assert.rejects(getRecentNotices(['7-1']), {
      name: 'NoticeError',
      type: 'not-allowed',
    });
  });
});

describe('clearNotices', () => {
  test('removes the saved copy of notices', () => {
    globalThis.localStorage.setItem(NOTICES_KEY, JSON.stringify(validNotices));
    clearNotices();
    assert.equal(globalThis.localStorage.getItem(NOTICES_KEY), null);
  });
});

describe('mergeNotices', () => {
  const cutoff = daysAgo(7);

  test('an edited notice replaces the saved one with the same id', () => {
    const saved = [
      {
        id: 'a',
        text: 'Old',
        createdAt: FOUR_DAYS_AGO,
        updatedAt: FOUR_DAYS_AGO,
        groupIds: ['7-1'],
      },
    ];
    const edited = { ...saved[0], text: 'New', updatedAt: new Date() };
    const result = mergeNotices(saved, [edited], cutoff);
    assert.deepEqual(result, [edited]);
  });

  test('a new notice is added', () => {
    const saved = [
      {
        id: 'an-id',
        text: 'Old',
        createdAt: FOUR_DAYS_AGO,
        updatedAt: FOUR_DAYS_AGO,
        groupIds: ['7-1'],
      },
    ];
    const changed = [
      {
        id: 'another-id',
        text: 'New',
        createdAt: new Date(),
        updatedAt: new Date(),
        groupIds: ['7-1'],
      },
    ];
    const result = mergeNotices(saved, changed, cutoff);
    assert.deepEqual(result, [changed[0], saved[0]]);
  });

  test('a notice older than the cutoff is dropped', () => {
    const saved = [
      {
        id: 'a',
        text: 'Old',
        createdAt: EIGHT_DAYS_AGO,
        updatedAt: EIGHT_DAYS_AGO,
        groupIds: ['7-1'],
      },
    ];
    const changed = [
      {
        id: 'another-id',
        text: 'New',
        createdAt: new Date(),
        updatedAt: new Date(),
        groupIds: ['7-1'],
      },
    ];
    const result = mergeNotices(saved, changed, cutoff);
    assert.deepEqual(result, changed);
  });
});

describe('noticesForGroup', () => {
  const forTwoGroups = {
    id: 'a',
    text: 'Hi',
    createdAt: FOUR_DAYS_AGO,
    updatedAt: FOUR_DAYS_AGO,
    groupIds: ['7-1', '8-2'],
  };

  test('a notice for two groups appears in both', () => {
    assert.deepEqual(noticesForGroup([forTwoGroups], '7-1'), [forTwoGroups]);
    assert.deepEqual(noticesForGroup([forTwoGroups], '8-2'), [forTwoGroups]);
  });

  const forOneGroup = {
    id: 'a',
    text: 'Hi',
    createdAt: FOUR_DAYS_AGO,
    updatedAt: FOUR_DAYS_AGO,
    groupIds: ['7-1'],
  };

  test('a notice for another group is left out', () => {
    assert.deepEqual(noticesForGroup([forOneGroup], '8-2'), []);
  });
});

describe('newestUpdate', () => {
  const cases = [
    {
      testName: 'returns the cutoff when there are no notices',
      input: {
        notices: [],
        cutoff: CUTOFF,
      },
      expectedOutput: CUTOFF,
    },
    {
      testName: 'returns the newest updatedAt',
      input: {
        notices: [
          {
            id: 'a',
            text: 'Hi',
            createdAt: FOUR_DAYS_AGO,
            updatedAt: EIGHT_DAYS_AGO,
            groupIds: ['7-1'],
          },
          {
            id: 'b',
            text: 'Hi',
            createdAt: FOUR_DAYS_AGO,
            updatedAt: FOUR_DAYS_AGO,
            groupIds: ['7-1'],
          },
        ],
        cutoff: CUTOFF,
      },
      expectedOutput: FOUR_DAYS_AGO,
    },
  ];
  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.deepEqual(
        newestUpdate(input.notices, input.cutoff),
        expectedOutput,
      );
    });
  });
});
