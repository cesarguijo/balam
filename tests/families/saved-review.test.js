import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  clearSteps,
  getTopicsToReview,
  saveTopicsToReview,
} from '../../public/families/js/saved-steps.js';

beforeEach(() => {
  const saved = new Map();
  globalThis.localStorage = /** @type {any} */ ({
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: (key) => saved.delete(key),
  });
});

const order = { classId: 'g7-c007', name: 'Comparar números' };
const line = { classId: 'g7-c006', name: 'Recta numérica' };

test('topics to review: joins the exams, in class order, once each', () => {
  saveTopicsToReview('ana', 'g7-c029', [order, line]);
  saveTopicsToReview('ana', 'g7-c028', [line]);
  assert.deepEqual(getTopicsToReview('ana'), [line, order]);
});

test('topics to review: a new try replaces the exam, and logout erases', () => {
  saveTopicsToReview('ana', 'g7-c029', [order]);
  saveTopicsToReview('ana', 'g7-c029', []);
  assert.deepEqual(getTopicsToReview('ana'), []);
  saveTopicsToReview('ana', 'g7-c029', [order]);
  clearSteps();
  assert.deepEqual(getTopicsToReview('ana'), []);
});
