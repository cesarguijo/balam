// Piles and holes (ADR 0116): each term is a row of blocks of the same size.
// A positive term is piles above the ground, a negative one holes below it.
// A pile fills the hole under it, so that column becomes flat ground (0).

/**
 * The columns of the drawing, left to right. The piles and the holes both
 * start at the left, so each pile sits right above a hole while there are
 * both; those columns cancel.
 * @param {number[]} coefficients - The coefficient of each term, in the order
 *   of the expression, e.g. [1, -6] for x − 6x.
 * @returns {{ pile: number | null, hole: number | null, isCancelled: boolean }[]}
 *   For each column, which term the pile and the hole come from (its index),
 *   or null if there is none, and whether they fill each other.
 * @example
 * pileColumns([1, -3]);
 * // [{ pile: 0, hole: 1, isCancelled: true },
 * //  { pile: null, hole: 1, isCancelled: false },
 * //  { pile: null, hole: 1, isCancelled: false }]
 */
export function pileColumns(coefficients) {
  const piles = [];
  const holes = [];
  coefficients.forEach((coefficient, term) => {
    const side = coefficient > 0 ? piles : holes;
    for (let block = 0; block < Math.abs(coefficient); block += 1) {
      side.push(term);
    }
  });
  const width = Math.max(piles.length, holes.length);
  const cancelled = Math.min(piles.length, holes.length);
  return Array.from({ length: width }, (_, column) => ({
    pile: piles[column] ?? null,
    hole: holes[column] ?? null,
    isCancelled: column < cancelled,
  }));
}

/**
 * How many taps it takes to move the blocks (ADR 0117). With the same sign,
 * each block of the second group joins the first one; with opposite signs,
 * each block that has a hole under it drops into it.
 * @param {number[]} coefficients - The two terms, e.g. [4, 3] or [1, -5].
 * @returns {number} The taps.
 * @example
 * moveCount([4, 3]); // 3
 * moveCount([1, -5]); // 1
 */
export function moveCount([first, second]) {
  return Math.sign(first) === Math.sign(second)
    ? Math.abs(second)
    : Math.min(Math.abs(first), Math.abs(second));
}

/**
 * The size of each group after some blocks joined the first one.
 * @param {number[]} coefficients - Two terms with the same sign.
 * @param {number} moved - Taps so far.
 * @returns {number[]} The two coefficients, or one once all have joined.
 * @example
 * groupsAfter([4, 3], 1); // [5, 2]
 * groupsAfter([4, 3], 3); // [7]
 */
export function groupsAfter([first, second], moved) {
  const step = Math.sign(first) * moved;
  const left = second - step;
  return left === 0 ? [first + step] : [first + step, left];
}

/**
 * Splits the terms by the height of their blocks (the letter; a number alone
 * has none), as only blocks of the same height join. The taps finish one
 * height before the next one.
 * @param {{ coefficient: number | string, letter: string }[]} terms - Two
 *   terms of each height at most, in the order of the expression.
 * @param {number | 'all'} moved - Taps so far.
 * @returns {{ indices: number[], coefficients: number[], taps: number }[]}
 *   For each height, in order of first appearance: its terms and its taps.
 * @example
 * // −5x + 4 + 3x − 1 after 4 taps
 * heightGroups(terms, 4);
 * // [{ indices: [0, 2], coefficients: [-5, 3], taps: 3 },
 * //  { indices: [1, 3], coefficients: [4, -1], taps: 1 }]
 */
export function heightGroups(terms, moved) {
  const letters = [...new Set(terms.map(({ letter }) => letter))];
  let left = moved === 'all' ? Infinity : moved;
  return letters.map((height) => {
    const indices = terms.flatMap(({ letter }, index) =>
      letter === height ? [index] : [],
    );
    const coefficients = indices.map((index) =>
      Number(terms[index].coefficient),
    );
    const needed = indices.length === 2 ? moveCount(coefficients) : 0;
    const taps = Math.min(left, needed);
    left -= taps;
    return { indices, coefficients, taps };
  });
}
