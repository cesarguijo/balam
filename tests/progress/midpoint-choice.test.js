import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkedKind,
  checkHalf,
  checkOther,
  checkPoint,
  checkReason,
  checkSide,
  checkSideSum,
  choiceNumbers,
  choiceSegments,
  hiddenSide,
  pointMistake,
} from '../../public/progress/js/midpoint-choice.js';

/** Many sets of numbers, as the generator gives them. */
function allNumbers() {
  const results = [];
  let previous;
  for (let seed = 0; seed < 300; seed += 1) {
    let state = seed + 1;
    const randomBetween = (from, to) => {
      state = (state * 48271) % 2147483647;
      return from + (state % (to - from + 1));
    };
    previous = choiceNumbers(randomBetween, previous);
    results.push(previous);
  }
  return results;
}

test('numbers: the whole is 8, 12 or 14, never the 10 of the task', () => {
  for (const numbers of allNumbers()) {
    assert.ok([8, 12, 14].includes(numbers.at[4]));
  }
});

test('numbers: the midpoint is one of the three middle points', () => {
  for (const { at, middle } of allNumbers()) {
    assert.ok([1, 2, 3].includes(middle));
    assert.equal(at[middle], at[4] / 2);
  }
});

test('numbers: every point is after the one before', () => {
  for (const { at } of allNumbers()) {
    for (let index = 1; index < 5; index += 1) {
      assert.ok(at[index] > at[index - 1], `${at}`);
    }
  }
});

test('numbers: a point next to the midpoint is only 1 away', () => {
  for (const { at, middle } of allNumbers()) {
    const nextTo = [at[middle - 1], at[middle + 1]];
    assert.ok(nextTo.some((place) => Math.abs(place - at[middle]) === 1));
  }
});

test('numbers: the side with all its numbers has two parts or more', () => {
  for (const numbers of allNumbers()) {
    const { middle } = numbers;
    const parts = hiddenSide(numbers) === 'start' ? 4 - middle : middle;
    assert.ok(parts >= 2);
  }
});

test('numbers: the part with no number changes side on each try', () => {
  const sides = allNumbers().map(hiddenSide);
  for (let index = 1; index < sides.length; index += 1) {
    assert.notEqual(sides[index], sides[index - 1]);
  }
});

test('numbers: «is it the midpoint?» asks about it or its neighbor', () => {
  const kinds = new Set();
  for (const { at, middle, checked } of allNumbers()) {
    const away = Math.abs(at[checked] - at[middle]);
    assert.ok(away <= 1 && checked > 0 && checked < 4);
    kinds.add(away);
  }
  assert.deepEqual([...kinds].sort(), [0, 1]);
});

// B  1  C    ?    D  1  E    5    F       (BF = 12, D is the midpoint)
const example = {
  letters: ['B', 'C', 'D', 'E', 'F'],
  at: [0, 1, 6, 7, 12],
  middle: 2,
  hidden: 1,
  checked: 3,
};

test('segments: the side with all its numbers and the other one', () => {
  assert.deepEqual(choiceSegments(example), {
    whole: 'BF',
    half: 6,
    point: 'D',
    side: { name: 'DF', parts: ['DE', 'EF'] },
    other: { name: 'BD', parts: ['BC', 'CD'] },
    hiddenPart: 'CD',
    lengths: { BC: 1, CD: 5, DE: 1, EF: 5, BF: 12, DF: 6, BD: 6 },
  });
});

test('segments: with the part with no number on the right', () => {
  const numbers = { ...example, hidden: 3 };
  const { side, other, hiddenPart } = choiceSegments(numbers);
  assert.deepEqual(side, { name: 'BD', parts: ['BC', 'CD'] });
  assert.deepEqual(other, { name: 'DF', parts: ['DE', 'EF'] });
  assert.equal(hiddenPart, 'EF');
});

test('half: the whole divided by 2', () => {
  assert.equal(checkHalf(6, example), 'right');
});

test('half: the whole is not its half', () => {
  assert.equal(checkHalf(12, example), 'whole');
});

test('half: only the numbers shown, 1 + 1 + 5, or half of them', () => {
  assert.equal(checkHalf(7, example), 'shown-sum');
  assert.equal(checkHalf(3.5, example), 'shown-sum');
  assert.equal(checkHalf(5, example), 'wrong');
});

test('side sum: the side is the sum of its parts, in any order', () => {
  assert.equal(checkSideSum(['DF', '=', 'DE', '+', 'EF'], example), 'right');
  assert.equal(checkSideSum(['DF', '=', 'EF', '+', 'DE'], example), 'right');
  assert.equal(checkSideSum(['DE', '+', 'EF', '=', 'DF'], example), 'right');
});

test('side sum: one part only is not the whole side', () => {
  assert.equal(checkSideSum(['DF', '=', 'EF'], example), 'one-part');
  assert.equal(checkSideSum(['DE', '=', 'DF'], example), 'one-part');
  assert.equal(checkSideSum(['DF', '+', 'DE', '=', 'EF'], example), 'wrong');
});

test('side: its length is the sum of its parts', () => {
  assert.equal(checkSide(6, example), 'right');
  assert.equal(checkSide(5, example), 'one-part');
  assert.equal(checkSide(1, example), 'one-part');
  assert.equal(checkSide(8, example), 'wrong');
});

test('other side: the whole minus the side', () => {
  assert.equal(checkOther(6, example), 'right');
  assert.equal(checkOther(12, example), 'whole');
  assert.equal(checkOther(4, example), 'wrong');
});

test('other side: the part shown alone forgets the one with no number', () => {
  assert.equal(checkOther(1, example), 'shown-only');
});

test('point: the midpoint, or the letter chosen as the mistake', () => {
  assert.equal(checkPoint('D', example), 'right');
  assert.equal(checkPoint('E', example), 'E');
});

test('point: a wrong point with all its parts measured from the end', () => {
  // EF = 5, not 6
  assert.deepEqual(pointMistake('E', example), {
    kind: 'counted',
    segment: 'EF',
    length: 5,
  });
});

test('point: a wrong point past the part with no number', () => {
  assert.deepEqual(pointMistake('C', example), { kind: 'hidden' });
});

test('reason: both things, on the segment and equal halves', () => {
  assert.equal(checkReason('both'), 'right');
  assert.equal(checkReason('on'), 'on');
  assert.equal(checkReason('eye'), 'eye');
});

test('check: the midpoint, or the point 1 away', () => {
  assert.equal(checkedKind({ ...example, checked: 2 }), 'yes');
  assert.equal(checkedKind(example), 'uneven');
});
