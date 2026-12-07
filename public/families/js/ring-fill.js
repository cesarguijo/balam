/**
 * @file Which parts of a progress ring are new since the family last saw it,
 * to fill them slowly. Pure: it knows nothing about the screen.
 */

/**
 * Compares a ring with what it had before.
 * @param {number} before - How much was filled, where the circle measures 100.
 * @param {number[]} lengths - How long each filled arc is now, in order.
 * @returns {{ index: number, from: number, to: number }[]} The arcs that
 * grow: which one, and how long it starts and ends.
 * @example
 * newArcs(30, [30, 30]); // [{ index: 1, from: 0, to: 30 }]
 */
export function newArcs(before, lengths) {
  const arcs = [];
  let start = 0;
  lengths.forEach((length, index) => {
    if (start + length > before + 0.01) {
      arcs.push({ index, from: Math.max(before - start, 0), to: length });
    }
    start += length;
  });
  return arcs;
}
