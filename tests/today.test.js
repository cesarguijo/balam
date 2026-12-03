import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { chooseToday } from '../public/js/today.js';

const now = new Date(2026, 11, 3);

describe('chooseToday', () => {
  test('without ?today= it is the real date', () => {
    assert.equal(chooseToday({ search: '', hostname: 'localhost', now }), now);
  });

  test('on this computer ?today= pretends that day', () => {
    for (const hostname of ['localhost', '127.0.0.1']) {
      const day = chooseToday({ search: '?today=2027-02-22', hostname, now });
      assert.deepEqual(day, new Date(2027, 1, 22));
    }
  });

  test('on the real site ?today= is ignored', () => {
    const day = chooseToday({
      search: '?today=2027-02-22',
      hostname: 'balam-math.web.app',
      now,
    });
    assert.equal(day, now);
  });

  test('a badly written date is ignored', () => {
    for (const search of ['?today=', '?today=22-02-2027', '?today=mañana']) {
      assert.equal(chooseToday({ search, hostname: 'localhost', now }), now);
    }
  });
});
