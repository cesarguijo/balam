// Class 76, exercise 3 (ADR 0166): the kind of an angle, then its reason.
// Pure functions: the numbers of each angle and the check of each answer.

import { angleMistake, classifyAngle } from './angles.js';
import { bisectorTolerance, isBisectorRay } from './compass.js';

/**
 * The numbers of the two kinds that change: an acute angle (5° to 85°) and an
 * obtuse one (95° to 175°). Right (90°) and straight (180°) are always the
 * same, so they are never left out of a practice.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ acute: number, obtuse: number }}
 * @example
 * angleNumbers((from) => from); // { acute: 5, obtuse: 95 }
 */
export function angleNumbers(randomBetween) {
  return {
    acute: 5 * randomBetween(1, 17),
    obtuse: 5 * randomBetween(19, 35),
  };
}

/**
 * The measure of an angle of a kind: right and straight are fixed, acute and
 * obtuse are the generated numbers.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} kind
 * @param {{ acute: number, obtuse: number }} numbers - From `angleNumbers`.
 * @returns {number} Degrees.
 * @example
 * measureOf('right', { acute: 35, obtuse: 125 }); // 90
 */
export function measureOf(kind, numbers) {
  if (kind === 'right') return 90;
  if (kind === 'straight') return 180;
  return numbers[kind];
}

/** The kinds in order, from the smallest angle to the straight line. */
export const ANGLE_KINDS = ['acute', 'right', 'obtuse', 'straight'];

/**
 * The three reasons offered for a kind: the right one and its neighbours, so
 * the pupil reads the definitions that are closest to it.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} kind
 * @returns {string[]} Three kinds, in order.
 * @example
 * reasonChoices('obtuse'); // ['right', 'obtuse', 'straight']
 */
export function reasonChoices(kind) {
  const place = ANGLE_KINDS.indexOf(kind);
  // Start one before the kind, but never so late that three do not fit
  const first = Math.min(Math.max(place - 1, 0), ANGLE_KINDS.length - 3);
  return ANGLE_KINDS.slice(first, first + 3);
}

/**
 * Checks a choice of kind or of reason: right, or the kind chosen, which is
 * the key of its mistake text.
 * @param {'acute' | 'right' | 'obtuse' | 'straight'} chosen
 * @param {number} degrees The measure of the angle.
 * @returns {'right' | 'acute' | 'right' | 'obtuse' | 'straight'}
 * @example
 * checkAngleChoice('acute', 125); // 'acute'
 */
export function checkAngleChoice(chosen, degrees) {
  return chosen === classifyAngle(degrees) ? 'right' : chosen;
}

/**
 * The measure written in a hint. 90° and 180° are said as exact, because
 * «obtuso es más de 90°» only makes sense next to a 90° that is not more.
 * @param {number} degrees
 * @returns {string}
 * @example
 * measureWords(90); // 'exactamente 90°'
 */
export function measureWords(degrees) {
  return degrees === 90 || degrees === 180
    ? `exactamente ${degrees}°`
    : `${degrees}°`;
}

/**
 * The given angle of a complement (5° to 85°) and of a supplement (5° to
 * 175°), in steps of 5°. 25° and 50° are the book's task, so they never come.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ complement: number, supplement: number }}
 * @example
 * pairNumbers((from) => from); // { complement: 5, supplement: 5 }
 */
export function pairNumbers(randomBetween) {
  const allowed = (most) =>
    Array.from({ length: most }, (_, place) => 5 * (place + 1)).filter(
      (degrees) => degrees !== 25 && degrees !== 50,
    );
  const pick = (most) => {
    const list = allowed(most);
    return list[randomBetween(1, list.length) - 1];
  };
  return { complement: pick(17), supplement: pick(35) };
}

/** What the two angles of each pair add up to. */
const PAIR_TOTAL = { complement: 90, supplement: 180 };

/**
 * Checks the number of lines 1 and 2: what the two angles add up to. Writing
 * 180 for a complement is the `used-180` mistake.
 * @param {number} answer - What the pupil wrote in the box.
 * @param {'complement' | 'supplement'} task
 * @returns {'right' | 'used-180' | 'wrong'}
 * @example
 * checkPairTotal(180, 'complement'); // 'used-180'
 */
