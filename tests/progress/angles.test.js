import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyAngle,
  complement,
  supplement,
  verticalAngle,
  angleMistake,
  angleBetween,
  protractorTurn,
  markUnderFinger,
  scaleToRead,
  touchedPart,
  placementAfterTap,
  zeroDirection,
  readingAtMark,
  pointAtMark,
  protractorFits,
  angleFits,
} from '../../public/progress/js/angles.js';

test('classifyAngle: less than 90 is acute', () => {
  assert.equal(classifyAngle(35), 'acute');
});

test('classifyAngle: exactly 90 is right', () => {
  assert.equal(classifyAngle(90), 'right');
});

test('classifyAngle: between 90 and 180 is obtuse', () => {
  assert.equal(classifyAngle(140), 'obtuse');
});

test('classifyAngle: exactly 180 is straight, not obtuse', () => {
  assert.equal(classifyAngle(180), 'straight');
});

test('classifyAngle: outside 0–180 or not a number is an error', () => {
  for (const bad of [0, -20, 181, NaN, '90']) {
    assert.throws(() => classifyAngle(bad), RangeError, String(bad));
  }
});

test('complement: what is missing to reach 90', () => {
  assert.equal(complement(35), 55);
});

test('complement: 90 or more has no complement', () => {
  for (const bad of [90, 120, 0, -5, NaN]) {
    assert.throws(() => complement(bad), RangeError, String(bad));
  }
});

test('supplement: what is missing to reach 180', () => {
  assert.equal(supplement(35), 145);
  assert.equal(supplement(90), 90);
});

test('supplement: 180 or more has no supplement', () => {
  for (const bad of [180, 200, 0, -5, NaN]) {
    assert.throws(() => supplement(bad), RangeError, String(bad));
  }
});

test('verticalAngle: the opposite angle measures the same', () => {
  assert.equal(verticalAngle(35), 35);
  assert.equal(verticalAngle(90), 90);
});

test('verticalAngle: 180 or more has no vertical angle', () => {
  for (const bad of [180, 0, -5, NaN]) {
    assert.throws(() => verticalAngle(bad), RangeError, String(bad));
  }
});

test('angleMistake: complement answered with 180 instead of 90', () => {
  assert.equal(angleMistake('complement', 35, 145), 'used-180');
});

test('angleMistake: the right answer is no mistake', () => {
  assert.equal(angleMistake('complement', 35, 55), null);
});

test('angleMistake: a wrong answer that is not a known mistake', () => {
  assert.equal(angleMistake('complement', 35, 20), null);
});

test('angleMistake: measuring with the wrong scale of the protractor', () => {
  assert.equal(angleMistake('measure', 40, 140), 'wrong-scale');
  assert.equal(angleMistake('measure', 90, 90), null);
});

test('angleMistake: vertical angles added up to 180', () => {
  assert.equal(angleMistake('vertical', 35, 145), 'added-to-180');
  assert.equal(angleMistake('vertical', 90, 90), null);
});

test('angleMistake: the supplement has no 180 mistake', () => {
  assert.equal(angleMistake('supplement', 35, 145), null);
  assert.equal(angleMistake('supplement', 35, 55), null);
});

// Protractor (ADR 0165). Points are screen points { x, y }: y grows downward.

test('angleBetween: P to the right and R straight above the vertex make 90', () => {
  const vertex = { x: 100, y: 100 };
  const p = { x: 200, y: 100 };
  const r = { x: 100, y: 0 };
  assert.equal(angleBetween(vertex, p, r), 90);
});

test('angleBetween: the angle is the short way round, across the right-hand axis', () => {
  const vertex = { x: 0, y: 0 };
  const slightlyBelow = { x: 100, y: 17.63 }; // about 10° below the axis
  const slightlyAbove = { x: 100, y: -17.63 }; // about 10° above the axis
  assert.equal(Math.round(angleBetween(vertex, slightlyBelow, slightlyAbove)), 20);
});


test('protractorTurn: side to the right and the other side above: no turn', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 50 };
  assert.equal(protractorTurn(vertex, side, other), 0);
});

test('protractorTurn: other side below: the protractor is turned over', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 150 };
  assert.equal(protractorTurn(vertex, side, other), 180);
});


test('markUnderFinger: a finger at about 62° snaps to the 60 mark', () => {
  const vertex = { x: 0, y: 0 };
  const rad = (62 * Math.PI) / 180;
  const finger = { x: 100 * Math.cos(rad), y: -100 * Math.sin(rad) };
  assert.equal(markUnderFinger(vertex, 0, finger), 60);
});

test('markUnderFinger: a finger below the baseline goes to the nearer end', () => {
  const vertex = { x: 0, y: 0 };
  assert.equal(markUnderFinger(vertex, 0, { x: 100, y: 20 }), 0); // below, right
  assert.equal(markUnderFinger(vertex, 0, { x: -100, y: 20 }), 180); // below, left
});

test('markUnderFinger: counts from the turned baseline, not from the right', () => {
  const vertex = { x: 0, y: 0 };
  // Baseline turned to 90° (pointing up): a finger to the left is at 90 from it.
  assert.equal(markUnderFinger(vertex, 90, { x: -100, y: 0 }), 90);
});


test('scaleToRead: other side above the tapped one: the outer scale', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 50 };
  assert.equal(scaleToRead(vertex, side, other), 'outer');
});

test('scaleToRead: other side below the tapped one: the inner scale', () => {
  const vertex = { x: 100, y: 100 };
  const side = { x: 200, y: 100 };
  const other = { x: 150, y: 150 };
  assert.equal(scaleToRead(vertex, side, other), 'inner');
});

