import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  askedEnds,
  checkCircumcentre,
  checkDistance,
  distanceNumbers,
  farCrossing,
  isPointBelow,
  circumcentre,
  crossingArc,
  threeBiggestOpening,
  threeCorners,
  threePointNumbers,
  checkMediatrix,
  checkPerpendicular,
  circleCrossings,
  cutBiggestOpening,
  farSideArc,
  footOn,
  lineCrossings,
  mediatrixArc,
  mediatrixNumbers,
  pointArc,
  pointArcMinimum,
  pointBiggestOpening,
  pointLineCorners,
  triangleCorners,
} from '../../public/progress/js/mediatrix.js';
import {
  fillCircumcentreTemplate,
  fillMediatrixTemplate,
  fillPointDistanceTemplate,
  fillPerpendicularPointTemplate,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-3.js';

const size = { width: 280, height: 280 };
const near = (a, b) => Math.abs(a - b) < 1e-6;
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('mediatrixNumbers never uses the triangle of the homework', () => {
  for (const pick of [(from) => from, (_, to) => to]) {
    assert.doesNotMatch(mediatrixNumbers(pick).letters, /[ABC]/);
  }
});

test('askedEnds: the two vertices that are not on top', () => {
  assert.deepEqual(askedEnds(0), [1, 2]);
  assert.deepEqual(askedEnds(2), [0, 1]);
});

test('every triangle and its arcs crossings fit on a small board', () => {
  for (let top = 0; top < 3; top += 1) {
    for (const slant of [-16, 0, 16]) {
      for (const lean of [-1, 1]) {
        const numbers = { letters: 'PQR', top, slant, lean };
        const corners = triangleCorners(size, numbers);
        const [one, two] = askedEnds(top).map((place) => corners[place]);
        const opening = gap(one, two) * 0.9;
        const crossings = circleCrossings(
          { centre: one, opening },
          { centre: two, opening },
        );
        for (const point of [...corners, ...crossings]) {
          assert.ok(point.x > 10 && point.x < 270, `x ${point.x}`);
          assert.ok(point.y > 10 && point.y < 270, `y ${point.y}`);
        }
      }
    }
  }
});

test('circleCrossings: same opening, both as far from each end', () => {
  const ends = [
    { centre: { x: 0, y: 0 }, opening: 5 },
    { centre: { x: 6, y: 0 }, opening: 5 },
  ];
  assert.deepEqual(circleCrossings(ends[0], ends[1]), [
    { x: 3, y: -4 },
    { x: 3, y: 4 },
  ]);
  assert.deepEqual(circleCrossings(ends[0], { ...ends[1], opening: 1 }), []);
});

test('mediatrixArc passes over both crossings', () => {
  const [one, two] = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
  ];
  const arc = mediatrixArc(one, two, 80);
  const crossings = circleCrossings(
    { centre: one, opening: 80 },
    { centre: two, opening: 80 },
  );
  for (const point of crossings) {
    const angle = Math.atan2(point.y, point.x);
    assert.ok(angle > arc.from && angle < arc.to);
  }
  assert.ok(near(arc.from, -arc.to));
});

test('checkMediatrix names each known mistake', () => {
  const drawn = { asked: [1, 2], ends: [2, 1], openings: [90, 90] };
  assert.equal(checkMediatrix(drawn), 'right');
  assert.equal(checkMediatrix({ ...drawn, ends: [0, 1] }), 'wrong-side');
  assert.equal(
    checkMediatrix({ ...drawn, openings: [90, 100] }),
    'wrong-opening',
  );
  assert.equal(checkMediatrix(undefined), 'wrong');
});

test('fillMediatrixTemplate names the side and leaves no blank', () => {
  const exercise = CLASSES[1].exercises.find(({ number }) => number === 3);
  const question = fillMediatrixTemplate(
    exercise.practiceTemplate,
    { letters: 'PQR', top: 0, slant: 8, lean: 1 },
    0,
  );
  assert.match(question.guidedSteps.steps[0].question, /QR/);
  assert.equal(question.guidedSteps.steps[0].input, 'bisect');
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/i);
});

// Class 79, exercise 3.2: the perpendicular from a point P outside the line m
test('pointLineCorners: P sits above m, a bit under a third of the board', () => {
  const numbers = { slant: 8, shift: -1 };
  const { point, line } = pointLineCorners(size, numbers);
  assert.equal(point.name, 'P');
  const height = gap(point, footOn(point, line[0], line[1]));
  assert.ok(Math.abs(height - 280 * 0.3) < 1.5);
  assert.ok(point.y < line[0].y && point.y < line[1].y);
});

test('footOn: the foot of the perpendicular on a horizontal line', () => {
  const foot = footOn({ x: 2, y: 5 }, { x: 0, y: 0 }, { x: 10, y: 0 });
  assert.deepEqual(foot, { x: 2, y: 0 });
});

