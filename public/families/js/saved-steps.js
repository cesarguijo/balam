/**
 * @file How far each child is inside a class (ADR 0054): the exercises
 * practiced on the phone, and the ones done in the notebook. Saved only on
 * the phone: it costs no reads and counts for no grade. Logging out erases it.
 */

const KEYS = {
  practiced: 'families-practiced',
  done: 'families-done',
};

/** @typedef {keyof typeof KEYS} StepKind */

/**
 * Reads one list of every child. A damaged copy counts as empty.
 * @param {StepKind} kind
 * @returns {Record<string, string[]>} Exercise ids of each child.
 */
function readSaved(kind) {
  try {
    return JSON.parse(localStorage.getItem(KEYS[kind]) ?? '{}') ?? {};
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
  return readSaved(kind)[childId] ?? [];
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
    JSON.stringify({ ...readSaved(kind), [childId]: [...ids] }),
  );
}

/** Erases everything, on logout. */
export function clearSteps() {
  for (const key of Object.values(KEYS)) localStorage.removeItem(key);
}
