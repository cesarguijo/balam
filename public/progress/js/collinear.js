// Collinear points (class 73, exercises 2.6 and 2.7). Points are collinear
// when one line goes through all of them; as in the book, you check it by
// drawing that line (ADR 0156). Everything is in squares of the grid.

import { isOnLine } from './geometry.js';

/** @typedef {{ x: number, y: number }} Crossing - In squares of the grid. */
/** @typedef {[Crossing, Crossing]} Line - Two crossings the line goes through. */
/** @typedef {{ name: string, x: number, y: number }} NamedPoint */
/** @typedef {(from: number, to: number) => number} RandomBetween */

/**
 * The names of the points a line goes through, and of those it leaves out.
 * @param {NamedPoint[]} points
 * @param {Line} line
 * @returns {{ on: string[], off: string[] }} Both in alphabetical order.
 * @example
 * pointsOnLine([{ name: 'P', x: 1, y: 1 }, { name: 'Q', x: 2, y: 5 }],
 *   [{ x: 1, y: 1 }, { x: 3, y: 1 }]); // { on: ['P'], off: ['Q'] }
 */
export function pointsOnLine(points, [a, b]) {
  const names = (list) => list.map(({ name }) => name).sort();
  return {
    on: names(points.filter((point) => isOnLine(a, b, point))),
    off: names(points.filter((point) => !isOnLine(a, b, point))),
  };
}

/**
 * What is wrong with the lines drawn to join three collinear points. One line
 * that holds three is enough.
 * @param {NamedPoint[]} points - With only one set of three collinear points.
 * @param {Line[]} lines - Every line drawn.
 * @returns {'two' | 'few' | 'right'} `two`: the best line holds two points;
 *   `few`: no line holds more than one.
 */
export function collinearMistake(points, lines) {
  const most = Math.max(
    0,
    ...lines.map((line) => pointsOnLine(points, line).on.length),
  );
  if (most >= 3) return 'right';
  return most === 2 ? 'two' : 'few';
}

/**
 * Where the ruler rests after a tap (ADR 0157). It lies along two points;
 * nothing is drawn until the pupil asks for it.
 * @template {Crossing} P
 * @param {P[]} resting - The points it rests on now: none, one or two.
 * @param {P | undefined} touched - The point tapped; none on an empty crossing.
 * @returns {P[]} The points it rests on after the tap.
 * @example
 * restRuler([], A); // [A]: it waits for a second point
 */
export function restRuler(resting, touched) {
  // It only rests on points: an empty crossing is ignored
  if (!touched) return resting;
  if (resting.length === 1) {
    const [first] = resting;
    // The same point twice is no slant: it waits. The place tells them apart
    if (touched.x === first.x && touched.y === first.y) return resting;
    return [first, touched];
  }
  return [touched];
}

/**
 * What the one main button of the collinear card says and does (ADR 0159).
 * With the ruler on two points it draws the line; with a line drawn it
 * checks. Its text never judges and never gives the answer.
 * @param {{ laid: number, drawn: number }} state - `laid`: points the ruler
 *   rests on (0, 1 or 2); `drawn`: lines already drawn.
 * @returns {{ action: 'draw' | 'check', key: string, icon: string,
 *   enabled: boolean }} `key` is the text in the catalog; `icon` is empty
 *   when the button has none.
 * @example
 * collinearAction({ laid: 2, drawn: 0 }).action; // 'draw'
 */
export function collinearAction({ laid, drawn }) {
  const draw = {
    action: /** @type {const} */ ('draw'),
    key: 'board.draw-line',
    icon: 'ruler-2',
    enabled: laid === 2,
  };
  if (laid === 2 || drawn === 0) return draw;
  return {
    action: /** @type {const} */ ('check'),
    key: 'practice.check',
    icon: '',
    enabled: true,
  };
}

/** Directions of a line: flat, upright and slanted. */
const STEPS = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
  [2, 1],
  [1, 2],
  [2, -1],
  [1, -2],
];

/** Where three points go along a line, in steps: never evenly spaced. */
const UNEVEN = {
  short: [
    [0, 2, 5],
    [0, 3, 5],
    [0, 2, 6],
    [0, 4, 6],
  ],
  long: [
    [0, 1, 3],
    [0, 2, 3],
  ],
};

/** The same, evenly spaced too. */
const ANY_GAPS = {
  short: [...UNEVEN.short, [0, 2, 4], [0, 3, 6]],
  long: [...UNEVEN.long, [0, 1, 2]],
};

