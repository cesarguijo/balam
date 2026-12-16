/**
 * @file How far each child is inside a class (ADR 0054): the exercises
 * practiced on the phone, and the ones done in the notebook. Also their
 * mistakes, to order the review (ADR 0063), and the topics missed in a unit
 * exam (ADR 0129). Saved only on the phone: it costs
 * no reads and counts for no grade. Logging out erases it.
 */

import { updateMistakes } from './learn.js';

const MISTAKES_KEY = 'families-mistakes';
const REVIEW_KEY = 'families-to-review';
const EXAMS_KEY = 'families-exams';
const GUIDED_KEY = 'families-guided';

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

/** @typedef {{ classId: string, name: string }} Topic */

/**
 * Gives the topics a child should review, from every unit exam.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @returns {Topic[]} Once each, in class order.
 */
export function getTopicsToReview(childId) {
  const exams = readSaved(REVIEW_KEY)[childId] ?? {};
  const topics = /** @type {Topic[]} */ (Object.values(exams).flat());
  const once = new Map(topics.map((topic) => [topic.classId, topic]));
  return [...once.values()].sort((a, b) => a.classId.localeCompare(b.classId));
}

/**
 * Saves what was missed in one exam. A new try replaces the one before.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} examId - Class of the exam, e.g. 'g7-c029'.
 * @param {Topic[]} topics - Empty if everything was right.
 */
export function saveTopicsToReview(childId, examId, topics) {
  const all = readSaved(REVIEW_KEY);
  localStorage.setItem(
    REVIEW_KEY,
    JSON.stringify({
      ...all,
      [childId]: { ...all[childId], [examId]: topics },
    }),
  );
}

/**
 * Gives the last result of each unit exam of a child.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @returns {Record<string, { mistakes: number, total: number }>} By class id.
 */
export function getExamResults(childId) {
  return readSaved(EXAMS_KEY)[childId] ?? {};
}

/**
 * Saves the result of one exam, for the practice score of the unit.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} examId - Class of the exam, e.g. 'g7-c029'.
 * @param {{ mistakes: number, total: number }} result
 */
export function saveExamResult(childId, examId, result) {
  localStorage.setItem(
    EXAMS_KEY,
    JSON.stringify({
      ...readSaved(EXAMS_KEY),
      [childId]: { ...getExamResults(childId), [examId]: result },
    }),
  );
}

/**
 * Gives every try of a child on a whole guided problem (ADR 0151).
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} id - From `exerciseId`, e.g. 'g7-c071-e2'.
 * @returns {GuidedTry[]} The oldest first.
 */
export function getGuidedTries(childId, id) {
  return readSaved(GUIDED_KEY)[childId]?.[id] ?? [];
}

/**
 * Saves a finished whole problem: it sets the level of the next one.
 * @param {string} childId - The child's id, e.g. 'ana-123'.
 * @param {string} id - From `exerciseId`, e.g. 'g7-c071-e2'.
 * @param {GuidedTry} attempt - The level used and how each step went.
 */
export function saveGuidedTry(childId, id, attempt) {
  const saved = readSaved(GUIDED_KEY);
  const tries = [...getGuidedTries(childId, id), attempt];
  localStorage.setItem(
    GUIDED_KEY,
    JSON.stringify({ ...saved, [childId]: { ...saved[childId], [id]: tries } }),
  );
}

/** @typedef {{ level: number, results: string[] }} GuidedTry */

/** Erases everything, on logout. */
export function clearSteps() {
  for (const key of [
    ...Object.values(KEYS),
    MISTAKES_KEY,
    REVIEW_KEY,
    EXAMS_KEY,
    GUIDED_KEY,
  ]) {
    localStorage.removeItem(key);
  }
}
