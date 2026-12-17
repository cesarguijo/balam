import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angleFits } from '../../public/progress/js/angles.js';
import {
  angleNumbers,
  checkAngleChoice,
  checkAngleName,
  checkMeasure,
  measureNumbers,
  measureHelp,
  drawNumbers,
  bisectAngleNumbers,
  compassHelp,
  measureSides,
  nameChoices,
  checkCrossingResult,
  crossingNumbers,
  checkPairReason,
  checkPairResult,
  checkPairTotal,
  measureOf,
  measureWords,
  nameLetters,
  pairNumbers,
  reasonChoices,
} from '../../public/progress/js/angle-practice.js';

test('angleNumbers: acute from 5° to 85°, obtuse from 95° to 175°, in steps of 5', () => {
  const low = angleNumbers((from) => from);
  const high = angleNumbers((_from, to) => to);
  assert.deepEqual(low, { acute: 5, obtuse: 95 });
  assert.deepEqual(high, { acute: 85, obtuse: 175 });
});

test('measureOf: right is always 90° and straight always 180°', () => {
  const numbers = { acute: 35, obtuse: 125 };
  assert.equal(measureOf('right', numbers), 90);
  assert.equal(measureOf('straight', numbers), 180);
});

test('measureOf: acute and obtuse come from the generated numbers', () => {
  const numbers = { acute: 35, obtuse: 125 };
  assert.equal(measureOf('acute', numbers), 35);
  assert.equal(measureOf('obtuse', numbers), 125);
});

test('reasonChoices: the right kind and its two nearest, never more than three', () => {
  assert.deepEqual(reasonChoices('acute'), ['acute', 'right', 'obtuse']);
  assert.deepEqual(reasonChoices('right'), ['acute', 'right', 'obtuse']);
  assert.deepEqual(reasonChoices('obtuse'), ['right', 'obtuse', 'straight']);
  assert.deepEqual(reasonChoices('straight'), ['right', 'obtuse', 'straight']);
});

test('checkAngleChoice: the right kind is "right"; any other is the kind chosen', () => {
  assert.equal(checkAngleChoice('obtuse', 125), 'right');
  assert.equal(checkAngleChoice('acute', 125), 'acute');
  assert.equal(checkAngleChoice('right', 90), 'right');
  assert.equal(checkAngleChoice('obtuse', 90), 'obtuse');
});

test('measureWords: 90° and 180° are said as exact, the rest as a number', () => {
  assert.equal(measureWords(90), 'exactamente 90°');
  assert.equal(measureWords(180), 'exactamente 180°');
  assert.equal(measureWords(125), '125°');
});

test('pairNumbers: the complement is a multiple of 5 from 5° to 85°, never 25° or 50°', () => {
  const lowest = pairNumbers((from) => from);
  assert.equal(lowest.complement, 5);
  const highest = pairNumbers((_from, to) => to);
  assert.equal(highest.complement, 85);
  // Every draw the random number can give
  for (let draw = 1; draw <= 30; draw += 1) {
    const { complement, supplement } = pairNumbers((from, to) =>
      Math.min(from + draw - 1, to),
    );
    assert.ok(complement % 5 === 0 && complement >= 5 && complement <= 85);
    assert.ok(supplement % 5 === 0 && supplement >= 5 && supplement <= 175);
    assert.ok(![25, 50].includes(complement));
    assert.ok(![25, 50].includes(supplement));
  }
});

test('checkPairTotal: 90 is right for a complement, 180 for a supplement', () => {
  assert.equal(checkPairTotal(90, 'complement'), 'right');
  assert.equal(checkPairTotal(180, 'supplement'), 'right');
});

test('checkPairTotal: 180 in a complement is the used-180 mistake', () => {
  assert.equal(checkPairTotal(180, 'complement'), 'used-180');
});

test('checkPairTotal: any other number is wrong, also 90 in a supplement', () => {
  assert.equal(checkPairTotal(100, 'complement'), 'wrong');
  assert.equal(checkPairTotal(90, 'supplement'), 'wrong');
});

