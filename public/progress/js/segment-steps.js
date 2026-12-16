/**
 * Checks for the guided steps of exercise 2.2 (ADR 0151): G is on FH, so
 * FG + GH = FH. Segments go by their role, not their letters:
 * - `whole`: FH, the whole segment.
 * - `known`: GH, the part we know.
 * - `unknown`: FG, the part we look for.
 */

/**
 * What a step alone finds on the figure (ADR 0152): what the steps before it
 * give. Step 1 puts the lengths on it, so it starts empty; every later step
 * starts with them in their place.
 * @param {string} step - The step practiced alone, e.g. 'relation'.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {{ unknown: null, known: number | null, whole: number | null }}
 *   The number on each place of the figure.
 */
export function givenLabels(step, numbers) {
  // The whole problem starts from scratch too
  if (step === 'labels' || step === 'whole') {
    return { unknown: null, known: null, whole: null };
  }
  return { unknown: null, known: numbers.known, whole: numbers.whole };
}

/**
 * Drawing (ADR 0151): the pupil draws the segment on the board, a point on it
 * and names the three points. Horizontal, so it fits the phone with its
 * lengths. Either end may be drawn first.
 * @param {{ points: { name: string | null, x: number, y: number }[],
 *   segments: [number, number][] }} drawing - Points in squares of the grid;
 *   each segment joins two points, by their index.
 * @param {string[]} letters - The letters in order along the segment, e.g.
 *   ['P', 'Q', 'R']: first and last are the ends, the middle one is on it.
 * @param {{ half?: number }} [options] - `half` (class 72): the length of each
 *   half, one square for each cm. The point must be halfway.
 * @returns {'right' | 'no-segment' | 'slanted' | 'wrong-length' | 'point-off' |
 *   'not-middle' | 'unnamed' | 'letters-swapped'} How the drawing went.
 */
export function checkDrawing(drawing, letters, { half } = {}) {
  const [ends] = drawing.segments;
  if (ends === undefined) return 'no-segment';
  const [a, b] = ends.map((index) => drawing.points[index]);
  if (a.y !== b.y) return 'slanted';
  const left = Math.min(a.x, b.x);
  const right = Math.max(a.x, b.x);
  const isMidpoint = half !== undefined;
  if (isMidpoint && right - left !== 2 * half) return 'wrong-length';
  // On the segment: same row, strictly between its ends
  const middle = drawing.points.find(
    (one) => one.y === a.y && one.x > left && one.x < right,
  );
  if (middle === undefined) return 'point-off';
  if (isMidpoint && middle.x !== (left + right) / 2) return 'not-middle';
  if ([a, b, middle].some((one) => one.name === null)) return 'unnamed';
  const [first, inside, last] = letters;
  const endsRight =
    [a.name, b.name].sort().join() === [first, last].sort().join();
  return endsRight && middle.name === inside ? 'right' : 'letters-swapped';
}

/**
 * The drawing is made in three small steps (ADR 0151): the segment, then the
 * point on it, then the letters. This says which one the pupil is on.
 * @param {Drawing} drawing - As in `checkDrawing`.
 * @param {{ half?: number }} [options] - As in `checkDrawing`.
 * @returns {'segment' | 'point' | 'letters'} The step.
 */
export function figureStage(drawing, options) {
  const result = checkDrawing(drawing, [], options);
  if (['no-segment', 'slanted', 'wrong-length'].includes(result))
    return 'segment';
  if (isTooShort(drawing)) return 'segment';
  return ['point-off', 'not-middle'].includes(result) ? 'point' : 'letters';
}

/**
 * What to say while drawing, before the letters.
 * @param {Drawing} drawing - As in `checkDrawing`.
 * @param {{ half?: number }} [options] - As in `checkDrawing`.
 * @returns {'slanted' | 'wrong-length' | 'short' | 'point-off' | 'not-middle' | null}
 *   The mistake, or null if there is nothing wrong yet.
 */
export function stageMistake(drawing, options) {
  const result = checkDrawing(drawing, [], options);
  if (result === 'no-segment') return null;
  if (result === 'slanted' || result === 'wrong-length') return result;
  if (isTooShort(drawing)) return 'short';
  if (result === 'not-middle') return result;
  // Only the two ends: the pupil has not put the point yet
  const hasPoint = drawing.points.length > 2;
  return result === 'point-off' && hasPoint ? 'point-off' : null;
}

/** A segment of one square has no crossing between its ends. */
function isTooShort({ points, segments }) {
  const [a, b] = segments[0].map((index) => points[index]);
  return Math.abs(a.x - b.x) < 2;
}