/** Never A to G, the letters of the book's examples and tasks. */
const THREE_NAMES = [
  ['P', 'Q', 'R'],
  ['R', 'S', 'T'],
  ['M', 'N', 'P'],
  ['H', 'J', 'K'],
];

const MANY_NAMES = ['P', 'Q', 'R', 'S', 'T', 'U', 'V'];

/** Crossings of a 320 px phone go from 1 to this. */
const LAST = 7;

/**
 * Numbers of the screens about collinear points.
 * @param {RandomBetween} randomBetween - A random whole number, both ends
 *   included.
 * @returns {{
 *   two: { points: NamedPoint[] },
 *   three: { kind: 'yes' | 'almost', points: NamedPoint[], line: Line },
 *   find: { points: NamedPoint[], trio: string[], line: Line },
 *   pairs: NamedPoint[],
 *   groups: GroupsNumbers,
 * }} `two`: the ends of a slanted line. `three`: `line` goes through two of
 *   the points; the third is on it (`yes`) or one crossing off (`almost`).
 *   `find`: six or seven points with one collinear `trio`.
 *   `pairs`: four points, no three collinear. `groups`: see `groupsNumbers`.
 */
export function collinearNumbers(randomBetween) {
  return {
    two: twoNumbers(randomBetween),
    three: threeNumbers(randomBetween),
    find: findNumbers(randomBetween),
    pairs: pairsNumbers(randomBetween),
    groups: groupsNumbers(randomBetween),
  };
}

/** Two points of a slanted line: «one line» is not tied to flat. */
function twoNumbers(randomBetween) {
  const [first, second] = pick(THREE_NAMES, randomBetween);
  const x = randomBetween(1, 2);
  const width = randomBetween(3, 5);
  const height = randomBetween(2, 4);
  const low = randomBetween(1, LAST - height);
  const isFalling = randomBetween(0, 1) === 1;
  return {
    points: [
      { name: first, x, y: isFalling ? low : low + height },
      { name: second, x: x + width, y: isFalling ? low + height : low },
    ],
  };
}

/** Three points, on one line or with one of them just off it. */
function threeNumbers(randomBetween) {
  const kind = /** @type {const} */ (randomBetween(0, 1) ? 'yes' : 'almost');
  const places = alignedPlaces(UNEVEN, randomBetween);
  const line = /** @type {Line} */ ([places[0], places[1]]);
  if (kind === 'almost') {
    const moved = randomBetween(0, 2);
    const stays = places.filter((_, index) => index !== moved);
    line[0] = stays[0];
    line[1] = stays[1];
    places[moved] = pick(beside(places[moved], places, line), randomBetween);
  }
  const names = shuffle(pick(THREE_NAMES, randomBetween), randomBetween);
  return {
    kind,
    points: places.map((place, index) => ({ name: names[index], ...place })),
    line,
  };
}

/** The crossings one square from a point that are off the line, on the board. */
function beside({ x, y }, places, [a, b]) {
  return [
    { x: x + 1, y },
    { x: x - 1, y },
    { x, y: y + 1 },
    { x, y: y - 1 },
  ].filter(
    (spot) =>
      isInside(spot) &&
      !isOnLine(a, b, spot) &&
      !places.some((one) => one.x === spot.x && one.y === spot.y),
  );
}

/** Three collinear points and three or four more that add no other three. */
function findNumbers(randomBetween) {
  const total = randomBetween(6, 7);
  const trio = alignedPlaces(ANY_GAPS, randomBetween);
  let places = [...trio];
  let tries = 0;
  while (places.length < total) {
    const spot = { x: randomBetween(1, LAST), y: randomBetween(1, LAST) };
    if (isFree(spot, places)) places.push(spot);
    tries += 1;
    // No room left for another point: start again with the trio
    if (tries === 60) {
      places = [...trio];
      tries = 0;
    }
  }
  const names = shuffle(MANY_NAMES.slice(0, total), randomBetween);
  const points = places.map((place, index) => ({
    name: names[index],
    ...place,
  }));
  return {
    points: points.sort((a, b) => a.name.localeCompare(b.name)),
    trio: names.slice(0, 3).sort(),
    line: [trio[0], trio[1]],
  };
}

/**
 * Squares from a point to any line through two others: any closer and the
 * three look collinear on a phone (a dot is 0.2 squares).
 */
const CLEAR = 0.4;

/**
 * Whether a new point can go there: not next to another one, where their
 * letters would touch, and not making three points look collinear.
 */
function isFree(spot, places) {
  return places.every(
    (one, index) =>
      Math.max(Math.abs(one.x - spot.x), Math.abs(one.y - spot.y)) > 1 &&
      places.slice(index + 1).every((other) => !looksAligned(one, other, spot)),
  );
}

