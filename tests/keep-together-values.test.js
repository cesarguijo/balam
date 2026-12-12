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

test('keep together: equations with two steps stay whole', () => {
  const nb = (text) => text.replaceAll(' ', ' ');
  assert.equal(keepTogether('x − 5 + 5 = 2 + 5'), nb('x − 5 + 5 = 2 + 5'));
  assert.equal(
    keepTogether('Sumamos 5: x − 5 + 5.'),
    `Sumamos 5: ${nb('x − 5 + 5')}.`,
  );
});
