// Class 72, congruent segments: numbers for "which segment measures the same
// as AB?". Pure logic: no screen, no Firebase.

/**
 * A segment on the grid, as squares across (dx) and squares up (dy).
 * @typedef {{ dx: number, dy: number }} SquareStep
 */

/**
 * Numbers for one question. Every segment is across or upright, so its
 * squares can be counted: a slanted one would need Pythagoras.
 * @param {(from: number, to: number) => number} randomBetween - Whole number
 *   between `from` and `to`, both included.
 * @returns {{ reference: SquareStep, options: SquareStep[], correct: number }}
 *   The segment to copy, e.g. `{ dx: 4, dy: 0 }` is 4 squares across, and the
 *   three options: one measures the same (its place is `correct`, 0 to 2),
 *   two do not.
 */
export function congruentNumbers(randomBetween) {
  // Up to 5, so one square more still fits in a cell
  const length = randomBetween(3, 5);
  const across = (squares) => ({ dx: squares, dy: 0 });
  const upright = (squares) => ({ dx: 0, dy: squares });
  // The right one is moved, and sometimes turned too
  const isTurned = randomBetween(0, 1) === 1;
  const sameWay = isTurned ? upright : across;
  const otherWay = isTurned ? across : upright;
  // The trap: the same way as the right one, one square more or less
  const isLonger = randomBetween(0, 1) === 1;
  const options = [
    sameWay(isLonger ? length + 1 : length - 1),
    otherWay(isLonger ? length - 1 : length + 1),
  ];
  const correct = randomBetween(0, 2);
  options.splice(correct, 0, sameWay(length));
  return { reference: across(length), options, correct };
}

/**
 * Where each segment goes on the grid: a 2 × 2 table of cells, 9 squares
 * across and 8 up each, so two segments never touch. Slot 0 is AB; slots 1
 * to 3 are the options, in order.
 * @param {{ reference: SquareStep, options: SquareStep[] }} numbers - From
 *   `congruentNumbers`.
 * @returns {{ from: { x: number, y: number }, to: { x: number, y: number } }[]}
 *   Both ends of every segment, in squares from the bottom-left corner.
 */
export function placeSegments({ reference, options }) {
  return [reference, ...options].map(({ dx, dy }, slot) => {
    const from = { x: (slot % 2) * 9, y: Math.floor(slot / 2) * 8 };
    return { from, to: { x: from.x + dx, y: from.y + dy } };
  });
}
