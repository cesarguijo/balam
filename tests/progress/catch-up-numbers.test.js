import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  catchUpNumbers,
  smallCatchUpNumbers,
  catchUpDistances,
  catchUpEquations,
  catchUpGap,
  catchUpSolution,
  timeText,
  MEDIA,
  PLACES,
  SMALL_PROBLEMS,
} from '../../public/progress/js/catch-up.js';
import { BUYERS } from '../../public/progress/js/money.js';

// Exercise 2.3 (ADR 0146): the second one leaves h later, is faster, and
// reaches the first one at the same point

/** A `randomBetween` that is always the same, so the test repeats. */
function seeded(seed) {
  let state = seed;
  return (min, max) => {
    state = (state * 9301 + 49297) % 233280;
    return min + Math.floor((state / 233280) * (max - min + 1));
  };
}

const large = Array.from({ length: 3000 }, (_, i) =>
  catchUpNumbers(seeded(i + 1)),
);
const small = Array.from({ length: 500 }, (_, i) =>
  smallCatchUpNumbers(seeded(i + 1)),
);

test('large: the second one is faster and both travel the same distance', () => {
  for (const numbers of large) {
    const shown = JSON.stringify(numbers);
    const { v1, v2, h, x, d, head, distance } = numbers;
    assert.ok(v2 > v1, shown);
    assert.equal(d, v2 - v1, shown);
    assert.equal(head, v1 * h, shown);
    // The same point: v1(h + x) = v2·x, and the gap closes in x time units
    assert.equal(v1 * (h + x), v2 * x, shown);
    assert.equal(distance, v2 * x, shown);
    assert.equal(head, d * x, shown);
  }
});

test('large: ranges of each medium, and x from 2 to 12', () => {
  for (const numbers of large) {
    const shown = JSON.stringify(numbers);
    const { firstSpeeds, head, fastest } = MEDIA[numbers.medium];
    assert.ok(firstSpeeds.includes(numbers.v1), shown);
    assert.ok(numbers.h >= head[0] && numbers.h <= head[1], shown);
    assert.ok(numbers.v2 <= fastest, shown);
    assert.ok(Number.isInteger(numbers.x), shown);
    assert.ok(numbers.x >= 2 && numbers.x <= 12, shown);
  }
  // The ranges of the ADR
  assert.deepEqual(MEDIA.map(({ id }) => id), ['walking', 'bicycle', 'car']);
  assert.deepEqual(MEDIA[0].firstSpeeds, [40, 50, 60, 70, 80]);
  assert.deepEqual([MEDIA[0].head, MEDIA[0].fastest], [[2, 10], 100]);
  assert.deepEqual([MEDIA[1].head, MEDIA[1].fastest], [[1, 3], 30]);
  assert.deepEqual([MEDIA[2].head, MEDIA[2].fastest], [[1, 3], 120]);
});

test('large: the three media all appear', () => {
  assert.equal(new Set(large.map(({ medium }) => medium)).size, 3);
});

test('large: the distance is never x or h + x, so the answers do not repeat', () => {
  for (const { distance, x, h } of large) {
    assert.notEqual(distance, x);
    assert.notEqual(distance, h + x);
    assert.notEqual(h + x, x);
  }
});

test('large: a coefficient of 1 is never generated', () => {
  for (const { v1, v2, d } of large) {
    assert.ok(v1 >= 10 && v2 >= 10 && d >= 1);
  }
});

test('the task and the example of the guide are never generated', () => {
  for (const { v1, v2, h } of [...large, ...small]) {
    const key = [v1, v2, h].join();
    assert.notEqual(key, '50,70,2', 'task');
    assert.notEqual(key, '50,80,6', 'example');
  }
});

test('names always differ, and the lists are used', () => {
  for (const { first, second, place } of [...large, ...small]) {
    assert.notEqual(first, second);
    assert.ok(first >= 0 && first < BUYERS.length);
    assert.ok(second >= 0 && second < BUYERS.length);
    assert.ok(place >= 0 && place < PLACES.length);
  }
  assert.equal(new Set(large.map(({ second }) => second)).size, BUYERS.length);
  assert.equal(new Set(large.map(({ fasterFirst }) => fasterFirst)).size, 2);
});

// The small problem of the first practice

test('small: only three problems exist under the rules of the ADR', () => {
  assert.deepEqual(
    SMALL_PROBLEMS.map(({ v1, v2, x }) => [v1, v2, x]),
    [
      [30, 50, 3],
      [20, 30, 4],
      [40, 60, 4],
    ],
  );
  // Looking for them: h = 2, v1 from 20 to 40, x 3 or 4, d a multiple of 10
  const found = [];
  for (let v1 = 20; v1 <= 40; v1 += 10) {
    for (const x of [3, 4]) {
      const d = (v1 * 2) / x;
      if (d % 10 === 0 && v1 * 2 !== v1 + d) found.push([v1, v1 + d, x]);
    }
  }
  assert.deepEqual(
    found.sort((p, q) => p[0] - q[0]),
    [
      [20, 30, 4],
      [30, 50, 3],
      [40, 60, 4],
    ],
  );
});

