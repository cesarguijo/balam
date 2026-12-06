import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  ORDER_TAGS,
  nextTag,
  tagId,
} from '../../public/teachers/js/order-tags.js';

describe('ORDER_TAGS', () => {
  test('goes from the lowest to the highest', () => {
    assert.deepEqual(ORDER_TAGS, ['B', 'MB', 'S']);
  });
});

describe('nextTag', () => {
  test('tags a class that had no tag', () => {
    assert.equal(nextTag(null, 'MB'), 'MB');
  });

  test('tapping another tag replaces the old one', () => {
    assert.equal(nextTag('B', 'S'), 'S');
  });

  test('tapping the same tag takes it off', () => {
    assert.equal(nextTag('MB', 'MB'), null);
  });
});

describe('tagId', () => {
  test('joins the student and the class', () => {
    assert.equal(tagId('child-1', 'g7-c003'), 'child-1:g7-c003');
  });
});
