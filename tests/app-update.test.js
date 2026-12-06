import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { isNewVersion } from '../public/js/app-update.js';

describe('isNewVersion', () => {
  const cases = [
    {
      testName: 'a different stamp on the server is a new version',
      input: { running: '1733400000', latest: '1733500000' },
      expectedOutput: true,
    },
    {
      testName: 'the same stamp is not a new version',
      input: { running: '1733400000', latest: '1733400000' },
      expectedOutput: false,
    },
    {
      testName:
        'without a running stamp (Live Server) there is nothing to compare',
      input: { running: null, latest: '1733500000' },
      expectedOutput: false,
    },
    {
      testName:
        'without the server stamp (no internet) there is nothing to compare',
      input: { running: '1733400000', latest: null },
      expectedOutput: false,
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.equal(isNewVersion(input.running, input.latest), expectedOutput);
    });
  });
});
