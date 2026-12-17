import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  angleNumbers,
  checkAngleChoice,
  checkCrossingResult,
  crossingNumbers,
  checkPairReason,
  checkPairResult,
  checkPairTotal,
  measureOf,
  measureWords,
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
