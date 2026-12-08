import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, keepTogether } from '../public/js/utils.js';

test('escapeHtml turns < into a symbol, not a tag', () => {
  assert.equal(escapeHtml('Trae <3 lápices'), 'Trae &lt;3 lápices');
});

test('keepTogether joins an operation so it does not break in two lines', () => {
  assert.equal(
    keepTogether('Dibuja (+1) + (-3) ya'),
    'Dibuja (+1)\u00a0+\u00a0(-3) ya',
  );
});
