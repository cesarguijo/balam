import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  arcCrossings,
  arcOnSide,
  bisectorApex,
  isBisectorRay,
  bisectorTolerance,
  compassHinge,
  newCompass,
  setOpening,
  autoArc,
  cutsOfArcs,
  canDrawArc,
  glideCompass,
  arcGrowth,
  hingeTurn,
  compassHingeTurned,
  turnBetween,
  nextSpot,
  placeNeedle,
  smallestOpening,
  rayPassesNear,
  pencilTip,
  addArc,
  arcCutOnSide,
  compassHingeSide,
  smallestCrossOpening,
} from '../../public/progress/js/compass.js';

test('arcCrossings: two arcs of the same opening cross in two points', () => {
  // Centres 6 apart, opening 5: the crossings are (3, -4) and (3, 4).
  const crossings = arcCrossings({ x: 0, y: 0 }, { x: 6, y: 0 }, 5);
  assert.deepEqual(crossings, [
    { x: 3, y: -4 },
    { x: 3, y: 4 },
  ]);
});

test('arcCrossings: the centres can be one above the other', () => {
  const crossings = arcCrossings({ x: 0, y: 0 }, { x: 0, y: 6 }, 5);
  assert.deepEqual(crossings, [
    { x: -4, y: 3 },
    { x: 4, y: 3 },
  ]);
});

test('arcCrossings: arcs that only touch cross in one point', () => {
  const crossings = arcCrossings({ x: 0, y: 0 }, { x: 10, y: 0 }, 5);
  assert.deepEqual(crossings, [{ x: 5, y: 0 }]);
});

test('arcCrossings: an opening too small gives no crossing', () => {
  // «Abre más el compás»
  assert.deepEqual(arcCrossings({ x: 0, y: 0 }, { x: 10, y: 0 }, 4), []);
});

test('arcCrossings: two arcs with the same centre never cross in a point', () => {
  assert.deepEqual(arcCrossings({ x: 2, y: 2 }, { x: 2, y: 2 }, 5), []);
});

test('arcOnSide: the arc cuts the side at the opening from the vertex', () => {
  // Side going right: 3-4-5 triangle, so the cut is 5 away along (3, 4).
  const cut = arcOnSide({ x: 0, y: 0 }, { x: 30, y: 40 }, 5);
  assert.deepEqual(cut, { x: 3, y: 4 });
});

test('arcOnSide: the cut does not depend on how far the touched point is', () => {
  const near = arcOnSide({ x: 10, y: 10 }, { x: 20, y: 10 }, 5);
  const far = arcOnSide({ x: 10, y: 10 }, { x: 200, y: 10 }, 5);
  assert.deepEqual(near, { x: 15, y: 10 });
  assert.deepEqual(far, near);
});

test('arcOnSide: a side with no direction has no cut', () => {
  assert.equal(arcOnSide({ x: 4, y: 4 }, { x: 4, y: 4 }, 5), null);
});

test('rayPassesNear: a ray right through the point passes', () => {
  assert.equal(
    rayPassesNear({ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 40, y: 40 }, 12),
    true,
  );
});

test('rayPassesNear: a point a little off the ray still passes', () => {
  // 40 px along the ray and 8 px beside it.
  assert.equal(
    rayPassesNear({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 40, y: 8 }, 12),
    true,
  );
});

test('rayPassesNear: a point too far from the ray does not pass', () => {
  assert.equal(
    rayPassesNear({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 40, y: 20 }, 12),
    false,
  );
});

test('rayPassesNear: a point behind the start is not on the ray', () => {
  // It is on the line, but a ray has a beginning (ADR 0149).
  assert.equal(
    rayPassesNear({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: -40, y: 0 }, 12),
    false,
  );
});

test('rayPassesNear: a ray with no direction passes through nothing', () => {
  assert.equal(
    rayPassesNear({ x: 5, y: 5 }, { x: 5, y: 5 }, { x: 5, y: 5 }, 12),
    false,
  );
});