test('lineCrossings: the two cuts of a circle on a line, left one first', () => {
  const crossings = lineCrossings(
    { x: 0, y: 0 },
    5,
    { x: -10, y: 3 },
    { x: 10, y: 3 },
  );
  assert.equal(crossings.length, 2);
  assert.ok(near(crossings[0].x, -4) && near(crossings[0].y, 3));
  assert.ok(near(crossings[1].x, 4) && near(crossings[1].y, 3));
  // A circle too small to reach the line cuts nothing
  assert.deepEqual(
    lineCrossings({ x: 0, y: 0 }, 2, { x: -10, y: 3 }, { x: 10, y: 3 }),
    [],
  );
});

test('pointArc passes over both cuts of the line', () => {
  const point = { x: 0, y: 0 };
  const [a, b] = [
    { x: -10, y: 3 },
    { x: 10, y: 3 },
  ];
  const arc = pointArc(point, footOn(point, a, b), 5);
  // The cuts (4, 3) and (-4, 3) are seen from P at these angles
  const right = Math.atan2(3, 4);
  const left = Math.atan2(3, -4);
  assert.ok(arc.from < right && right < arc.to);
  assert.ok(arc.from < left && left < arc.to);
});

test('checkPerpendicular names each known mistake', () => {
  const drawn = {
    point: { x: 0, y: 0 },
    through: [
      { x: 0, y: 3 },
      { x: 0, y: -3 },
    ],
    openings: [90, 90],
  };
  assert.equal(checkPerpendicular(drawn), 'right');
  assert.equal(
    checkPerpendicular({ ...drawn, openings: [90, 100] }),
    'wrong-opening',
  );
  assert.equal(
    checkPerpendicular({
      ...drawn,
      through: [
        { x: 9, y: 3 },
        { x: 9, y: -3 },
      ],
    }),
    'wrong',
  );
  assert.equal(checkPerpendicular(undefined), 'wrong');
});

test('pointArcMinimum and pointBiggestOpening keep the arc on the board', () => {
  assert.ok(pointArcMinimum(100) > 100);
  const biggest = pointBiggestOpening(100, 280);
  assert.ok(biggest > pointArcMinimum(100));
  assert.ok(biggest <= 280 * 0.45);
});

test('fillPerpendicularPointTemplate names P and the cuts, and leaves no blank', () => {
  const exercise = CLASSES[1].exercises.find(({ number }) => number === 2);
  const question = fillPerpendicularPointTemplate(
    exercise.practiceTemplate,
    { slant: -8, shift: 1 },
    1,
  );
  assert.equal(question.guidedSteps.bisect.point, true);
  assert.match(question.guidedSteps.steps[0].question, /\bP\b/);
  assert.match(question.guidedSteps.steps[0].solution, /\bA\b/);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/i);
});

test('cutBiggestOpening keeps both crossings on the board', () => {
  const a = { x: 40, y: 150 };
  const b = { x: 240, y: 150 };
  const opening = cutBiggestOpening(a, b, 280);
  const [top, bottom] = circleCrossings(
    { centre: a, opening },
    { centre: b, opening },
  );
  assert.ok(top.y >= 16 && bottom.y <= 280 - 16);
  // With room to spare, the limit is a little under AB
  assert.equal(cutBiggestOpening(a, { x: 100, y: 150 }, 280), 57);
});

test('farSideArc passes over the crossing on the other side of P', () => {
  const a = { x: 0, y: 0 };
  const b = { x: 6, y: 0 };
  const above = { x: 3, y: -10 };
  // The two circles of radius 5 cross below AB at (3, 4)
  for (const [centre, other] of [
    [a, b],
    [b, a],
  ]) {
    const arc = farSideArc(centre, other, above, 5);
    const angle = Math.atan2(4 - centre.y, 3 - centre.x);
    assert.ok(near((arc.from + arc.to) / 2, angle));
  }
});

/** Every figure the practice can make. */
function allThreePoints() {
  const all = [];
  for (const a of [-2, -1, 0, 1, 2]) {
    for (const b of [-2, -1, 0, 1, 2]) {
      for (const c of [-2, -1, 0, 1, 2]) {
        const angles = [350 + 5 * a, 90 + 5 * b, 200 + 5 * c];
        all.push({ letters: 'PQR', angles });
      }
    }
  }
  return all;
}

test('threePointNumbers never uses the letters of the homework', () => {
  assert.deepEqual(
    threePointNumbers((from) => from),
    { letters: 'PQR', angles: [340, 80, 190] },
  );
});

test('circumcentre is at the same distance from the three points', () => {
  const [a, b, c] = threeCorners(size, {
    letters: 'PQR',
    angles: [340, 80, 215],
  });
  const o = circumcentre(a, b, c);
  assert.ok(Math.abs(gap(o, a) - gap(o, b)) < 0.01);
  assert.ok(Math.abs(gap(o, a) - gap(o, c)) < 0.01);
});

