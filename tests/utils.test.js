import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../public/js/utils.js';

test('escapeHtml turns < into a symbol, not a tag', () => {
  assert.equal(escapeHtml('Trae <3 lápices'), 'Trae &lt;3 lápices');
});