export function checkPairTotal(answer, task) {
  if (answer === PAIR_TOTAL[task]) return 'right';
  return task === 'complement' && answer === 180 ? 'used-180' : 'wrong';
}

/**
 * Checks the number of line 3: the angle x.
 * @param {number} answer - What the pupil wrote in the box.
 * @param {'complement' | 'supplement'} task
 * @param {number} given - The angle that is given.
 * @returns {'right' | 'used-180' | 'wrong'}
 * @example
 * checkPairResult(145, 'complement', 35); // 'used-180'
 */
export function checkPairResult(answer, task, given) {
  const mistake = angleMistake(task, given, answer);
  if (mistake) return mistake;
  return answer === PAIR_TOTAL[task] - given ? 'right' : 'wrong';
}

/**
 * Checks the choice of a reason in a pair: right, or the reason chosen, which
 * is the key of its mistake text.
 * @param {string} chosen - The key of the reason the pupil picked.
 * @param {string} correct - The key of the right reason.
 * @returns {string} 'right' or `chosen`.
 * @example
 * checkPairReason('supplement', 'complement'); // 'supplement'
 */
export function checkPairReason(chosen, correct) {
  return chosen === correct ? 'right' : chosen;
}

/**
 * The given angle of the crossing lines (class 76, exercise 5): from 40° to
 * 140° in steps of 5°, so its number fits in the drawing. 35° and 80° are the
 * book's task and 90° would make every angle equal, so they never come.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * With three lines two angles are given and the third is what is left to
 * 180°: all three go from 40° to 100°, never 80°.
 * @returns {{ opposite: number, beside: number, three: { first: number, second: number } }}
 * @example
 * crossingNumbers((from) => from); // { opposite: 40, beside: 40, three: { first: 40, second: 40 } }
 */
export function crossingNumbers(randomBetween) {
  const allowed = Array.from(
    { length: 21 },
    (_, place) => 40 + 5 * place,
  ).filter((degrees) => ![35, 80, 90].includes(degrees));
  const pick = () => allowed[randomBetween(1, allowed.length) - 1];
  // Every pair of angles whose third one also fits: from 40° to 100°, not 80°
  const fits = (degrees) => degrees >= 40 && degrees <= 100 && degrees !== 80;
  const pairs = allowed
    .flatMap((first) => allowed.map((second) => ({ first, second })))
    .filter(({ first, second }) =>
      [first, second, 180 - first - second].every(fits),
    );
  return {
    opposite: pick(),
    beside: pick(),
    three: pairs[randomBetween(1, pairs.length) - 1],
  };
}

/**
 * Checks the number of the angle asked in the crossing lines. The opposite
 * angle is equal to the given one; the one beside it, or the third of three
 * lines, is what is left to 180°. Writing `180 − given` for the opposite one
 * is the `added-to-180` mistake.
 * @param {number} answer - What the pupil wrote in the box.
 * @param {'opposite' | 'beside' | 'three'} task
 * @param {number[]} given - The angles that are given: one, or two for three lines.
 * @returns {'right' | 'added-to-180' | 'wrong'}
 * @example
 * checkCrossingResult(125, 'opposite', [55]); // 'added-to-180'
 */
export function checkCrossingResult(answer, task, given) {
  if (task === 'opposite') {
    const mistake = angleMistake('vertical', given[0], answer);
    return mistake ?? (answer === given[0] ? 'right' : 'wrong');
  }
  const left = 180 - given.reduce((sum, degrees) => sum + degrees, 0);
  return answer === left ? 'right' : 'wrong';
}

/**
 * The three names offered for an angle with vertex `vertex` and sides `sides`
 * (class 75, naming): the right one has the vertex in the middle, and the two
 * wrong ones put it first or last, so the pupil sees where the angle is.
 * @param {string} vertex - Letter of the vertex, e.g. 'Q'.
 * @param {[string, string]} sides - Letters of the two sides, e.g. ['P', 'R'].
 * @returns {string[]} Names without the ∠ sign: right, vertex first, vertex last.
 * @example
 * nameChoices('Q', ['P', 'R']); // ['PQR', 'QPR', 'PRQ']
 */
export function nameChoices(vertex, sides) {
  const [first, second] = sides;
  return [
    `${first}${vertex}${second}`,
    `${vertex}${first}${second}`,
    `${first}${second}${vertex}`,
  ];
}

