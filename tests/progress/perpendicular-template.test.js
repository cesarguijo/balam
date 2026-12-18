import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillPerpendicularTemplate } from '../../public/progress/js/practice.js';
import {
  checkBisector,
  measureSides,
  perpendicularNumbers,
} from '../../public/progress/js/angle-practice.js';
import {
  addArc,
  autoArc,
  bisectorApex,
  cutsOfArcs,
  newCompass,
  placeNeedle,
} from '../../public/progress/js/compass.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-3.js';

const template = CLASSES[0].exercises[0].practiceTemplate;
const vertex = { x: 150, y: 200 };

/** The line as the board gets it: its left end first. */
const lineSides = (slant) =>
  measureSides(vertex, 180, slant + 180, 120, ['', '']);

test('perpendicularNumbers: the line leans a little and F moves along it', () => {
  assert.deepEqual(
    perpendicularNumbers((from) => from),
    {
      slant: -30,
      position: -2,
    },
  );
  assert.deepEqual(
    perpendicularNumbers((_, to) => to),
    {
      slant: 30,
      position: 2,
    },
  );
});

test('fillPerpendicularTemplate: a straight angle with vertex F, and no blank left', () => {
  const question = fillPerpendicularTemplate(
    template,
    { slant: 20, position: 1 },
    0,
  );
  assert.deepEqual(question.guidedSteps.bisect, {
    degrees: 180,
    slant: 20,
    position: 1,
    line: true,
    letters: ['', 'F', ''],
  });
  assert.equal(question.guidedSteps.steps[0].input, 'bisect');
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/);
});

test('on a straight line the arcs go up, cross above F and check right', () => {
  for (let slant = -30; slant <= 30; slant += 10) {
    const sides = lineSides(slant);
    let compass = newCompass(vertex, 50, 0);
    compass = placeNeedle(compass, vertex, vertex, sides);
    compass = addArc(compass, autoArc(compass, vertex, sides));
    const cuts = cutsOfArcs(compass.arcs, vertex, sides);
    assert.equal(cuts.length, 2, `${slant}`);
    assert.ok(cuts[0].x < cuts[1].x, 'A is on the left');

    const apex = bisectorApex(vertex, sides, 50, 75);
    assert.ok(apex.y < vertex.y, `${slant}: the crossing is above the line`);
    const drawn = {
      vertex,
      sides,
      opening: 50,
      crossOpening: 75,
      through: apex,
    };
    assert.equal(checkBisector(drawn), 'right');
    assert.equal(checkBisector({ ...drawn, through: sides[0] }), 'wrong');
  }
});
