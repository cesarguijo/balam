import { test } from 'node:test';
import assert from 'node:assert/strict';

import { spokenText } from '../public/js/speech.js';

test('says the operations in words', () => {
  assert.equal(spokenText('¿Cuánto es 12 ÷ 3?'), '¿Cuánto es 12 entre 3?');
  assert.equal(spokenText('3 × 4 = 12'), '3 por 4 es igual a 12');
});

test('says signs and degrees', () => {
  assert.equal(spokenText('-15 °C'), 'menos 15 grados');
  assert.equal(spokenText('+5'), 'más 5');
});

test('inside parentheses the sign is part of the number', () => {
  assert.equal(
    spokenText('(-2) + (+6)'),
    'negativo 2 más positivo 6',
  );
  assert.equal(spokenText('(+5) - (-3)'), 'positivo 5 menos negativo 3');
  assert.equal(spokenText('se deja el (-)'), 'se deja el negativo');
});

test('keeps the hyphen inside a word', () => {
  assert.equal(spokenText('teórico-práctico'), 'teórico-práctico');
});

test('drops tags and reads a stacked fraction', () => {
  assert.equal(
    spokenText('<math><mfrac><mn>12</mn><mn>3</mn></mfrac></math>&nbsp;<br />'),
    '12 sobre 3',
  );
});
