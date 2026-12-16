/**
 * Checks for the guided steps of exercise 2.2 (ADR 0151): G is on FH, so
 * FG + GH = FH. Segments go by their role, not their letters:
 * - `whole`: FH, the whole segment.
 * - `known`: GH, the part we know.
 * - `unknown`: FG, the part we look for.
 */

/**
 * Step 1: the pupil puts the known lengths on the figure.
 * @param {{ whole: number | null, known: number | null, unknown: number | null }} labels -
 *   The number on each segment, or null if it has none.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {'right' | 'whole-on-unknown' | 'wrong'} How the step went.
 */
export function checkLabels(labels, numbers) {
  // «9 es todo FH, de F a H»
  if (labels.unknown === numbers.whole) return 'whole-on-unknown';
  const isRight =
    labels.whole === numbers.whole &&
    labels.known === numbers.known &&
    labels.unknown === null;
  return isRight ? 'right' : 'wrong';
}

/**
 * Step 2: the pupil writes with tiles how the three lengths are related.
 * @param {string[]} tiles - The tiles in order, segments by their role, e.g.
 *   ['unknown', '+', 'known', '=', 'whole'] for FG + GH = FH.
 * @returns {'right' | 'whole-as-part' | 'wrong'} How the step went.
 */
export function checkRelation(tiles) {
  const sides = splitSides(tiles);
  const sum = sides.find((side) => side.includes('+'));
  // «FH contiene a los otros dos»
  if (sum?.includes('whole')) return 'whole-as-part';
  const alone = sides.find((side) => side !== sum);
  // FG + GH or GH + FG on one side, FH alone on the other
  const isRight =
    sum?.length === 3 &&
    sum[1] === '+' &&
    sum.includes('known') &&
    sum.includes('unknown') &&
    alone?.length === 1 &&
    alone[0] === 'whole';
  return isRight ? 'right' : 'wrong';
}

/**
 * Step 3: the pupil changes GH and FH for their lengths in FG + GH = FH.
 * @param {{ known: number, whole: number }} values - What the pupil wrote for
 *   GH and for FH.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {'right' | 'swapped' | 'wrong'} How the step went. On `swapped`
 *   the screen marks each segment on the figure.
 */
export function checkValues(values, numbers) {
  if (values.known === numbers.known && values.whole === numbers.whole) {
    return 'right';
  }
  if (values.known === numbers.whole && values.whole === numbers.known) {
    return 'swapped';
  }
  return 'wrong';
}

/**
 * Step 4: the pupil leaves FG alone on one side, e.g. FG = 9 − 2.
 * @param {(string | number)[]} tiles - The tiles in order: 'unknown' for FG,
 *   the lengths as numbers, and the signs '+', '−' and '='.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {'right' | 'kept-plus' | 'wrong'} How the step went.
 */
export function checkIsolated(tiles, numbers) {
  const sides = splitSides(tiles);
  const alone = sides.find(
    (side) => side.length === 1 && side[0] === 'unknown',
  );
  if (alone === undefined) return 'wrong';
  const other = sides.find((side) => side !== alone);
  if (other.length !== 3) return 'wrong';
  const [first, sign, second] = other;
  // «El 2 sumaba: pasa restando», whichever number comes first
  const hasBoth =
    other.includes(numbers.whole) && other.includes(numbers.known);
  if (sign === '+' && hasBoth) return 'kept-plus';
  const isRight =
    first === numbers.whole && sign === '−' && second === numbers.known;
  return isRight ? 'right' : 'wrong';
}

/**
 * Step 5: the pupil writes how long FG is and checks it with the figure.
 * @param {number} answer - The length the pupil wrote.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {'right' | 'too-long' | 'wrong'} How the step went.
 */
export function checkAnswer(answer, numbers) {
  if (answer === numbers.whole - numbers.known) return 'right';
  // «FG es parte de FH: no puede pasar de 9». Mostly 9 + 2 = 11
  if (answer > numbers.whole) return 'too-long';
  return 'wrong';
}

/**
 * The tiles before and after the '='.
 * @param {(string | number)[]} tiles
 * @returns {(string | number)[][]} The left side and the right side.
 */
function splitSides(tiles) {
  const equals = tiles.indexOf('=');
  return [tiles.slice(0, equals), tiles.slice(equals + 1)];
}
