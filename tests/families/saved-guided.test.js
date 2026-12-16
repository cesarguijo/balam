import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  clearSteps,
  getGuidedTries,
  saveGuidedTry,
} from '../../public/families/js/saved-steps.js';

beforeEach(() => {
  const saved = new Map();
  globalThis.localStorage = /** @type {any} */ ({
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: (key) => saved.delete(key),
  });
});

const first = { level: 1, results: ['alone', 'fixed'] };
const second = { level: 2, results: ['shown', 'alone'] };

test('guided tries: kept in order, per child and per exercise', () => {
  saveGuidedTry('ana', 'g7-c071-e2', first);
  saveGuidedTry('ana', 'g7-c071-e2', second);
  assert.deepEqual(getGuidedTries('ana', 'g7-c071-e2'), [first, second]);
  assert.deepEqual(getGuidedTries('ana', 'g7-c071-e3'), []);
  assert.deepEqual(getGuidedTries('luis', 'g7-c071-e2'), []);
});

test('guided tries: logout erases them', () => {
  saveGuidedTry('ana', 'g7-c071-e2', first);
  clearSteps();
  assert.deepEqual(getGuidedTries('ana', 'g7-c071-e2'), []);
});