test('bisectorApex: the fourth corner of the rhombus, with the same opening', () => {
  // Sides at 0° and 90° (screen: right and up), opening 10: the rhombus is a
  // square, so the corner opposite the vertex is (10, -10).
  const apex = bisectorApex(
    { x: 0, y: 0 },
    [
      { x: 50, y: 0 },
      { x: 0, y: -50 },
    ],
    10,
  );
  assert.equal(apex.x, 10);
  assert.equal(apex.y, -10);
});

test('bisectorApex: it lies on the bisector of a slanted angle', () => {
  // 60° between the sides: the bisector goes at 30°, and the diagonal of a
  // rhombus of side 10 and angle 60° measures 10·√3.
  const apex = bisectorApex(
    { x: 0, y: 0 },
    [
      { x: 100, y: 0 },
      { x: 50, y: -50 * Math.sqrt(3) },
    ],
    10,
  );
  assert.ok(Math.abs(apex.x - 15) < 1e-9);
  assert.ok(Math.abs(apex.y + 5 * Math.sqrt(3)) < 1e-9);
});

test('bisectorApex: a straight angle has no rhombus', () => {
  // Both cuts are opposite and the arcs only touch at the vertex.
  const apex = bisectorApex(
    { x: 0, y: 0 },
    [
      { x: 50, y: 0 },
      { x: -50, y: 0 },
    ],
    10,
  );
  assert.equal(apex, null);
});

// The tolerance must stay below opening · sin(angle), the distance from the
// apex to a side (10 here), or a side would pass for the bisector.
const rightAngle = [
  { x: 50, y: 0 },
  { x: 0, y: -50 },
];

test('isBisectorRay: a ray from the vertex through the apex is the bisector', () => {
  assert.equal(
    isBisectorRay({ x: 0, y: 0 }, rightAngle, 10, { x: 30, y: -30 }, 3),
    true,
  );
});

test('isBisectorRay: a ray through a side is not the bisector', () => {
  assert.equal(
    isBisectorRay({ x: 0, y: 0 }, rightAngle, 10, { x: 50, y: 0 }, 3),
    false,
  );
});

test('isBisectorRay: with no apex there is nothing to hit', () => {
  const straight = [
    { x: 50, y: 0 },
    { x: -50, y: 0 },
  ];
  assert.equal(
    isBisectorRay({ x: 0, y: 0 }, straight, 10, { x: 0, y: -30 }, 3),
    false,
  );
});

test('bisectorTolerance: stays under the distance from the apex to a side, for every angle', () => {
  const opening = 100;
  for (let degrees = 40; degrees <= 160; degrees += 10) {
    const toSide = opening * Math.sin((degrees * Math.PI) / 180);
    assert.ok(bisectorTolerance(opening) < toSide, `${degrees}°`);
  }
});

test('compassHinge: the hinge is above the needle and the pencil (3-4-5)', () => {
  // Legs of 5, feet 6 apart: the hinge is 4 above the middle (screen: y down).
  const hinge = compassHinge({ x: 0, y: 0 }, { x: 6, y: 0 }, 5, 'above');
  assert.deepEqual(hinge, { x: 3, y: -4 });
});

test('compassHinge: it can go on the other side', () => {
  const hinge = compassHinge({ x: 0, y: 0 }, { x: 6, y: 0 }, 5, 'below');
  assert.deepEqual(hinge, { x: 3, y: 4 });
});

test('compassHinge: the same side is kept when the feet are one above the other', () => {
  // "Above" is the side of the screen that is higher, or the left if level.
  const hinge = compassHinge({ x: 0, y: 0 }, { x: 0, y: 6 }, 5, 'above');
  assert.deepEqual(hinge, { x: -4, y: 3 });
});

test('compassHinge: feet farther apart than both legs stretch the compass flat', () => {
  // The legs cannot reach: the hinge stays on the line between the feet.
  const hinge = compassHinge({ x: 0, y: 0 }, { x: 20, y: 0 }, 5, 'above');
  assert.deepEqual(hinge, { x: 10, y: 0 });
});

