import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillTemplate, mirrorLine } from '../../public/progress/js/practice.js';

const line = { name: 'number-line-mirror', from: -5, to: 5, at: 3 };

test('mirrorLine without the mirror has no mirror and no reflection', () => {
  assert.equal(mirrorLine(line, false).placed, false);
});

test('mirrorLine with the mirror adds the flipped arrow', () => {
  assert.equal(mirrorLine(line, true).placed, true);
  assert.equal(mirrorLine(line, true).at, 3);
});

test('a signs case with mirror keeps it in the question', () => {
  const template = {
    type: 'signs',
    cases: [
      {
        mirror: true,
        prompt: 'La flecha está en +3.',
        illustration: line,
        options: ['En -3', 'En +3'],
        ifRight: '¡Correcto!',
        solution: 'Es -3.',
      },
    ],
  };
  assert.equal(fillTemplate(template, undefined, 0).mirror, true);
});
