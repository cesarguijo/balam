import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getPushStatus,
  shouldShowPushBanner,
} from '../public/families/js/push.js';

/** @typedef {import('../public/families/js/push.js').PushStatus} PushStatus */
/** @typedef {import('../public/families/js/push.js').PushStatusOption} PushStatusOption */
/** @typedef {import('../public/families/js/push.js').PushBannerContext} PushBannerContext */

describe('getPushStatus', () => {
  /** @type { TestCase<PushStatusOption,PushStatus>[] } */
  const cases = [
    {
      testName: 'returns unsupported when the browser has no push',
      input: {
        isSupported: false,
        permission: 'default',
      },
      expectedOutput: 'unsupported',
    },
    {
      testName: 'returns unsupported even if permission was granted',
      input: {
        isSupported: false,
        permission: 'granted',
      },
      expectedOutput: 'unsupported',
    },
    {
      testName: 'returns ask when the family has not answered yet',
      input: {
        isSupported: true,
        permission: 'default',
      },
      expectedOutput: 'ask',
    },
    {
      testName: 'returns enabled when the family accepted',
      input: {
        isSupported: true,
        permission: 'granted',
      },
      expectedOutput: 'enabled',
    },
    {
      testName: 'returns blocked when the family refused',
      input: {
        isSupported: true,
        permission: 'denied',
      },
      expectedOutput: 'blocked',
    },
  ];
  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(getPushStatus(input), expectedOutput);
    });
  });
});

describe('shouldShowPushBanner', () => {
  /** @type {TestCase<PushBannerContext,boolean>[]} */
  const cases = [
    {
      testName: 'shows when the family has not answered and has not closed it',
      input: {
        status: 'ask',
        dismissed: false,
      },
      expectedOutput: true,
    },
    {
      testName: 'hides when the family closed it',
      input: {
        status: 'ask',
        dismissed: true,
      },
      expectedOutput: false,
    },
    {
      testName: 'hides when push is already enabled',
      input: {
        status: 'enabled',
        dismissed: false,
      },
      expectedOutput: false,
    },
    {
      testName: 'hides when push is blocked',
      input: {
        status: 'blocked',
        dismissed: false,
      },
      expectedOutput: false,
    },
    {
      testName: 'hides when the browser has no push',
      input: {
        status: 'unsupported',
        dismissed: false,
      },
      expectedOutput: false,
    },
  ];
  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(shouldShowPushBanner(input), expectedOutput);
    });
  });
});