test('bisectorApex: the arcs from the cuts may have a different, bigger opening', () => {
  // Cuts at (10, 0) and (0, -10); arcs of 20 from each: they cross on the
  // bisector (the line y = -x), 13.23 beyond the middle of the cuts.
  const apex = bisectorApex({ x: 0, y: 0 }, rightAngle, 10, 20);
  const beyond = Math.sqrt(350) * Math.SQRT1_2;
  assert.ok(Math.abs(apex.x - (5 + beyond)) < 1e-9);
  assert.ok(Math.abs(apex.y + (5 + beyond)) < 1e-9);
});

test('bisectorApex: arcs from the cuts that are opened too little do not cross', () => {
  // The cuts are 14.14 apart, so arcs of 5 never meet: «Abre más el compás».
  assert.equal(bisectorApex({ x: 0, y: 0 }, rightAngle, 10, 5), null);
});

test('isBisectorRay: it works when the arcs from the cuts have another opening', () => {
  // The apex is at (18.23, -18.23): the same line, farther away.
  assert.equal(
    isBisectorRay({ x: 0, y: 0 }, rightAngle, 10, { x: 40, y: -40 }, 3, 20),
    true,
  );
});

test('newCompass: it has drawn nothing', () => {
  assert.deepEqual(newCompass({ x: 1, y: 2 }, 60, 0), {
    needle: { x: 1, y: 2 },
    opening: 60,
    direction: 0,
    arcs: [],
  });
});

test('placeNeedle: on the vertex the pencil lies on the first side', () => {
  const compass = newCompass({ x: 90, y: 90 }, 60, 1);
  const vertex = { x: 0, y: 0 };
  const placed = placeNeedle(compass, vertex, vertex, [
    { x: 100, y: 0 },
    { x: 0, y: 100 },
  ]);
  assert.deepEqual(placed.needle, vertex);
  assert.equal(placed.direction, 0);
  assert.equal(placed.opening, 60);
});

test('placeNeedle: on another point the pencil lies toward the vertex', () => {
  const compass = newCompass({ x: 90, y: 90 }, 60, 1);
  const vertex = { x: 0, y: 0 };
  const placed = placeNeedle(compass, { x: 10, y: 0 }, vertex, [
    { x: 100, y: 0 },
    { x: 0, y: 100 },
  ]);
  assert.ok(Math.abs(Math.abs(placed.direction) - Math.PI) < 1e-9);
});

test('compassHingeSide: the legs do not lie along a side of the angle', () => {
  // Feet 6 apart, legs of 5: the hinge is (3, -4) above or (3, 4) below.
  // Sides at 0° and 45° up the screen: «above» would hide the second one
  const vertex = { x: 0, y: 0 };
  const sides = [
    { x: 100, y: 0 },
    { x: 100, y: -100 },
  ];
  const side = compassHingeSide(vertex, { x: 6, y: 0 }, 5, vertex, sides);
  assert.equal(side, 'below');
});

const near = (a, b) => Math.abs(a - b) < 1e-9;

test('pencilTip: the pencil is one opening away from the needle, at the angle', () => {
  const right = pencilTip({ x: 10, y: 10 }, 5, 0);
  assert.ok(near(right.x, 15) && near(right.y, 10));
  const down = pencilTip({ x: 10, y: 10 }, 5, Math.PI / 2);
  assert.ok(near(down.x, 10) && near(down.y, 15));
});

test('arcCutOnSide: an arc on the vertex cuts the side it passed over', () => {
  const vertex = { x: 0, y: 0 };
  const arc = {
    centre: vertex,
    opening: 10,
    from: -0.15,
    to: Math.PI / 2 + 0.15,
  };
  assert.deepEqual(arcCutOnSide(arc, vertex, { x: 100, y: 0 }), {
    x: 10,
    y: 0,
  });
  const up = arcCutOnSide(arc, vertex, { x: 0, y: 100 });
  assert.ok(near(up.x, 0) && near(up.y, 10));
});

