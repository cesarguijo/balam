/**
 * @file How far each child is inside a class (ADR 0054): the exercises
 * practiced on the phone, and the ones done in the notebook. Also their
 * mistakes, to order the review (ADR 0063). Saved only on the phone: it costs
 * no reads and counts for no grade. Logging out erases it.
 */

import { updateMistakes } from './learn.js';

const MISTAKES_KEY = 'families-mistakes';

const KEYS = {
  practiced: 'families-practiced',
  done: 'families-done',
};

/** @typedef {keyof typeof KEYS} StepKind */

/**
 * Reads what is saved of every child. A damaged copy counts as empty.
 * @param {string} key - Where it is saved.
 * @returns {Record<string, any>} One entry per child.
 */
function readSaved(key) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

/**
 * Gives the exercises a child practiced, or did in the notebook.
 * @param {StepKind} kind
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @returns {string[]} From `exerciseId`, e.g. ['g7-c005-e9'].
 */
export function getSteps(kind, childId) {
  return readSaved(KEYS[kind])[childId] ?? [];
}

/**
 * Saves an exercise as practiced, or as done in the notebook.
 * @param {StepKind} kind
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} id - From `exerciseId`, e.g. 'g7-c005-e9'.
 */
export function saveStep(kind, childId, id) {
  const ids = new Set([...getSteps(kind, childId), id]);
  localStorage.setItem(
    KEYS[kind],
    JSON.stringify({ ...readSaved(KEYS[kind]), [childId]: [...ids] }),
  );
}

/**
 * Gives the mistakes of a child.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @returns {Record<string, number>} Count of each exercise id.
 */
export function getMistakes(childId) {
  return readSaved(MISTAKES_KEY)[childId] ?? {};
}

/**
 * Saves a mistake in an exercise, or a practice of it without any.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} id - From `exerciseId`, e.g. 'g7-c005-e9'.
 * @param {boolean} isRight - False for a mistake.
 */
export function saveMistake(childId, id, isRight) {
  const mistakes = getMistakes(childId);
  const count = updateMistakes(mistakes[id] ?? 0, isRight);
  localStorage.setItem(
    MISTAKES_KEY,
    JSON.stringify({
      ...readSaved(MISTAKES_KEY),
      [childId]: { ...mistakes, [id]: count },
    }),
  );
}

/** Erases everything, on logout. */
export function clearSteps() {
  for (const key of [...Object.values(KEYS), MISTAKES_KEY]) {
    localStorage.removeItem(key);
  }
}
