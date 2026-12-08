// Which lesson the banner of the path names (ADR 0068).

/**
 * Gives the last lesson that already reached the banner.
 * @param {number[]} starts - Where each lesson begins on the screen, in order,
 *   e.g. `[-600, 140]`.
 * @param {number} line - Where the banner ends, e.g. `140`.
 * @returns {number} Its position in `starts`; 0 while none has reached it.
 */
export function lessonOnTop(starts, line) {
  return Math.max(
    0,
    starts.findLastIndex((start) => start <= line),
  );
}
