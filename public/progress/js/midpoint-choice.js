/**
 * Exercise 4 of class 72: which point is the midpoint of the segment, and
 * why. Five points on a segment; one part has no number. The way to solve it
 * is always the same three steps (ADR 0154):
 * 1. Half of the whole.
 * 2. The side that has all its numbers: add its parts.
 * 3. The other side: the whole minus that side.
 *
 * Points go by their place, 0 to 4, and part `i` goes from point `i` to
 * point `i + 1`.
 */

/** Letters of the points, in order. Never P to T (the task) or A to E (the
 * notebook example). */
const LETTERS = [
  ['B', 'C', 'D', 'E', 'F'],
  ['F', 'G', 'H', 'J', 'K'],
  ['U', 'V', 'W', 'X', 'Y'],
];

/**
 * The numbers of one problem. The midpoint is any of the three middle
 * points, and a point next to it is only 1 away, so the eye alone cannot
 * tell them apart. The part with no number is on the other side of the
 * previous problem's.
 * @param {(from: number, to: number) => number} randomBetween - A random
 *   whole number, both ends included.
 * @param {ChoiceNumbers} [previous] - The numbers of the problem before.
 * @returns {ChoiceNumbers} The new numbers.
 * @typedef {{ letters: string[], at: number[], middle: number,
 *   hidden: number, checked: number }} ChoiceNumbers
 *   `at`: where each point is, from the first one; `middle`: the place of the
 *   midpoint; `hidden`: the part with no number; `checked`: the point of
 *   «is it the midpoint?», the midpoint or the one 1 away.
 */
export function choiceNumbers(randomBetween, previous) {
  const whole = [8, 12, 14][randomBetween(0, 2)];
  const half = whole / 2;
  // The side of the part with no number: never the same twice in a row
  const isStart = previous
    ? hiddenSide(previous) === 'end'
    : randomBetween(0, 1) === 0;
  // The middle point has two parts on each side; the one next to an end has
  // one, and then that one is the part with no number, so the other side
  // still has its numbers to add
  const middle = isStart ? randomBetween(1, 2) : randomBetween(2, 3);
  let hidden;
  if (middle === 1) hidden = 0;
  else if (middle === 3) hidden = 3;
  else hidden = isStart ? randomBetween(0, 1) : randomBetween(2, 3);
  const inner = innerPoints(middle, half, randomBetween);
  // «Is it the midpoint?»: the midpoint itself, or the point 1 away
  const nextTo = inner.findIndex((at) => Math.abs(at - half) === 1) + 1;
  const checked = randomBetween(0, 1) === 0 ? middle : nextTo;
  return {
    letters: LETTERS[randomBetween(0, LETTERS.length - 1)],
    at: [0, ...inner, whole],
    middle,
    hidden,
    checked,
  };
}

/**
 * Where the three middle points go. The midpoint is on the half, one point
 * next to it is 1 away and the third one is anywhere left.
 * @param {number} middle - The place of the midpoint: 1, 2 or 3.
 * @param {number} half - Half of the whole.
 * @param {(from: number, to: number) => number} randomBetween
 * @returns {number[]} The three places, from the first point.
 */
function innerPoints(middle, half, randomBetween) {
  const whole = 2 * half;
  if (middle === 1) return [half, half + 1, randomBetween(half + 2, whole - 1)];
  if (middle === 3) return [randomBetween(1, half - 2), half - 1, half];
  // Which neighbor is 1 away: the one before or the one after
  return randomBetween(0, 1) === 0
    ? [half - 1, half, randomBetween(half + 1, whole - 1)]
    : [randomBetween(1, half - 1), half, half + 1];
}

/**
 * The side of the midpoint where the part with no number is.
 * @param {ChoiceNumbers} numbers
 * @returns {'start' | 'end'} 'start' if it is between the first point and
 *   the midpoint.
 */
export function hiddenSide({ hidden, middle }) {
  return hidden < middle ? 'start' : 'end';
}

/**
 * The name and length of every segment of the problem, and its two sides:
 * `side` has all its numbers; `other` has the part with no number.
 * @param {ChoiceNumbers} numbers
 * @returns {{ whole: string, half: number, point: string,
 *   side: Side, other: Side, hiddenPart: string,
 *   lengths: Record<string, number> }}
 * @typedef {{ name: string, parts: string[] }} Side
 */
export function choiceSegments(numbers) {
  const { letters, at, middle, hidden } = numbers;
  const name = (from, to) => letters[from] + letters[to];
  const parts = [0, 1, 2, 3].map((index) => name(index, index + 1));
  const start = { name: name(0, middle), parts: parts.slice(0, middle) };
  const end = { name: name(middle, 4), parts: parts.slice(middle) };
  const isStart = hiddenSide(numbers) === 'start';
  const lengths = Object.fromEntries(
    parts.map((part, index) => [part, at[index + 1] - at[index]]),
  );
  const whole = name(0, 4);
  lengths[whole] = at[4];
  lengths[isStart ? end.name : start.name] = at[4] / 2;
  lengths[isStart ? start.name : end.name] = at[4] / 2;
  return {
    whole,
    half: at[4] / 2,
    point: letters[middle],
    side: isStart ? end : start,
    other: isStart ? start : end,
    hiddenPart: parts[hidden],
    lengths,
  };
}

