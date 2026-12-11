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

test('keepTogether keeps the value of a letter on one line', () => {
  assert.equal(keepTogether('cuando x = −4.'), 'cuando x\u00a0=\u00a0−4.');
  assert.equal(keepTogether('Si a = 3'), 'Si a\u00a0=\u00a03');
  assert.equal(keepTogether('value="x = 2"'), 'value="x = 2"');
});

test('keepTogether keeps a square and a product of letters on one line', () => {
  assert.equal(keepTogether('a² = 25'), 'a²\u00a0=\u00a025');
  assert.equal(keepTogether('−(a × a)'), '−(a\u00a0×\u00a0a)');
});

test('keepTogether keeps a sum of numbers or letters on one line', () => {
  assert.equal(keepTogether('3 + (−5)'), '3 + (−5)');
  assert.equal(keepTogether('x − 2y'), 'x − 2y');
});