/** Whether any of the three is too close to the line of the other two. */
function looksAligned(a, b, c) {
  const twiceArea = Math.abs(
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x),
  );
  const side = (p, q) => Math.hypot(q.x - p.x, q.y - p.y);
  // The smallest height of the triangle is the one on its longest side
  const longest = Math.max(side(a, b), side(b, c), side(a, c));
  return twiceArea / longest < CLEAR;
}

/** Three points of a line that fits on the board, in any direction. */
function alignedPlaces(gaps, randomBetween) {
  const [dx, dy] = pick(STEPS, randomBetween);
  const isLong = Math.max(Math.abs(dx), Math.abs(dy)) === 2;
  const steps = pick(isLong ? gaps.long : gaps.short, randomBetween);
  const length = steps[steps.length - 1];
  const start = (step) =>
    step < 0
      ? randomBetween(1 - step * length, LAST)
      : randomBetween(1, LAST - step * length);
  const x = start(dx);
  const y = start(dy);
  return steps.map((step) => ({ x: x + step * dx, y: y + step * dy }));
}

/** Where four points go along a line, in steps. */
const FOUR_GAPS = {
  short: [
    [0, 2, 3, 5],
    [0, 1, 3, 5],
  ],
  long: [[0, 1, 2, 3]],
};

/**
 * Four points of one line, for «how many lines go through them?» (the exam of
 * unit 4). The line goes in any direction.
 * @param {RandomBetween} randomBetween
 * @returns {NamedPoint[]} P, Q, R and S, in order along the line.
 */
export function inLineNumbers(randomBetween) {
  return alignedPlaces(FOUR_GAPS, randomBetween).map((place, index) => ({
    name: 'PQRS'[index],
    ...place,
  }));
}

/**
 * Four points for «how many lines through pairs of them?». No three are
 * collinear, so every pair gives its own line.
 * @param {RandomBetween} randomBetween
 * @returns {NamedPoint[]} A, B, C and D.
 */
export function pairsNumbers(randomBetween) {
  const places = [];
  while (places.length < 4) {
    const spot = { x: randomBetween(1, LAST), y: randomBetween(1, LAST) };
    // Not next to another point and not in line with two of them
    if (isFree(spot, places)) places.push(spot);
  }
  return places.map((place, index) => ({ name: 'ABCD'[index], ...place }));
}

/** The names of the two groups, as in the book's «a) y b)». */
const GROUP_NAMES = [
  ['P', 'Q', 'R'],
  ['S', 'T', 'U'],
];

/**
 * @typedef {object} GroupsNumbers
 * @property {NamedPoint[]} points - Six points.
 * @property {string[][]} trios - The names of each group, in alphabetical
 *   order.
 * @property {0 | 1} collinear - Which group is in line.
 * @property {Line} line - Two crossings of the line through that group.
 */

/**
 * Two groups of three points for «which group is in line?» (class 73,
 * exercise 6). One group is collinear; in the other, no three points look
 * aligned, and no point of one group lines up with two of the other.
 * @param {RandomBetween} randomBetween
 * @returns {GroupsNumbers}
 */
export function groupsNumbers(randomBetween) {
  const aligned = alignedPlaces(UNEVEN, randomBetween);
  let places = [...aligned];
  let tries = 0;
  while (places.length < 6) {
    const spot = { x: randomBetween(1, LAST), y: randomBetween(1, LAST) };
    if (isFree(spot, places)) places.push(spot);
    tries += 1;
    // No room left: start again with the group in line
    if (tries === 60) {
      places = [...aligned];
      tries = 0;
    }
  }
  const collinear = /** @type {0 | 1} */ (randomBetween(0, 1));
  const names = [GROUP_NAMES[collinear], GROUP_NAMES[1 - collinear]];
  const points = places.map((place, index) => ({
    name: names[Math.floor(index / 3)][index % 3],
    ...place,
  }));
  return {
    points: points.sort((a, b) => a.name.localeCompare(b.name)),
    trios: GROUP_NAMES,
    collinear,
    line: [aligned[0], aligned[1]],
  };
}

function isInside({ x, y }) {
  return x >= 1 && x <= LAST && y >= 1 && y <= LAST;
}

function pick(list, randomBetween) {
  return list[randomBetween(0, list.length - 1)];
}

/** The same items in a random order. */
function shuffle(items, randomBetween) {
  const left = [...items];
  return items.map(() => left.splice(randomBetween(0, left.length - 1), 1)[0]);
}