/**
 * Checks a name typed or chosen for an angle. Either order of the sides is
 * right, because ∠PQR and ∠RQP are the same angle. Otherwise the answer says
 * where the vertex was put, which is the key of its mistake text.
 * @param {string} chosen - Three letters without ∠, e.g. 'QPR'.
 * @param {string} vertex - Letter of the vertex.
 * @param {[string, string]} sides - Letters of the two sides.
 * @returns {'right' | 'vertex-first' | 'vertex-last' | 'other'}
 * @example
 * checkAngleName('QPR', 'Q', ['P', 'R']); // 'vertex-first'
 */
export function checkAngleName(chosen, vertex, sides) {
  const [start, middle, end] = chosen;
  const [first, second] = sides;
  const sameSides =
    (start === first && end === second) || (start === second && end === first);
  if (middle === vertex && sameSides) return 'right';
  if (start === vertex) return 'vertex-first';
  if (end === vertex) return 'vertex-last';
  return 'other';
}

/** The letters an angle can be named with: no I, J, K, L, O or U, which look like numbers or each other. */
const NAME_LETTERS = 'ABCDEFGHMNPQRSTXYZ'.split('');

/**
 * The letters and the size of the angle of the naming practice (class 75):
 * three different letters, and a measure from 40° to 140° in steps of 10°, so
 * the figure is clearly neither a line nor a closed corner.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ vertex: string, sides: [string, string], degrees: number }}
 * @example
 * nameLetters((from) => from); // { vertex: 'C', sides: ['A', 'B'], degrees: 40 }
 */
export function nameLetters(randomBetween) {
  const left = [...NAME_LETTERS];
  // Each draw leaves the pool, so a letter never comes twice
  const draw = () => left.splice(randomBetween(0, left.length - 1), 1)[0];
  const sides = /** @type {[string, string]} */ ([draw(), draw()]);
  return { vertex: draw(), sides, degrees: 10 * randomBetween(4, 14) };
}

/**
 * The angle to measure (class 75, exercise 1.1) and where its first side
 * points. The angle is a multiple of 5° from 20° to 170°, without the book's
 * 30°, 90° and 135°; the slant is a multiple of 10° from 0° to 350°, so the
 * zero of the protractor is not always on the right.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ degrees: number, slant: number }}
 * @example
 * measureNumbers((from) => from); // { degrees: 20, slant: 0 }
 */
export function measureNumbers(randomBetween) {
  const BOOK = [30, 90, 135];
  const allowed = Array.from(
    { length: 31 },
    (_, place) => 20 + 5 * place,
  ).filter((degrees) => !BOOK.includes(degrees));
  const degrees = allowed[randomBetween(1, allowed.length) - 1];
  return { degrees, slant: 10 * randomBetween(0, 35) };
}

/**
 * Whether the protractor helps the pupil who measures (ADR 0130: the help
 * fades). At level 1 the numbers are written only on the band to read; from
 * level 2 on both bands have numbers and the pupil chooses.
 * @param {number} level - The level of guidance, 1 to 3.
 * @returns {boolean} True if the board shows the help.
 * @example
 * measureHelp(1); // true
 */
export function measureHelp(level) {
  return level === 1;
}

/**
 * The angle to draw (class 76, exercise 1.2), where its first side points and
 * where the second side starts. The angle is a multiple of 5° from 20° to
 * 170°, without the book's 45°, 140° and 160°. The slant is a multiple of 10°
 * from 0° to 350°. The second side starts at 135° (or 40° for an angle of 90°
 * or more): never at the angle, nor at 180° minus it, since the book's 45° and
 * 140° are the ones left out.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ degrees: number, slant: number, start: number }}
 * @example
 * drawNumbers((from) => from); // { degrees: 20, slant: 0, start: 135 }
 */
export function drawNumbers(randomBetween) {
  const BOOK = [45, 140, 160];
  const allowed = Array.from(
    { length: 31 },
    (_, place) => 20 + 5 * place,
  ).filter((degrees) => !BOOK.includes(degrees));
  const degrees = allowed[randomBetween(1, allowed.length) - 1];
  return {
    degrees,
    slant: 10 * randomBetween(0, 35),
    start: degrees < 90 ? 135 : 40,
  };
}