test('checkPairResult: the rest to 90 or 180, and 145 in a complement is used-180', () => {
  assert.equal(checkPairResult(55, 'complement', 35), 'right');
  assert.equal(checkPairResult(145, 'supplement', 35), 'right');
  assert.equal(checkPairResult(145, 'complement', 35), 'used-180');
  assert.equal(checkPairResult(125, 'supplement', 35), 'wrong');
});

test('checkPairReason: the right reason is right; a wrong one says which it is', () => {
  assert.equal(checkPairReason('complement', 'complement'), 'right');
  assert.equal(checkPairReason('supplement', 'complement'), 'supplement');
});

test('crossingNumbers: the given angle of one angle is from 40° to 140°, never 35°, 80° or 90°', () => {
  const low = crossingNumbers((from) => from);
  const high = crossingNumbers((_from, to) => to);
  assert.equal(low.opposite, 40);
  assert.equal(low.beside, 40);
  assert.equal(high.opposite, 140);
  assert.equal(high.beside, 140);
  for (let place = 1; place <= 19; place += 1) {
    const { opposite } = crossingNumbers((from, to) => Math.min(place, to));
    assert.ok(![35, 80, 90].includes(opposite), `place ${place}: ${opposite}`);
  }
});

test('crossingNumbers: three lines give two angles; the third is what is left and all three are from 40° to 100°, never 80°', () => {
  const low = crossingNumbers((from) => from).three;
  const high = crossingNumbers((_from, to) => to).three;
  assert.deepEqual(low, { first: 40, second: 40 });
  assert.deepEqual(high, { first: 100, second: 40 });
  for (let place = 1; place <= 40; place += 1) {
    const { first, second } = crossingNumbers((from, to) =>
      Math.min(place, to),
    ).three;
    const third = 180 - first - second;
    for (const angle of [first, second, third]) {
      assert.ok(
        angle >= 40 && angle <= 100 && angle !== 80,
        `place ${place}: ${first}, ${second}, ${third}`,
      );
    }
  }
});

test('checkCrossingResult: opposite is the same angle, and 180 minus it is the added-to-180 mistake', () => {
  assert.equal(checkCrossingResult(55, 'opposite', [55]), 'right');
  assert.equal(checkCrossingResult(125, 'opposite', [55]), 'added-to-180');
  assert.equal(checkCrossingResult(100, 'opposite', [55]), 'wrong');
});

test('checkCrossingResult: beside is what is left to 180°, and so is the third of three lines', () => {
  assert.equal(checkCrossingResult(125, 'beside', [55]), 'right');
  assert.equal(checkCrossingResult(55, 'beside', [55]), 'wrong');
  assert.equal(checkCrossingResult(65, 'three', [55, 60]), 'right');
  assert.equal(checkCrossingResult(125, 'three', [55, 60]), 'wrong');
});

test('nameChoices: the right name has the vertex in the middle; the other two put it at an end', () => {
  // Angle with vertex Q and sides P and R, as in the book
  assert.deepEqual(nameChoices('Q', ['P', 'R']), ['PQR', 'QPR', 'PRQ']);
});

test('checkAngleName: a name with the vertex in the middle is right, in either order', () => {
  assert.equal(checkAngleName('PQR', 'Q', ['P', 'R']), 'right');
  assert.equal(checkAngleName('RQP', 'Q', ['P', 'R']), 'right');
});

test('checkAngleName: the vertex first or last is named as the mistake', () => {
  assert.equal(checkAngleName('QPR', 'Q', ['P', 'R']), 'vertex-first');
  assert.equal(checkAngleName('PRQ', 'Q', ['P', 'R']), 'vertex-last');
});

test('nameLetters: three different letters, and the angle is a multiple of 10° from 40° to 140°', () => {
  const low = nameLetters((from) => from);
  const high = nameLetters((_from, to) => to);
  for (const one of [low, high]) {
    const letters = [one.vertex, ...one.sides];
    assert.equal(new Set(letters).size, 3);
    assert.equal(one.degrees % 10, 0);
  }
  assert.equal(low.degrees, 40);
  assert.equal(high.degrees, 140);
});