// ---- Two taps: vertex, then a side ----

const vertex = { x: 100, y: 100 };
const sides = [
  { x: 200, y: 100 }, // to the right
  { x: 100, y: 0 }, // up
];

test('touchedPart: a tap on the vertex, even if a side is also near', () => {
  assert.equal(touchedPart({ x: 104, y: 98 }, vertex, sides, 20), 'vertex');
});

test('touchedPart: a tap along a side says which one', () => {
  assert.equal(touchedPart({ x: 160, y: 104 }, vertex, sides, 20), 0);
  assert.equal(touchedPart({ x: 96, y: 40 }, vertex, sides, 20), 1);
});

test('touchedPart: a tap far from everything touches nothing', () => {
  assert.equal(touchedPart({ x: 180, y: 20 }, vertex, sides, 20), null);
});

test('touchedPart: beyond the end of a side is not on the side', () => {
  assert.equal(touchedPart({ x: 230, y: 100 }, vertex, sides, 20), null);
});

test('placementAfterTap: the vertex first, then a side, then it is placed', () => {
  const start = { step: 'vertex', side: null };
  const second = placementAfterTap(start, 'vertex');
  assert.deepEqual(second, { step: 'side', side: null });
  assert.deepEqual(placementAfterTap(second, 1), { step: 'placed', side: 1 });
});

test('placementAfterTap: two sides in a row do nothing, it waits for the vertex', () => {
  const start = { step: 'vertex', side: null };
  assert.deepEqual(placementAfterTap(start, 0), start);
  assert.deepEqual(placementAfterTap(start, 1), start);
  assert.deepEqual(placementAfterTap(start, null), start);
});

test('placementAfterTap: the vertex again, or nothing, changes nothing while waiting for a side', () => {
  const waiting = { step: 'side', side: null };
  assert.deepEqual(placementAfterTap(waiting, 'vertex'), waiting);
  assert.deepEqual(placementAfterTap(waiting, null), waiting);
});

test('placementAfterTap: once placed, taps do nothing', () => {
  const placed = { step: 'placed', side: 0 };
  assert.deepEqual(placementAfterTap(placed, 1), placed);
  assert.deepEqual(placementAfterTap(placed, 'vertex'), placed);
});

// ---- Where the 0 is, the reading and the point to drag ----

test('zeroDirection: names where the side the 0 lies on points to', () => {
  assert.equal(zeroDirection(vertex, { x: 200, y: 90 }), 'right');
  assert.equal(zeroDirection(vertex, { x: 0, y: 110 }), 'left');
  assert.equal(zeroDirection(vertex, { x: 110, y: 0 }), 'up');
  assert.equal(zeroDirection(vertex, { x: 90, y: 200 }), 'down');
});

test('readingAtMark: the outer band reads the mark, the inner band 180 minus it', () => {
  assert.equal(readingAtMark(65, 'outer'), 65);
  assert.equal(readingAtMark(65, 'inner'), 115);
});

test('pointAtMark: the mark 0 is on the baseline, 90 is straight up from it', () => {
  const zero = pointAtMark(vertex, 0, 0, 50);
  assert.deepEqual([Math.round(zero.x), Math.round(zero.y)], [150, 100]);
  const ninety = pointAtMark(vertex, 0, 90, 50);
  assert.deepEqual([Math.round(ninety.x), Math.round(ninety.y)], [100, 50]);
});

test('pointAtMark: follows the turn of the protractor', () => {
  const turned = pointAtMark(vertex, 90, 0, 50); // baseline points up
  assert.deepEqual([Math.round(turned.x), Math.round(turned.y)], [100, 50]);
});

test('pointAtMark and markUnderFinger agree: the point lands on the mark it was given', () => {
  const point = pointAtMark(vertex, 30, 65, 50);
  assert.equal(markUnderFinger(vertex, 30, point), 65);
});

// ---- Does the protractor fit on the board? ----

const board = { width: 272, height: 272 };

test('protractorFits: baseline across the bottom, centred, fits', () => {
  assert.equal(
    protractorFits({ x: 136, y: 250 }, 0, 128, 12, board),
    true,
  );
});

test('protractorFits: a vertex near a side border does not fit', () => {
  assert.equal(
    protractorFits({ x: 40, y: 250 }, 0, 128, 12, board),
    false,
  );
});

test('protractorFits: the strip below the baseline counts', () => {
  assert.equal(
    protractorFits({ x: 136, y: 268 }, 0, 128, 12, board),
    false,
  );
});

test('protractorFits: turned over, the strip is on top and the arc goes down', () => {
  assert.equal(protractorFits({ x: 136, y: 22 }, 180, 128, 12, board), true);
  assert.equal(protractorFits({ x: 136, y: 250 }, 180, 128, 12, board), false);
});

test('angleFits: both sides may be tapped, so both placements must fit', () => {
  const middle = { x: 136, y: 136 };
  const a = { x: 186, y: 136 };
  const b = { x: 166, y: 100 };
  // A small protractor in the middle fits however it is turned
  assert.equal(angleFits(middle, a, b, 60, 12, board), true);
  // Near the bottom, tapping the right side opens the arc upwards (it fits),
  // but tapping the other one turns it over and it leaves the board
  const low = { x: 136, y: 150 };
  assert.equal(angleFits(low, { x: 186, y: 150 }, { x: 166, y: 190 }, 128, 12, board), false);
  assert.equal(protractorFits(low, 0, 128, 12, board), true);
});
