import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBackup,
  fitInside,
  readBackup,
} from '../../public/admin/js/photos.js';

describe('fitInside', () => {
  test('keeps a photo that already fits', () => {
    assert.deepEqual(fitInside(200, 150, 320), { width: 200, height: 150 });
  });

  test('shrinks a wide photo so its long side is maxSide', () => {
    assert.deepEqual(fitInside(4000, 3000, 320), { width: 320, height: 240 });
  });

  test('shrinks a tall photo so its long side is maxSide', () => {
    assert.deepEqual(fitInside(3000, 4000, 320), { width: 240, height: 320 });
  });

  test('rounds to whole pixels', () => {
    assert.deepEqual(fitInside(1000, 333, 320), { width: 320, height: 107 });
  });
});

describe('backup file', () => {
  const photos = {
    a1: 'data:image/jpeg;base64,AAA',
    b2: 'data:image/jpeg;base64,BBB',
  };

  test('reading what was built gives the same photos', () => {
    assert.deepEqual(readBackup(buildBackup(photos)), photos);
  });

  test('an empty backup is valid', () => {
    assert.deepEqual(readBackup(buildBackup({})), {});
  });

  test('rejects text that is not JSON', () => {
    assert.throws(() => readBackup('hello'), /not a Balam photo backup/);
  });

  test('rejects JSON from another kind of file', () => {
    assert.throws(
      () => readBackup('{"version":1}'),
      /not a Balam photo backup/,
    );
  });

  test('ignores entries that are not images', () => {
    const text = JSON.stringify({
      kind: 'balam-photos',
      version: 1,
      photos: {
        a1: 'data:image/jpeg;base64,AAA',
        b2: 'javascript:alert(1)',
        c3: 5,
      },
    });
    assert.deepEqual(readBackup(text), { a1: 'data:image/jpeg;base64,AAA' });
  });
});
