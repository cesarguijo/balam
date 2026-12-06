import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { toAdmin } from '../../public/admin/js/to-admin.js';

describe('toAdmin', () => {
  describe('returns:', () => {
    test('an admin with only the username', () => {
      assert.deepEqual(toAdmin({ username: 'profe.cesar' }), {
        username: 'profe.cesar',
      });
    });

    test('an admin without extra fields', () => {
      const adminWithExtraFields = { username: 'profe.cesar', role: 'x' };
      assert.deepEqual(toAdmin(adminWithExtraFields), {
        username: 'profe.cesar',
      });
    });
  });

  describe('throws a TypeError when:', () => {
    test('the data is not an object', () => {
      assert.throws(() => toAdmin(null), TypeError);
    });

    test('there is no username', () => {
      assert.throws(() => toAdmin({}), TypeError);
    });

    test('the username is not text', () => {
      assert.throws(() => toAdmin({ username: 7 }), TypeError);
    });

    test('the username is empty', () => {
      assert.throws(() => toAdmin({ username: '' }), TypeError);
    });
  });
});