/**
 * A new segment or point takes the place of the one before, so there is only
 * one of each on the board.
 * @param {Drawing} drawing - With the new figure in it, last.
 * @param {'segment' | 'point'} added - What was just drawn.
 * @returns {number[]} The points that stay, by their index: the ends of the
 *   last segment and, after a point, that point.
 */
export function pointsToKeep(drawing, added) {
  const ends = drawing.segments.at(-1);
  return added === 'point' ? [...ends, drawing.points.length - 1] : [...ends];
}

/**
 * Drawing, letter by letter: what to mark on each point of the figure after
 * checking. Only the ends of the first segment and the point between them
 * get a mark; an end is right with either end letter.
 * @param {Drawing} drawing - As in `checkDrawing`.
 * @param {string[]} letters - The letters in order along the segment.
 * @returns {Record<number, 'right' | 'wrong'>} The mark of each point, by its
 *   index; empty when there is no figure yet.
 * @typedef {{ points: { name: string | null, x: number, y: number }[],
 *   segments: [number, number][] }} Drawing
 */
export function letterMarks(drawing, letters) {
  const [ends] = drawing.segments;
  if (ends === undefined) return {};
  const [first, inside, last] = letters;
  const marks = {};
  for (const index of ends) {
    const { name } = drawing.points[index];
    marks[index] = [first, last].includes(name) ? 'right' : 'wrong';
  }
  const [a, b] = ends.map((index) => drawing.points[index]);
  const middle = drawing.points.findIndex(
    (one) =>
      one.y === a.y && one.x > Math.min(a.x, b.x) && one.x < Math.max(a.x, b.x),
  );
  if (middle !== -1) {
    marks[middle] = drawing.points[middle].name === inside ? 'right' : 'wrong';
  }
  return marks;
}

/**
 * What the board shows, as `checkDrawing` reads it: points in squares of the
 * grid and each segment by the index of its two points.
 * @param {{ name: string | null, x: number, y: number }[]} points - In px.
 * @param {{ kind: string, points: object[] }[]} lines - The figures drawn;
 *   only segments count.
 * @param {number} gap - The side of a square, in px.
 * @returns {Drawing} The drawing.
 */
export function drawingFromBoard(points, lines, gap) {
  return {
    points: points.map(({ name, x, y }) => ({ name, x: x / gap, y: y / gap })),
    segments: lines
      .filter(({ kind }) => kind === 'segment')
      .map(({ points: ends }) => {
        const [a, b] = ends.map((end) => points.indexOf(end));
        return /** @type {[number, number]} */ ([a, b]);
      }),
  };
}

/** The smallest share of the figure a part may take: at 320 px it still
 * holds a number and can be tapped. */
const MIN_SHARE = 0.3;

/**
 * The whole problem (ADR 0151): the figure the lengths go on is the pupil's
 * own drawing, without the grid. It keeps the order of the letters and where
 * the point is, except next to an end, where it moves in.
 * @param {Drawing} drawing - One that `checkDrawing` found 'right'.
 * @param {string[]} letters - As in `checkDrawing`.
 * @param {('unknown' | 'known')[]} [parts] - The two parts when the first
 *   letter is on the left. In exercise 2.2 the unknown one touches it.
 * @returns {Figure} The figure.
 * @typedef {object} Figure
 * @property {string[]} points - The letters, from left to right.
 * @property {('unknown' | 'known')[]} parts - The two parts, from left to right.
 * @property {number} middle - Where the middle point goes: 0 is the left end,
 *   1 the right one.
 */
export function figureFromDrawing(
  drawing,
  letters,
  parts = ['unknown', 'known'],
) {
  const [first, inside] = letters;
  // The three points of the figure, from left to right
  const [left, middle, right] = drawing.points
    .filter(({ name }) => letters.includes(name))
    .sort((a, b) => a.x - b.x);
  const share = (middle.x - left.x) / (right.x - left.x);
  return {
    points: [left.name, inside, right.name],
    // Drawn the other way round, the parts trade places
    parts: left.name === first ? [...parts] : [...parts].reverse(),
    middle: Math.min(Math.max(share, MIN_SHARE), 1 - MIN_SHARE),
  };
}

/**
 * Step 1: the pupil puts the known lengths on the figure.
 * @param {{ whole: number | null, known: number | null, unknown: number | null }} labels -
 *   The number on each segment, or null if it has none.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {'right' | 'whole-misplaced' | 'known-misplaced' | 'missing'}
 *   How the step went: the mistake says which number is out of its place.
 */