/**
 * The end of each side of an angle drawn on the board. Screen points: y grows
 * downward, so a direction that goes up has a smaller y.
 * @param {{ x: number, y: number }} vertex
 * @param {number} degrees - The angle.
 * @param {number} slant - Where the first side points, counterclockwise from the right.
 * @param {number} length - Distance from the vertex to the end of each side.
 * @param {[string, string]} names - Letters of the two ends.
 * @returns {{ name: string, x: number, y: number }[]} The two ends, first side first.
 * @example
 * measureSides({ x: 100, y: 100 }, 90, 0, 50, ['P', 'R']);
 * // [{ name: 'P', x: 150, y: 100 }, { name: 'R', x: 100, y: 50 }]
 */
export function measureSides(vertex, degrees, slant, length, names) {
  return [slant, slant + degrees].map((direction, place) => {
    const radians = (direction * Math.PI) / 180;
    return {
      name: names[place],
      x: Math.round(vertex.x + length * Math.cos(radians)),
      y: Math.round(vertex.y - length * Math.sin(radians)),
    };
  });
}

/**
 * Checks the number typed for the measure of the angle. Typing `180 − angle`
 * is reading the other row of numbers of the protractor.
 * @param {number} answer - What the pupil wrote in the box.
 * @param {number} degrees - The measure of the angle.
 * @returns {'right' | 'wrong-scale' | 'wrong'}
 * @example
 * checkMeasure(140, 40); // 'wrong-scale'
 */
export function checkMeasure(answer, degrees) {
  if (answer === degrees) return 'right';
  return angleMistake('measure', degrees, answer) ?? 'wrong';
}

/**
 * The angle to bisect (class 77, exercise 1) and where its first side points.
 * The angle is a multiple of 10° from 40° to 160°: acute and obtuse, never so
 * narrow that the arcs crowd, nor straight (then there is no rhombus). The
 * slant is a multiple of 10° from 0° to 350°.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ degrees: number, slant: number }}
 * @example
 * bisectAngleNumbers((from) => from); // { degrees: 40, slant: 0 }
 */
export function bisectAngleNumbers(randomBetween) {
  return {
    degrees: 10 * randomBetween(4, 16),
    slant: 10 * randomBetween(0, 35),
  };
}

/**
 * The line and the point of a perpendicular (class 78, exercise 1). The line
 * leans from −30° to 30° in steps of 10°, so the perpendicular goes up the
 * board. `position` says how far F is from the centre of the board, −2 to 2
 * (negative is left).
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @returns {{ slant: number, position: number }}
 * @example
 * perpendicularNumbers((from) => from); // { slant: -30, position: -2 }
 */
export function perpendicularNumbers(randomBetween) {
  return {
    slant: 10 * randomBetween(-3, 3),
    position: randomBetween(-2, 2),
  };
}

/**
 * How much help the pupil gets with the compass (ADR 0151, ADR 0130): the
 * help fades over three screens.
 * @param {number} level - The level of guidance, 1 to 3.
 * @returns {'watch' | 'steps' | 'task'} `watch`: the construction plays step
 *   by step with «Siguiente»; `steps`: the pupil builds it with a prompt for
 *   each step; `task`: only the task.
 * @example
 * compassHelp(2); // 'steps'
 */
export function compassHelp(level) {
  if (level === 1) return 'watch';
  if (level === 2) return 'steps';
  return 'task';
}

/**
 * Whether the ray the pupil drew is the bisector (class 77): the end result
 * is checked, not each arc (ADR 0165).
 * @param {{ vertex: {x: number, y: number}, sides: [{x: number, y: number}, {x: number, y: number}], opening: number, crossOpening: number, through: {x: number, y: number} } | undefined} drawn
 *   From the board; `undefined` if there is no ray.
 * @returns {'right' | 'wrong'}
 * @example
 * checkBisector(undefined); // 'wrong'
 */
export function checkBisector(drawn) {
  if (!drawn) return 'wrong';
  const { vertex, sides, opening, crossOpening, through } = drawn;
  const near = bisectorTolerance(opening);
  return isBisectorRay(vertex, sides, opening, through, near, crossOpening)
    ? 'right'
    : 'wrong';
}