test('small: all three appear, by car, and the same point holds', () => {
  assert.equal(new Set(small.map(({ v1 }) => v1)).size, 3);
  for (const numbers of small) {
    const shown = JSON.stringify(numbers);
    const { medium, v1, v2, h, x, d, head } = numbers;
    assert.equal(MEDIA[medium].id, 'car', shown);
    assert.equal(h, 2, shown);
    assert.ok(h + x <= 6, shown);
    assert.equal(v1 * (h + x), v2 * x, shown);
    assert.equal(head, d * x, shown);
  }
});

test('small: no option repeats in the first questions', () => {
  for (const { head, v1, v2, d, x, h } of small) {
    const shown = `${v1},${v2}`;
    // count 1: the km of the first one when the second leaves
    assert.equal(new Set([head, v1, v2]).size, 3, shown);
    // count 2: the gap taken each hour, and adding speeds
    assert.equal(new Set([d, v1 + v2, v2]).size, 3, shown);
    // discover: x, h + x, h
    assert.equal(new Set([x, h + x, h]).size, 3, shown);
  }
});

// Words of the options

test('a time unit is singular for 1 and plural for the rest', () => {
  assert.equal(timeText(1, MEDIA[2]), '1\u00a0hora');
  assert.equal(timeText(5, MEDIA[2]), '5\u00a0horas');
  assert.equal(timeText(1, MEDIA[0]), '1\u00a0minuto');
  assert.equal(timeText(10, MEDIA[0]), '10\u00a0minutos');
});

test('distances: the right ones and the mistakes of the ADR', () => {
  const { first, second } = catchUpDistances({ v1: 50, v2: 70, h: 2 });
  const nb = '\u00a0';
  assert.equal(second.right, '70x');
  assert.deepEqual(second.wrong, [`70${nb}+${nb}x`, `70(2${nb}+${nb}x)`]);
  assert.equal(first.right, `50(2${nb}+${nb}x)`);
  assert.deepEqual(first.wrong, [
    '50x',
    `50(x${nb}−${nb}2)`,
    `50x${nb}+${nb}2`,
  ]);
});

test('equations: the right one and three mistakes, in either order', () => {
  const nb = '\u00a0';
  const base = { v1: 50, v2: 70, h: 2 };
  assert.deepEqual(catchUpEquations({ ...base, fasterFirst: false }), {
    right: `50(2${nb}+${nb}x)${nb}=${nb}70x`,
    wrong: [
      `50x${nb}=${nb}70(2${nb}+${nb}x)`,
      `50x${nb}=${nb}70x`,
      `50(2${nb}+${nb}x)${nb}=${nb}70`,
    ],
  });
  assert.equal(
    catchUpEquations({ ...base, fasterFirst: true }).right,
    `70x${nb}=${nb}50(2${nb}+${nb}x)`,
  );
  for (const numbers of large) {
    const { right, wrong } = catchUpEquations(numbers);
    assert.equal(new Set([right, ...wrong]).size, 4, right);
  }
});

test('gap table: from the head start down to 0 in x rows', () => {
  assert.deepEqual(catchUpGap({ head: 100, d: 20, x: 5 }), [
    { time: 0, gap: 100 },
    { time: 1, gap: 80 },
    { time: 2, gap: 60 },
    { time: 3, gap: 40 },
    { time: 4, gap: 20 },
    { time: 5, gap: 0 },
  ]);
  // At most 5 rows (x ≤ 4) in the small problems, so it fits at 320 px
  for (const numbers of small) {
    const rows = catchUpGap(numbers);
    assert.ok(rows.length <= 5);
    assert.equal(rows.at(-1).gap, 0);
  }
  for (const numbers of large) {
    assert.equal(catchUpGap(numbers).at(-1).gap, 0);
  }
});

// `solve`: x on both sides with parentheses, and no loose number on one side

test('solve: the task of the guide, either side first', () => {
  const nb = '\u00a0';
  const task = { v1: 50, v2: 70, h: 2, x: 5, d: 20, head: 100 };
  assert.deepEqual(catchUpSolution({ ...task, fasterFirst: false }), [
    `50(2${nb}+${nb}x)${nb}=${nb}70x`,
    `100${nb}+${nb}50x${nb}=${nb}70x`,
    `50x${nb}−${nb}70x${nb}=${nb}−100`,
    `−20x${nb}=${nb}−100`,
    `x${nb}=${nb}−100${nb}÷${nb}(−20)`,
    `x${nb}=${nb}5`,
  ]);
  assert.deepEqual(catchUpSolution({ ...task, fasterFirst: true }), [
    `70x${nb}=${nb}50(2${nb}+${nb}x)`,
    `70x${nb}=${nb}100${nb}+${nb}50x`,
    `70x${nb}−${nb}50x${nb}=${nb}100`,
    `20x${nb}=${nb}100`,
    `x${nb}=${nb}100${nb}÷${nb}20`,
    `x${nb}=${nb}5`,
  ]);
});

test('solve: never writes "− 0", and always ends in the x of the problem', () => {
  for (const numbers of [...large, ...small]) {
    const lines = catchUpSolution(numbers);
    const shown = JSON.stringify(numbers);
    assert.equal(lines.length, 6, shown);
    for (const line of lines) {
      assert.ok(!/[+−]\u00a00(?!\d)/.test(line), `${line} ${shown}`);
    }
    assert.equal(lines.at(-1), `x\u00a0=\u00a0${numbers.x}`, shown);
    // The division is the head start over what the second one takes each time
    assert.ok(lines.at(-2).includes(String(numbers.head)), shown);
    assert.ok(lines.at(-2).includes(String(numbers.d)), shown);
  }
});
