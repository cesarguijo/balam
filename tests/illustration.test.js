import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getHandAngle,
  getSignedMinutes,
} from '../public/components/illustration/illustration.js';

describe('getHandAngle', () => {
  test('now points to the 12', () => {
    assert.equal(getHandAngle(0), 0);
  });

  test('each minute after now turns 6 degrees clockwise', () => {
    assert.equal(getHandAngle(15), 90);
  });

  test('minutes before now turn back from the 12', () => {
    // 20 minutes before is where 40 minutes after would be
    assert.equal(getHandAngle(-20), 240);
  });

  test('a full hour comes back to the 12', () => {
    assert.equal(getHandAngle(60), 0);
  });
});

describe('getSignedMinutes', () => {
  test('after now has a plus sign', () => {
    assert.equal(getSignedMinutes(15), '+15');
  });

  test('before now has a minus sign', () => {
    assert.equal(getSignedMinutes(-20), '-20');
  });

  test('now has no sign', () => {
    assert.equal(getSignedMinutes(0), '0');
  });
});