test('every crossing and O stay on a narrow board', () => {
  for (const board of [size, { width: 250, height: 320 }]) {
    const inside = (p) =>
      p.x > 8 && p.x < board.width - 8 && p.y > 8 && p.y < board.height - 8;
    for (const numbers of allThreePoints()) {
      const [a, b, c] = threeCorners(board, numbers);
      assert.ok(inside(circumcentre(a, b, c)));
      for (const [one, two] of [
        [a, b],
        [b, c],
        [a, c],
      ]) {
        const opening = threeBiggestOpening(one, two);
        assert.ok(opening > gap(one, two) * 0.75);
        const crossings = circleCrossings(
          { centre: one, opening },
          { centre: two, opening },
        );
        // AC is accepted too, but the pupil is guided to AB and BC
        if (one === a && two === c) continue;
        assert.ok(crossings.every(inside), JSON.stringify(numbers));
      }
    }
  }
});

test('crossingArc passes over the crossing with the other end', () => {
  const a = { x: 0, y: 0 };
  const b = { x: 6, y: 0 };
  const arc = crossingArc(a, b, 5, -1);
  const middle = (arc.from + arc.to) / 2;
  assert.ok(near(5 * Math.cos(middle), 3));
  assert.ok(near(5 * Math.sin(middle), -4));
});

test('checkCircumcentre asks for equal openings and for O', () => {
  const same = [[90, 90], [80, 80]];
  assert.equal(checkCircumcentre({ openings: same, found: true }), 'right');
  assert.equal(checkCircumcentre({ openings: same, found: false }), 'wrong');
  assert.equal(checkCircumcentre(undefined), 'wrong');
  assert.equal(
    checkCircumcentre({ openings: [[90, 80]], found: false }),
    'wrong-opening',
  );
});

test('fillCircumcentreTemplate fills the letters of the three points', () => {
  const exercise = CLASSES.flatMap((one) => one.exercises).find(
    (one) => one.practiceTemplate?.type === 'circumcentre',
  );
  const question = fillCircumcentreTemplate(
    exercise.practiceTemplate,
    { letters: 'DEF', angles: [330, 90, 210] },
    0,
  );
  const [step] = question.guidedSteps.steps;
  assert.match(question.prompt, /D, E y F/);
  assert.match(step.question, /DE y de EF/);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/);
  assert.equal(question.guidedSteps.bisect.three, true);
});

// Class 80, exercise 5: the distance from P to the line m
test('pointLineCorners: with below, P sits under m', () => {
  const { point, line } = pointLineCorners(size, {
    slant: -8,
    shift: 1,
    below: true,
  });
  assert.ok(point.y > line[0].y && point.y > line[1].y);
  const height = gap(point, footOn(point, line[0], line[1]));
  assert.ok(Math.abs(height - 280 * 0.3) < 1.5);
});

test('distanceNumbers picks a side; the first two screens fix it', () => {
  assert.equal(distanceNumbers((from, to) => to).below, true);
  assert.equal(isPointBelow('watch', true), false);
  assert.equal(isPointBelow('steps', false), true);
  assert.equal(isPointBelow('task', false), false);
  assert.equal(isPointBelow('task', true), true);
});

test('farCrossing takes the crossing on the other side of P', () => {
  const crossings = [
    { x: 0, y: -3 },
    { x: 0, y: 3 },
  ];
  assert.deepEqual(farCrossing({ x: 0, y: -10 }, crossings), crossings[1]);
  assert.deepEqual(farCrossing({ x: 0, y: 10 }, crossings), crossings[0]);
  assert.equal(farCrossing({ x: 0, y: 10 }, []), undefined);
});

test('checkDistance names the slanted segment', () => {
  const drawn = {
    point: { x: 0, y: 0 },
    through: [
      { x: 0, y: 3 },
      { x: 0, y: -3 },
    ],
    openings: [90, 90],
    tapped: 'foot',
  };
  assert.equal(checkDistance(drawn), 'right');
  assert.equal(checkDistance({ ...drawn, tapped: 'cut' }), 'oblique');
  assert.equal(
    checkDistance({ ...drawn, openings: [90, 99] }),
    'wrong-opening',
  );
  assert.equal(checkDistance(undefined), 'wrong');
});

test('fillPointDistanceTemplate marks the figure and leaves no blank', () => {
  const exercise = CLASSES[2].exercises[0];
  const question = fillPointDistanceTemplate(
    exercise.practiceTemplate,
    { slant: 0, shift: 0, below: true },
    0,
  );
  assert.equal(question.guidedSteps.bisect.distance, true);
  assert.equal(question.guidedSteps.bisect.below, true);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/i);
});