test('arcCutOnSide: no cut if the arc stopped before the side, or is not on the vertex', () => {
  const vertex = { x: 0, y: 0 };
  const short = { centre: vertex, opening: 10, from: 0.3, to: 1 };
  assert.equal(arcCutOnSide(short, vertex, { x: 100, y: 0 }), null);
  const elsewhere = { centre: { x: 50, y: 0 }, opening: 10, from: -1, to: 1 };
  assert.equal(arcCutOnSide(elsewhere, vertex, { x: 100, y: 0 }), null);
});

test('arcCutOnSide: an arc drawn backwards cuts the same sides', () => {
  const vertex = { x: 0, y: 0 };
  const arc = { centre: vertex, opening: 10, from: 1, to: -0.2 };
  assert.deepEqual(arcCutOnSide(arc, vertex, { x: 100, y: 0 }), {
    x: 10,
    y: 0,
  });
});

const sides = [
  { x: 100, y: 0 },
  { x: 0, y: 100 },
];
const vertex = { x: 0, y: 0 };

test('setOpening: it stays between the smallest and the biggest opening', () => {
  const compass = newCompass({ x: 0, y: 0 }, 60, 0);
  assert.equal(setOpening(compass, 90, 160).opening, 90);
  assert.equal(setOpening(compass, 5, 160).opening, smallestOpening);
  assert.equal(setOpening(compass, 500, 160).opening, 160);
});

test('autoArc: from the vertex it goes across the angle with a little extra', () => {
  // Sides going right (0 rad) and down the screen (π/2 rad)
  const arc = autoArc(newCompass(vertex, 10, 0), vertex, sides);
  assert.ok(near(arc.from, -0.15));
  assert.ok(near(arc.to, Math.PI / 2 + 0.15));
  assert.equal(arc.opening, 10);
});

test('autoArc: from a cut it goes around where it crosses the other arc', () => {
  // The first arc (opening 10) cuts the sides at (10, 0) and (0, 10)
  const first = autoArc(newCompass(vertex, 10, 0), vertex, sides);
  const compass = addArc(newCompass({ x: 10, y: 0 }, 10, 0), first);
  const arc = autoArc(compass, vertex, sides);
  // They cross at (10, 10): straight down the screen from (10, 0)
  assert.ok(near(arc.from, Math.PI / 2 - 0.5));
  assert.ok(near(arc.to, Math.PI / 2 + 0.5));
});

test('addArc: the arc is kept', () => {
  const compass = newCompass(vertex, 10, 0);
  const arc = autoArc(compass, vertex, sides);
  const next = addArc(compass, arc);
  assert.deepEqual(next.arcs, [arc]);
  // The pencil stays where the arc ended
  assert.equal(next.direction, arc.to);
});

test('cutsOfArcs: the arc over the angle cuts both sides', () => {
  const arc = autoArc(newCompass(vertex, 10, 0), vertex, sides);
  const [first, second] = cutsOfArcs([arc], vertex, sides);
  assert.deepEqual(first, { x: 10, y: 0 });
  assert.ok(near(second.x, 0) && near(second.y, 10));
});

test('canDrawArc: only with the needle on the vertex or on a cut', () => {
  assert.equal(canDrawArc(newCompass(vertex, 10, 0), vertex, sides), true);
  assert.equal(
    canDrawArc(newCompass({ x: 50, y: 50 }, 10, 0), vertex, sides),
    false,
  );
  // On a cut, once the first arc exists
  const first = autoArc(newCompass(vertex, 10, 0), vertex, sides);
  const onCut = addArc(newCompass({ x: 10, y: 0 }, 10, 0), first);
  assert.equal(canDrawArc(onCut, vertex, sides), true);
});

test('canDrawArc: the same arc is not drawn twice', () => {
  const compass = newCompass(vertex, 10, 0);
  const drawn = addArc(compass, autoArc(compass, vertex, sides));
  assert.equal(canDrawArc(drawn, vertex, sides), false);
  // With another opening it is a new arc
  assert.equal(canDrawArc(setOpening(drawn, 40, 160), vertex, sides), true);
});

