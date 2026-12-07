import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BALAM_MESSAGES,
  messageAt,
  momentOf,
} from '../../public/families/js/balam-messages.js';
import { messages } from '../../public/js/i18n/es.js';

describe('momentOf', () => {
  test('tells the first answer from the review', () => {
    assert.equal(momentOf(true, false), 'right');
    assert.equal(momentOf(false, false), 'wrong');
    assert.equal(momentOf(true, true), 'reviewRight');
    assert.equal(momentOf(false, true), 'reviewWrong');
  });
});

describe('messageAt', () => {
  test('takes turns and starts over, without repeating in between', () => {
    const { right } = BALAM_MESSAGES;
    const seen = right.map((_key, turn) => messageAt('right', turn));
    assert.deepEqual(seen, right);
    assert.equal(messageAt('right', right.length), right[0]);
  });
});

test('every message is in the catalog', () => {
  for (const key of Object.values(BALAM_MESSAGES).flat()) {
    assert.ok(messages[key], key);
  }
});
