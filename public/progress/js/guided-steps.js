// Guided steps with help that fades, per pupil and per exercise (ADR 0151).

/**
 * How a pupil finished one step, to know how much help they needed.
 * @param {object} step
 * @param {number} step.attempts - Answers sent, counting the right one.
 * @param {number} step.hints - Hints the pupil opened.
 * @param {boolean} step.shown - Whether the solved step was shown.
 * @returns {'alone' | 'fixed' | 'hinted' | 'shown'} How the step ended.
 */
export function stepResult(step) {
  if (step.shown) return 'shown';
  if (step.hints > 0) return 'hinted';
  if (step.attempts > 1) return 'fixed';
  return 'alone';
}

/**
 * Whether a problem counts as solved with no help: fixing one's own slip
 * after the feedback is part of the skill, so 'fixed' counts too.
 * @param {string[]} results - What stepResult gave for each step.
 * @returns {boolean} True when no step needed a hint or the solution.
 */
export function solvedAlone(results) {
  return results.every((result) => result === 'alone' || result === 'fixed');
}

/**
 * The level of guidance for the next problem: 1 shows every question,
 * 2 only the step labels, 3 only the problem.
 * @param {number} level - The level of the problem just finished.
 * @param {string[]} results - What stepResult gave for each step.
 * @returns {number} The level for the next problem.
 */
export function nextLevel(level, results) {
  if (solvedAlone(results)) return Math.min(level + 1, 3);
  if (results.includes('shown')) return Math.max(level - 1, 1);
  return level;
}

/**
 * Whether the pupil reached the goal of the exercise: the last two problems
 * solved alone at level 3.
 * @param {{level: number, results: string[]}[]} tries - Every problem tried,
 *   oldest first.
 * @returns {boolean} True when the goal is reached.
 */
export function goalReached(tries) {
  if (tries.length < 2) return false;
  return tries
    .slice(-2)
    .every((attempt) => attempt.level === 3 && solvedAlone(attempt.results));
}

/**
 * How many hints the pupil can open on a step. Help is earned by trying:
 * each try (a wrong answer or «No sé») opens one more. The third hint is
 * the solved step, so there is nothing after it.
 * @param {number} wrongTries - Wrong answers and «No sé» on this step.
 * @returns {number} Hints the pupil can open, from 0 to 3.
 */
export function hintsOpen(wrongTries) {
  return Math.min(wrongTries, 3);
}

/**
 * The level of guidance for the next problem, from the saved tries.
 * @param {{level: number, results: string[]}[]} tries - Every problem tried,
 *   oldest first.
 * @returns {number} 1 for a new pupil, else what the last problem earned.
 */
export function currentLevel(tries) {
  if (tries.length === 0) return 1;
  const last = tries.at(-1);
  return nextLevel(last.level, last.results);
}
