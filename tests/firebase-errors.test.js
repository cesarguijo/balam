import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  translateFirebaseError,
  translateEnrollError,
  translateNoticeError,
  translateProgressError,
} from '../public/js/firebase/errors.js';

describe('translateFirebaseError (firebase/errors.js)', () => {
  describe('returns', () => {
    const expected = {
      'auth/wrong-password': 'wrong-credentials',
      'auth/invalid-credential': 'wrong-credentials',
      'auth/user-not-found': 'wrong-credentials',
      'auth/invalid-email': 'wrong-credentials',
      'auth/missing-password': 'wrong-credentials',
      'auth/network-request-failed': 'offline',
      'auth/timeout': 'offline',
      'auth/user-disabled': 'account-disabled',
      'auth/too-many-requests': 'too-many-attempts',
      unavailable: 'offline',
    };
    Object.entries(expected).forEach(([code, type]) => {
      test(type + ' when the error is ' + code, () => {
        assert.equal(translateFirebaseError(code), type);
      });
    });
    describe('unknown when', () => {
      const cases = [
        { input: 'something-odd', description: 'the code does not exist' },
        { input: '', description: 'the text is empty' },
        { input: undefined, description: 'undefined is passed' },
        {
          input: 'constructor',
          description: 'the code is an inherited property (constructor)',
        },
        {
          input: 'toString',
          description: 'the code is an inherited property (toString)',
        },
      ];
      cases.forEach(({ input, description }) => {
        test(description, () => {
          assert.equal(translateFirebaseError(input), 'unknown');
        });
      });
    });
  });
});

describe('translateNoticeError (firebase/errors.js)', () => {
  describe('returns', () => {
    const expected = {
      unavailable: 'offline',
      'permission-denied': 'not-allowed',
      'not-found': 'not-found',
    };
    Object.entries(expected).forEach(([code, type]) => {
      test(type + ' when the error is ' + code, () => {
        assert.equal(translateNoticeError(code), type);
      });
    });
    describe('unknown when', () => {
      const cases = [
        { input: 'something-odd', description: 'the code does not exist' },
        { input: '', description: 'the text is empty' },
        { input: undefined, description: 'undefined is passed' },
        {
          input: 'constructor',
          description: 'the code is an inherited property (constructor)',
        },
        {
          input: 'toString',
          description: 'the code is an inherited property (toString)',
        },
      ];
      cases.forEach(({ input, description }) => {
        test(description, () => {
          assert.equal(translateNoticeError(input), 'unknown');
        });
      });
    });
  });
});

describe('translateProgressError (firebase/errors.js)', () => {
  const expected = {
    unavailable: 'offline',
    'permission-denied': 'not-allowed',
    'not-found': 'unknown',
    something: 'unknown',
    undefined: 'unknown',
  };
  Object.entries(expected).forEach(([code, type]) => {
    test(type + ' when the error is ' + code, () => {
      const input = code === 'undefined' ? undefined : code;
      assert.equal(translateProgressError(input), type);
    });
  });
});

describe('translateEnrollError (firebase/errors.js)', () => {
  const expected = {
    'auth/email-already-in-use': 'username-taken',
    'auth/network-request-failed': 'offline',
    unavailable: 'offline',
    'permission-denied': 'not-allowed',
    something: 'unknown',
    undefined: 'unknown',
  };
  Object.entries(expected).forEach(([code, type]) => {
    test(type + ' when the error is ' + code, () => {
      const input = code === 'undefined' ? undefined : code;
      assert.equal(translateEnrollError(input), type);
    });
  });
});
