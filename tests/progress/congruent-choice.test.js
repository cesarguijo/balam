import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCongruent } from '../../public/progress/js/geometry.js';
import {
  congruentNumbers,
  placeSegments,
} from '../../public/progress/js/congruent-choice.js';

/** Many sets of numbers, as the generator gives them. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 300; seed += 1) {
    let state = seed + 1;
    const randomBetween = (from, to) => {
      state = (state * 48271) % 2147483647;
      return from + (state % (to - from + 1));
    };
    results.push(congruentNumbers(randomBetween));
  }
  return results;
}

test('numbers: the segment to copy is horizontal, 3 to 5 squares long', () => {
  for (const { reference } of allNumbers()) {
    assert.equal(reference.dy, 0);
    assert.ok(reference.dx >= 3 && reference.dx <= 5, `${reference.dx}`);
  }
});

/** A step on the grid as a segment from the origin, for isCongruent. */
function asSegment({ dx, dy }) {
  return [
    { x: 0, y: 0 },
    { x: dx, y: dy },
  ];
}

test('numbers: three options and exactly one is congruent with the segment', () => {
  for (const { reference, options } of allNumbers()) {
    assert.equal(options.length, 3);
    const same = options.filter((option) =>
      isCongruent(...asSegment(reference), ...asSegment(option)),
    );
    assert.equal(same.length, 1, JSON.stringify({ reference, options }));
  }
});

test('numbers: the congruent option is not always in the same place', () => {
  const places = new Set(allNumbers().map(({ correct }) => correct));
  assert.deepEqual([...places].sort(), [0, 1, 2]);
});

test('numbers: `correct` points to the congruent option', () => {
  for (const { reference, options, correct } of allNumbers()) {
    assert.ok(
      isCongruent(...asSegment(reference), ...asSegment(options[correct])),
    );
  }
});

test('numbers: every option is across or upright, so it can be counted', () => {
  for (const { options } of allNumbers()) {
    for (const { dx, dy } of options) assert.ok(dx === 0 || dy === 0);
  }
});

test('numbers: the trap goes the same way as the right one, 1 square off', () => {
  for (const { options, correct } of allNumbers()) {
    const right = options[correct];
    const isUpright = ({ dx }) => dx === 0;
    const size = ({ dx, dy }) => dx + dy;
    const traps = options.filter(
      (option, place) =>
        place !== correct && isUpright(option) === isUpright(right),
    );
    assert.equal(traps.length, 1);
    assert.equal(Math.abs(size(traps[0]) - size(right)), 1);
  }
});

test('numbers: the right one is sometimes across, sometimes upright', () => {
  const ways = new Set(
    allNumbers().map(({ options, correct }) => options[correct].dx === 0),
  );
  assert.equal(ways.size, 2);
});

test('numbers: no two options measure the same', () => {
  for (const { options } of allNumbers()) {
    const lengths = options.map(({ dx, dy }) => dx ** 2 + dy ** 2);
    assert.equal(new Set(lengths).size, 3);
  }
});

test('places: four segments, each in its own cell of the grid', () => {
  for (const numbers of allNumbers()) {
    const placed = placeSegments(numbers);
    assert.equal(placed.length, 4);
    placed.forEach(({ from, to }, slot) => {
      const cellX = (slot % 2) * 9;
      const cellY = Math.floor(slot / 2) * 8;
      for (const { x, y } of [from, to]) {
        assert.ok(x >= cellX && x <= cellX + 7, `x ${x} in cell ${slot}`);
        assert.ok(y >= cellY && y <= cellY + 6, `y ${y} in cell ${slot}`);
      }
    });
  }
});
