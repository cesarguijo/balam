import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { isCacheable } from '../public/js/offline-cache.js';

/**
 * @typedef {object} CacheableInput
 * @property {string} method - HTTP method of the request.
 * @property {string} url - Full URL of the request.
 */

const APP_ORIGIN = 'https://balam.web.app';

describe('isCacheable', () => {
  /** @type {TestCase<CacheableInput, boolean>[]} */
  const cases = [
    {
      testName: 'a file of the app is saved',
      input: { method: 'GET', url: `${APP_ORIGIN}/teachers/app.js` },
      expectedOutput: true,
    },
    {
      testName: 'a shared file of the app is saved',
      input: { method: 'GET', url: `${APP_ORIGIN}/css/styles.css` },
      expectedOutput: true,
    },
    {
      testName: 'the Firebase code from the CDN is saved',
      input: {
        method: 'GET',
        url: 'https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js',
      },
      expectedOutput: true,
    },
    {
      testName: 'Firestore data is not saved',
      input: {
        method: 'GET',
        url: 'https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen',
      },
      expectedOutput: false,
    },
    {
      testName: 'a request that sends data is not saved',
      input: { method: 'POST', url: `${APP_ORIGIN}/teachers/app.js` },
      expectedOutput: false,
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(
        isCacheable(input.method, input.url, APP_ORIGIN),
        expectedOutput,
      );
    });
  });
});
