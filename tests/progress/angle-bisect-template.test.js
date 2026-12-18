import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillAngleBisectTemplate } from '../../public/progress/js/practice.js';
import {
  bisectAngleNumbers,
  checkBisector,
  measureSides,
} from '../../public/progress/js/angle-practice.js';
import {
  bisectorApex,
  compassHinge,
  compassHingeSide,
  newCompass,
  pencilTip,
  placeNeedle,
} from '../../public/progress/js/compass.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-5-lesson-2.js';

const template = CLASSES[0].exercises[0].practiceTemplate;
const numbers = { degrees: 70, slant: 30 };

test('fillAngleBisectTemplate: one step that reads the board, with its line to write when it is right', () => {
  const question = fillAngleBisectTemplate(template, numbers, 0);
  const [step] = question.guidedSteps.steps;
  assert.equal(question.guidedSteps.steps.length, 1);
  assert.equal(step.input, 'bisect');
  assert.equal(step.isAnswer, true);
  assert.deepEqual(step.line.equation, ['Bisectriz del ∠PQR']);
});

test('fillAngleBisectTemplate: the board gets the angle, and no blank is left', () => {
  const question = fillAngleBisectTemplate(template, numbers, 0);
  assert.deepEqual(question.guidedSteps.bisect, {
    degrees: 70,
    slant: 30,
    letters: ['P', 'Q', 'R'],
  });
  assert.match(question.guidedSteps.steps[0].question, /∠PQR/);
  assert.doesNotMatch(JSON.stringify(question), /\{[a-z]+\}/);
});

test('the practice writes no angle: it comes from bisectAngleNumbers', () => {
  assert.doesNotMatch(JSON.stringify(template), /\d+°/);
  assert.equal(bisectAngleNumbers((from) => from).degrees, 40);
});

const vertex = { x: 150, y: 150 };

function drawn(degrees, slant, through) {
  const sides = measureSides(vertex, degrees, slant, 100, ['P', 'R']);
  return { vertex, sides, opening: 60, crossOpening: 60, through };
}

test('checkBisector: a ray through the crossing of the arcs is right', () => {
  const base = drawn(70, 30, vertex);
  const apex = bisectorApex(vertex, base.sides, 60, 60);
  assert.equal(checkBisector({ ...base, through: apex }), 'right');
});

test('checkBisector: a ray along a side, or no ray, is wrong', () => {
  const base = drawn(70, 30, vertex);
  assert.equal(checkBisector({ ...base, through: base.sides[0] }), 'wrong');
  assert.equal(checkBisector(undefined), 'wrong');
});

test('the compass at rest on the vertex never hides a side of the angle', () => {
  const gap = (one, other) => {
    const difference = Math.abs(one - other) % Math.PI;
    return Math.min(difference, Math.PI - difference);
  };
  const direction = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  for (const opening of [30, 60, 90, 130]) {
    for (let degrees = 40; degrees <= 160; degrees += 10) {
      for (let slant = 0; slant < 360; slant += 10) {
        const sides = measureSides(vertex, degrees, slant, 100, ['P', 'R']);
        const compass = placeNeedle(
          newCompass(vertex, opening, 0),
          vertex,
          vertex,
          sides,
        );
        const pencil = pencilTip(vertex, opening, compass.direction);
        const leg = Math.max(opening * 0.75, 75);
        const side = compassHingeSide(vertex, pencil, leg, vertex, sides);
        const hinge = compassHinge(vertex, pencil, leg, side);
        const closest = Math.min(
          ...sides.map((end) =>
            gap(direction(vertex, hinge), direction(vertex, end)),
          ),
        );
        // More than 10° away from both sides
        assert.ok(
          closest > (10 * Math.PI) / 180,
          `${opening} ${degrees} ${slant}`,
        );
      }
    }
  }
});
