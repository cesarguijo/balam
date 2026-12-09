import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawPracticeDone } from '../../public/families/screens/task/complete.js';

test('practice done: celebrates and says what comes next', () => {
  const html = drawPracticeDone(1, 2);
  assert.ok(html.includes('¡Práctica lista!'));
  assert.ok(html.includes('complete__jaguar'));
  assert.ok(html.includes('complete__next'));
  // The card counts the practices: 1 of 2
  assert.ok(html.includes('1 <small>de 2</small>'));
  assert.ok(html.includes('Falta una práctica para llegar a la tarea.'));
});

test('practice done: with more than one left, it says how many', () => {
  assert.ok(
    drawPracticeDone(1, 3).includes(
      'Faltan 2 prácticas para llegar a la tarea.',
    ),
  );
});

test('practice done: each practice gets another message', () => {
  const message = (part) =>
    drawPracticeDone(part, 5).match(/complete__message">([^<]*)/)[1];
  assert.notEqual(message(1), message(2));
});