test('glideCompass: halfway, the needle is halfway and the pencil has turned half', () => {
  const from = newCompass({ x: 0, y: 0 }, 50, 0);
  const to = newCompass({ x: 10, y: 20 }, 50, 1);
  const half = glideCompass(from, to, 0.5);
  assert.deepEqual(half.needle, { x: 5, y: 10 });
  assert.ok(near(half.direction, 0.5));
  assert.deepEqual(glideCompass(from, to, 1).needle, to.needle);
});

test('glideCompass: the pencil turns by the shortest way, not through 0', () => {
  const from = newCompass({ x: 0, y: 0 }, 50, 3);
  const to = newCompass({ x: 0, y: 0 }, 50, -3);
  // −3 rad is 0.283 rad past 3 rad going round: halfway is 3.14
  assert.ok(
    near(glideCompass(from, to, 0.5).direction, 3 + (2 * Math.PI - 6) / 2),
  );
});

test('arcGrowth: the arc grows with the pencil, from nothing to the whole arc', () => {
  const arc = { centre: { x: 0, y: 0 }, opening: 10, from: 1, to: 2 };
  const start = arcGrowth(arc, 0);
  assert.ok(near(start.direction, 1));
  assert.ok(near(start.arc.to, 1));
  const middle = arcGrowth(arc, 0.5);
  assert.ok(near(middle.direction, 1.5));
  assert.equal(middle.arc.from, 1);
  assert.deepEqual(arcGrowth(arc, 1).arc, arc);
});

test('turnBetween: turns by the shortest way', () => {
  assert.ok(near(turnBetween(0, 1, 0.5), 0.5));
  // From 3 to 6 rad the short way goes through π, not through 0
  assert.ok(near(turnBetween(6, 0.5, 1), 0.5 + 2 * Math.PI));
});

test('compassHingeTurned: the hinge stays on the same side of needle → pencil', () => {
  const needle = { x: 0, y: 0 };
  // Pencil to the right: +1 is on the side of positive cross, (3, 4) with y down
  const one = compassHingeTurned(needle, { x: 6, y: 0 }, 5, 1);
  assert.ok(near(one.x, 3) && near(one.y, 4));
  // Turn the pencil half a turn: the same sign is now on the opposite side
  const turned = compassHingeTurned(needle, { x: -6, y: 0 }, 5, 1);
  assert.ok(near(turned.x, -3) && near(turned.y, -4));
  assert.equal(hingeTurn(needle, { x: 6, y: 0 }, 5, 'above'), -1);
});

test('nextSpot: the vertex, then the cut on each side, then nothing', () => {
  const first = autoArc(newCompass(vertex, 10, 0), vertex, sides);
  const atVertex = addArc(newCompass(vertex, 10, 0), first);
  assert.deepEqual(nextSpot([], vertex, sides), vertex);
  assert.deepEqual(nextSpot(atVertex.arcs, vertex, sides), { x: 10, y: 0 });
  const atA = addArc(
    { ...atVertex, needle: { x: 10, y: 0 } },
    autoArc({ ...atVertex, needle: { x: 10, y: 0 } }, vertex, sides),
  );
  const next = nextSpot(atA.arcs, vertex, sides);
  assert.ok(near(next.x, 0) && near(next.y, 10));
  const atB = addArc(
    { ...atA, needle: next },
    autoArc({ ...atA, needle: next }, vertex, sides),
  );
  assert.equal(nextSpot(atB.arcs, vertex, sides), null);
});

test('smallestCrossOpening: 3/4 of the distance between A and B', () => {
  const a = { x: 0, y: 0 };
  const b = { x: 60, y: 80 };

  assert.equal(smallestCrossOpening(a, b, 200), 75);
});

test('smallestCrossOpening: never more than the compass can open', () => {
  assert.equal(smallestCrossOpening({ x: 0, y: 0 }, { x: 100, y: 0 }, 70), 70);
});