export function checkLabels(labels, numbers) {
  const placed = Object.values(labels);
  // «9 es todo FH, de F a H»
  if (placed.includes(numbers.whole) && labels.whole !== numbers.whole) {
    return 'whole-misplaced';
  }
  // «2 es GH, de G a H»
  if (placed.includes(numbers.known) && labels.known !== numbers.known) {
    return 'known-misplaced';
  }
  // Every number on the figure is in its place: only one is left in the row
  if (labels.whole === null || labels.known === null) return 'missing';
  return 'right';
}

/**
 * Step 1, place by place: what to mark on each brace after checking. An empty
 * brace gets no mark: there is nothing on it to judge.
 * @param {{ whole: number | null, known: number | null, unknown: number | null }} labels -
 *   The number on each segment, or null if it has none.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {Record<string, 'right' | 'wrong' | null>} The mark of each place.
 */
export function labelMarks(labels, numbers) {
  // FG is what we look for: no number goes on it
  const expected = {
    whole: numbers.whole,
    known: numbers.known,
    unknown: null,
  };
  const marks = {};
  for (const [place, number] of Object.entries(labels)) {
    if (number === null) marks[place] = null;
    else marks[place] = number === expected[place] ? 'right' : 'wrong';
  }
  return marks;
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
 * Step 2, tile by tile: what to mark after checking. Only FH added as a part
 * is marked (ADR 0130: mark only what is wrong); other mistakes get no mark.
 * @param {string[]} tiles - The tiles in order, as in `checkRelation`.
 * @returns {('wrong' | null)[]} The mark of each tile, in the same order.
 */
export function relationMarks(tiles) {
  const equals = tiles.indexOf('=');
  // 0 for the left side of =, 1 for the right one (= itself is on no side)
  const sideOf = (index) => (equals === -1 || index < equals ? 0 : 1);
  const plus = tiles.indexOf('+');
  return tiles.map((tile, index) => {
    const isWholeAdded =
      plus !== -1 && tile === 'whole' && sideOf(index) === sideOf(plus);
    return isWholeAdded ? 'wrong' : null;
  });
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
 * Step 3, box by box: what to mark after checking. Only a wrong number is
 * marked (ADR 0130).
 * @param {{ known: number, whole: number }} values - As in `checkValues`.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {{ known: 'wrong' | null, whole: 'wrong' | null }} The mark of
 *   each box.
 */
export function valueMarks(values, numbers) {
  const mark = (place) => (values[place] === numbers[place] ? null : 'wrong');
  return { known: mark('known'), whole: mark('whole') };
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
 * Step 4, tile by tile: what to mark after checking. Only the + that had to
 * turn into − is marked (ADR 0130); other mistakes get no mark.
 * @param {(string | number)[]} tiles - As in `checkIsolated`.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {('wrong' | null)[]} The mark of each tile, in the same order.
 */
export function isolatedMarks(tiles, numbers) {
  const keptPlus = checkIsolated(tiles, numbers) === 'kept-plus';
  return tiles.map((tile) => (keptPlus && tile === '+' ? 'wrong' : null));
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
 * Step 5, the box: what to mark after checking.
 * @param {number} answer - As in `checkAnswer`.
 * @param {{ whole: number, known: number }} numbers - The lengths given.
 * @returns {{ result: 'wrong' | null }} The mark of the box.
 */
export function answerMarks(answer, numbers) {
  const isRight = checkAnswer(answer, numbers) === 'right';
  return { result: isRight ? null : 'wrong' };
}

/** The book's numbers (FH = 9, GH = 2): kept for the worked example only. */
const BOOK = { whole: 9, known: 2 };

/**
 * Letters of the three points, in order along the segment: the first and the
 * last are its ends, the middle one is on it. Not the book's F, G and H.
 */
const POINT_NAMES = [
  ['A', 'B', 'C'],
  ['D', 'E', 'F'],
  ['L', 'M', 'N'],
  ['P', 'Q', 'R'],
];

/**
 * The numbers of exercise 2.2: the whole from 5 to 15 and a known part that
 * is smaller, so the unknown part is never 0. Draws again while a number is
 * the book's, or both are the same as the previous problem. Then the letters.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @param {{ whole: number, known: number }} [previous] - The numbers of the
 *   problem before, if there was one.
 * @returns {SegmentStepsNumbers} The numbers.
 * @typedef {{ whole: number, known: number, points: string[] }} SegmentStepsNumbers
 */
export function segmentStepsNumbers(randomBetween, previous) {
  let numbers;
  do {
    const whole = randomBetween(5, 15);
    numbers = { whole, known: randomBetween(1, whole - 1) };
  } while (
    numbers.whole === BOOK.whole ||
    numbers.known === BOOK.known ||
    (numbers.whole === previous?.whole && numbers.known === previous?.known)
  );
  const points = POINT_NAMES[randomBetween(0, POINT_NAMES.length - 1)];
  return { ...numbers, points };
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
