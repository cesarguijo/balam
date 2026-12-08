import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getHandAngle,
  getSignedMinutes,
  illustration,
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

describe('nested sets', () => {
  /** The HTML of one box, without the boxes inside it. */
  const boxOf = (html, kind) =>
    html.split(`nested-sets__box--${kind}`)[1].split('nested-sets__box--')[0];

  test('draws the three boxes, one inside the other, with no number', () => {
    const html = illustration('nested-sets');
    assert.ok(html.indexOf('--rational') < html.indexOf('--integer'));
    assert.ok(html.indexOf('--integer') < html.indexOf('--natural'));
    assert.ok(!html.includes('nested-sets__number'));
  });

  test('writes the number in its box only', () => {
    const html = illustration({ name: 'nested-sets', value: '-15', kind: 'integer' });
    assert.match(boxOf(html, 'integer'), /nested-sets__number">-15</);
    assert.equal(html.split('nested-sets__number').length, 2);
  });
});

describe('number line with points', () => {
  const line = { name: 'number-line-points', from: -3, to: 3, step: 0.5 };

  test('draws one mark per step', () => {
    const html = illustration(line);
    assert.equal(html.split('v12').length - 1, 7); // whole numbers
    assert.equal(html.split('v8').length - 1, 6); // halves
  });

  test('draws each point with its kind', () => {
    const html = illustration({
      ...line,
      points: [
        { at: 1.5, kind: 'chosen' },
        { at: -1.5, kind: 'right' },
      ],
    });
    assert.ok(html.includes('illustration__point--chosen'));
    assert.ok(html.includes('illustration__point--right'));
  });
});
