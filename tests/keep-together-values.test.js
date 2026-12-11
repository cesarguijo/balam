import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keepTogether } from '../public/js/utils.js';

test('keep together: the value of a button is not touched', () => {
  const button = '<button value="(−1) × (−8) − 4">(−1) × (−8) − 4</button>';
  assert.equal(
    keepTogether(button),
    '<button value="(−1) × (−8) − 4">(−1)\u00a0×\u00a0(−8) − 4</button>',
  );
});
