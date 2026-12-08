import test from 'node:test';
import assert from 'node:assert';
import { checkJumps, jumpMessage } from '../../public/progress/js/number-line-jumps.js';

test('checkJumps', async (t) => {
  await t.test('right: two positive jumps sum to answer', () => {
    assert.equal(checkJumps([1, 3], 4), 'right');
  });

  await t.test('right: negative and positive sum to answer', () => {
    assert.equal(checkJumps([-3, 5], 2), 'right');
  });

  await t.test('right: two negative jumps sum to answer', () => {
    assert.equal(checkJumps([-3, -1], -4), 'right');
  });

  await t.test('wrong: sum does not match answer', () => {
    assert.equal(checkJumps([2, 2], 5), 'wrong');
  });

  await t.test('missing: first jump is zero', () => {
    assert.equal(checkJumps([0, 3], 3), 'missing');
  });

  await t.test('missing: second jump is zero', () => {
    assert.equal(checkJumps([2, 0], 2), 'missing');
  });

  await t.test('missing: not an array', () => {
    assert.equal(checkJumps('not an array', 4), 'missing');
  });

  await t.test('missing: array with wrong length', () => {
    assert.equal(checkJumps([1], 1), 'missing');
    assert.equal(checkJumps([1, 2, 3], 6), 'missing');
  });
});

test('jumpMessage', async (t) => {
  await t.test('returns the right message for each result', () => {
    assert.equal(jumpMessage('right'), 'practice.jumps-right');
    assert.equal(jumpMessage('missing'), 'practice.jumps-missing');
    assert.equal(jumpMessage('wrong'), 'practice.jumps-wrong');
  });
});