/**
 * Step 1: half of the whole.
 * @param {number} answer - The number in the box.
 * @param {ChoiceNumbers} numbers
 * @returns {'right' | 'whole' | 'shown-sum' | 'wrong'} How the step went.
 */
export function checkHalf(answer, numbers) {
  const { half, lengths, hiddenPart, whole } = choiceSegments(numbers);
  if (answer === half) return 'right';
  if (answer === lengths[whole]) return 'whole';
  // Adding only the numbers on the figure, as if they were all of it
  const shown = lengths[whole] - lengths[hiddenPart];
  return answer === shown || answer === shown / 2 ? 'shown-sum' : 'wrong';
}

/**
 * Step 2, written with tiles: the side is the sum of its parts.
 * @param {string[]} tiles - The equation, e.g. ['DF', '=', 'DE', '+', 'EF'].
 * @param {ChoiceNumbers} numbers
 * @returns {'right' | 'one-part' | 'wrong'} How the step went.
 */
export function checkSideSum(tiles, numbers) {
  const { side } = choiceSegments(numbers);
  const equals = tiles.indexOf('=');
  const sides = [tiles.slice(0, equals), tiles.slice(equals + 1)];
  // The side alone on one side of '=', and the sum on the other
  const isSideAlone = sides.some((one) => one.join() === side.name);
  if (equals < 0 || !isSideAlone) return 'wrong';
  const sum = sides.find((one) => one.join() !== side.name) ?? [];
  const terms = sum.filter((_, index) => index % 2 === 0);
  const signs = sum.filter((_, index) => index % 2 === 1);
  if (signs.some((sign) => sign !== '+')) return 'wrong';
  if (terms.length === 1 && side.parts.includes(terms[0])) return 'one-part';
  const isEvery =
    terms.length === side.parts.length &&
    side.parts.every((part) => terms.includes(part));
  return isEvery ? 'right' : 'wrong';
}

/**
 * Step 2, its number: how long the side with all its numbers is.
 * @param {number} answer - The number in the box.
 * @param {ChoiceNumbers} numbers
 * @returns {'right' | 'one-part' | 'wrong'} How the step went.
 */
export function checkSide(answer, numbers) {
  const { half, side, lengths } = choiceSegments(numbers);
  if (answer === half) return 'right';
  const isPartOnly = side.parts.some((part) => lengths[part] === answer);
  return isPartOnly ? 'one-part' : 'wrong';
}

/**
 * Step 3: the other side is the whole minus the side.
 * @param {number} answer - The number in the box.
 * @param {ChoiceNumbers} numbers
 * @returns {'right' | 'whole' | 'shown-only' | 'wrong'} How the step went.
 */
export function checkOther(answer, numbers) {
  const { half, other, lengths, whole, hiddenPart } = choiceSegments(numbers);
  if (answer === half) return 'right';
  if (answer === lengths[whole]) return 'whole';
  // The part with a number, as if the one with no number were not there
  const shown = other.parts.filter((part) => part !== hiddenPart);
  const isShownOnly = shown.some((part) => lengths[part] === answer);
  return isShownOnly ? 'shown-only' : 'wrong';
}

/**
 * The point chosen as the midpoint.
 * @param {string} letter - The letter of the point.
 * @param {ChoiceNumbers} numbers
 * @returns {string} 'right', or the letter: each wrong point has its why.
 */
export function checkPoint(letter, numbers) {
  return letter === choiceSegments(numbers).point ? 'right' : letter;
}

/**
 * Why a point is not the midpoint. From the end with all its numbers, the
 * parts up to it can be added: that length is not the half. If the part with
 * no number is in between, it cannot be measured that way.
 * @param {string} letter - A wrong point.
 * @param {ChoiceNumbers} numbers
 * @returns {{ kind: 'counted', segment: string, length: number } |
 *   { kind: 'hidden' }} What to say.
 */
export function pointMistake(letter, numbers) {
  const { letters, at, hidden } = numbers;
  const place = letters.indexOf(letter);
  if (hiddenSide(numbers) === 'start') {
    if (hidden >= place) return { kind: 'hidden' };
    return {
      kind: 'counted',
      segment: letter + letters[4],
      length: at[4] - at[place],
    };
  }
  if (hidden < place) return { kind: 'hidden' };
  return { kind: 'counted', segment: letters[0] + letter, length: at[place] };
}

/**
 * Why the point is the midpoint: it needs both things.
 * @param {'both' | 'on' | 'eye'} reason - The reason chosen: on the segment
 *   and equal halves, only on the segment, or it looks like the middle.
 * @returns {'right' | 'on' | 'eye'} 'right' or the mistake, by its name.
 */
export function checkReason(reason) {
  return reason === 'both' ? 'right' : reason;
}

/**
 * «Is it the midpoint?»: it is on the segment, so only the halves decide.
 * @param {ChoiceNumbers} numbers
 * @returns {'yes' | 'uneven'} Whether the point asked about is the midpoint.
 */
export function checkedKind({ checked, middle }) {
  return checked === middle ? 'yes' : 'uneven';
}