test("measureNumbers: a multiple of 5° from 20° to 170°, never one of the book's 30°, 90° or 135°, and a slant from 0° to 350°", () => {
  const low = measureNumbers((from) => from);
  const high = measureNumbers((_from, to) => to);
  assert.deepEqual(low, { degrees: 20, slant: 0 });
  assert.deepEqual(high, { degrees: 170, slant: 350 });
  // Every place of the list, with a slant of 0 (the second number asked)
  for (let place = 1; place <= 31; place += 1) {
    const { degrees } = measureNumbers((from, to) =>
      to === 35 ? 0 : Math.min(place, to),
    );
    assert.equal(degrees % 5, 0);
    assert.ok(degrees >= 20 && degrees <= 170);
    assert.ok(![30, 90, 135].includes(degrees));
  }
});

test('measureHelp: level 1 writes numbers only on the band to read; from level 2 on, both bands', () => {
  assert.equal(measureHelp(1), true);
  assert.equal(measureHelp(2), false);
  assert.equal(measureHelp(3), false);
});

test('measureSides: the end of each side, at its direction and distance from the vertex', () => {
  const vertex = { x: 100, y: 100 };
  const [first, second] = measureSides(vertex, 90, 0, 50, ['P', 'R']);
  assert.deepEqual(first, { name: 'P', x: 150, y: 100 });
  // Up on the screen is a smaller y
  assert.deepEqual(second, { name: 'R', x: 100, y: 50 });
});

test('checkMeasure: right, the other scale (180 minus the angle), or just wrong', () => {
  assert.equal(checkMeasure(40, 40), 'right');
  assert.equal(checkMeasure(140, 40), 'wrong-scale');
  assert.equal(checkMeasure(55, 40), 'wrong');
});

test("drawNumbers: a multiple of 5° from 20° to 170°, never one of the book's 45°, 140° or 160°", () => {
  const low = drawNumbers((from) => from);
  const high = drawNumbers((_from, to) => to);
  assert.equal(low.degrees, 20);
  assert.equal(high.degrees, 170);
  // Every number the generator can give
  for (let place = 1; place <= 147; place += 1) {
    const { degrees } = drawNumbers((from, to) => Math.min(place, to));
    assert.equal(degrees % 5, 0);
    assert.ok(degrees >= 20 && degrees <= 170, String(degrees));
    assert.ok(![45, 140, 160].includes(degrees), String(degrees));
  }
});

test('drawNumbers: the slant is a multiple of 10° from 0° to 350°', () => {
  assert.equal(drawNumbers((from) => from).slant, 0);
  assert.equal(drawNumbers((_from, to) => to).slant, 350);
});

test('drawNumbers: the second side starts away from the target and from the other scale', () => {
  for (let place = 1; place <= 147; place += 1) {
    const one = drawNumbers((from, to) => Math.min(place, to));
    assert.notEqual(one.start, one.degrees);
    assert.notEqual(one.start, 180 - one.degrees);
  }
});

test('drawNumbers: the protractor fits at the centre whatever the slant and the angle', () => {
  const size = { width: 272, height: 272 };
  const vertex = { x: 136, y: 136 };
  for (let slant = 0; slant < 360; slant += 10) {
    for (const degrees of [20, 85, 90, 175]) {
      const [first, second] = measureSides(vertex, degrees, slant, 100, [
        'P',
        'R',
      ]);
      assert.ok(
        angleFits(vertex, first, second, 128, 12, size),
        `${slant}, ${degrees}`,
      );
    }
  }
});

test('bisectAngleNumbers: the angle goes from 40° to 160° in steps of 10°', () => {
  assert.deepEqual(bisectAngleNumbers((from) => from), {
    degrees: 40,
    slant: 0,
  });
  assert.deepEqual(bisectAngleNumbers((_, to) => to), {
    degrees: 160,
    slant: 350,
  });
});

test('compassHelp: watch, then steps, then only the task', () => {
  assert.equal(compassHelp(1), 'watch');
  assert.equal(compassHelp(2), 'steps');
  assert.equal(compassHelp(3), 'task');
});
