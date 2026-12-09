import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fillTemplate,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { isBringDown } from '../../public/progress/js/long-division.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-3.js';

const exercise = CLASSES[6].exercises.find(({ number }) => number === 8);
const [oneStep, bringDown, alone, point, decimals] = exercise.practiceTemplate;
// 17 ÷ 5 = 3, remainder 2
const fitsOnce = (caseIndex) =>
  fillTemplate(oneStep, { dividend: 17, divisor: 5 }, caseIndex);
// 75 ÷ 3 = 25
const fitsTwice = (caseIndex) =>
  fillTemplate(bringDown, { dividend: 75, divisor: 3 }, caseIndex);

test('long division practice: exercise 3.8 has a practice', () => {
  assert.ok(hasPractice(exercise));
});

test('long division practice: one step goes fits, multiply, subtract, check', () => {
  assert.deepEqual(
    oneStep.cases.map(({ step }) => step),
    ['fits', 'multiply', 'subtract', 'check'],
  );
  assert.deepEqual(fitsOnce(0).options.sort(), ['2', '3', '4']);
  assert.equal(fitsOnce(0).answer, '3');
  assert.equal(fitsOnce(1).answer, '15'); // 3 × 5
  assert.equal(fitsOnce(2).answer, '2'); // 17 − 15
  assert.equal(fitsOnce(3).answer, '17'); // 3 × 5 + 2
});

test('long division practice: the drawing grows with what the child found', () => {
  // Asked: the quotient digit. Nothing found yet; answered: it is there
  assert.equal(fitsOnce(0).illustration.pieces, 0);
  assert.equal(fitsOnce(0).answeredIllustration.pieces, 1);
  // Each question starts where the one before ended
  for (let i = 1; i < 3; i++) {
    assert.equal(
      fitsOnce(i).illustration.pieces,
      fitsOnce(i - 1).answeredIllustration.pieces,
    );
  }
  // Checking: the whole drawing is there
  assert.equal(fitsOnce(3).illustration.pieces, undefined);
});

test('long division practice: the multiplication has a slip in the table', () => {
  assert.deepEqual(fitsOnce(1).options.sort(), ['10', '15', '20']);
});

test('long division practice: two steps go on with the digit that comes down', () => {
  assert.deepEqual(
    bringDown.cases.map(({ step }) => step),
    [
      'fits',
      'multiply',
      'subtract',
      'bring-down',
      'next-fits',
      'next-multiply',
    ],
  );
  assert.equal(fitsTwice(0).answer, '2'); // 3 in 7
  assert.equal(fitsTwice(1).answer, '6'); // 2 × 3
  assert.equal(fitsTwice(2).answer, '1'); // 7 − 6
  assert.equal(fitsTwice(3).answer, '15'); // the 5 beside the 1
  assert.equal(fitsTwice(4).answer, '5'); // 3 in 15
  assert.equal(fitsTwice(5).answer, '15'); // 5 × 3
});

test('long division practice: bringing a digit down is not adding it', () => {
  // 1 and 5: the child could add them (6) or write only the 5
  assert.deepEqual(fitsTwice(3).options.sort(), ['15', '5', '6']);
});

test('long division practice: the drawing follows every question of two steps', () => {
  for (let i = 1; i < bringDown.cases.length; i++) {
    assert.equal(
      fitsTwice(i).illustration.pieces,
      fitsTwice(i - 1).answeredIllustration.pieces,
      `case ${i}`,
    );
  }
  // After the last question the whole division is drawn
  assert.equal(fitsTwice(5).answeredIllustration.pieces, undefined);
});

test('long division practice: the last one is alone, with the slip of forgetting a digit', () => {
  const question = fillTemplate(alone, { dividend: 75, divisor: 3 }, 0);
  assert.equal(question.answer, '25');
  assert.ok(question.options.includes('2'));
  assert.equal(question.illustration.pieces, 0);
});

test('long division practice: every question must be right but the last ones', () => {
  const mustBeRight = (template) =>
    template.cases.map(({ mustBeRight }) => Boolean(mustBeRight));
  assert.deepEqual(mustBeRight(oneStep), [true, true, true, false]);
  assert.ok(mustBeRight(bringDown).every(Boolean));
  assert.deepEqual(mustBeRight(alone), [false]);
});

/** Checks the options of every case of a template with some numbers. */
function checkOptions(template, numbers) {
  template.cases.forEach((_, i) => {
    const { options, answer } = fillTemplate(template, numbers, i);
    const label = `${numbers.dividend} ÷ ${numbers.divisor}, case ${i}`;
    assert.equal(new Set(options).size, 3, label);
    assert.ok(options.includes(answer), label);
  });
}

test('long division practice: the options differ and include the answer', () => {
  for (let divisor = 2; divisor <= 9; divisor++) {
    for (let digit = 2; digit <= 9; digit++) {
      for (let remainder = 1; remainder < divisor; remainder++) {
        const dividend = divisor * digit + remainder;
        if (dividend >= 10) checkOptions(oneStep, { dividend, divisor });
      }
    }
  }
});

test('long division practice: the options differ for every two-step division', () => {
  for (let divisor = 2; divisor <= 5; divisor++) {
    for (let dividend = 10; dividend <= 99; dividend++) {
      if (!isBringDown(dividend, divisor)) continue;
      checkOptions(bringDown, { dividend, divisor });
      checkOptions(alone, { dividend, divisor });
    }
  }
});

// 9 ÷ 2 = 4.5: the point appears and one decimal is found
const withPoint = (caseIndex) =>
  fillTemplate(point, { dividend: 9, divisor: 2 }, caseIndex);

test('long division practice: after the point, bring a 0 down, divide, multiply, check', () => {
  assert.deepEqual(
    point.cases.map(({ step }) => step),
    ['bring-down', 'next-fits', 'next-multiply', 'check'],
  );
  assert.equal(withPoint(0).answer, '10'); // the 0 beside the 1
  assert.equal(withPoint(1).answer, '5'); // 2 in 10
  assert.equal(withPoint(2).answer, '10'); // 5 × 2
  assert.equal(withPoint(3).answer, '9'); // 4.5 × 2
});

test('long division practice: the 0 is put beside the remainder, not forgotten', () => {
  // 1 and 0: the child could write only the 1, or put two zeros
  assert.deepEqual(withPoint(0).options.sort(), ['1', '10', '100']);
});

test('long division practice: checking forgets the point or the decimals', () => {
  // 45 × 2 and 4 × 2
  assert.deepEqual(withPoint(3).options.sort(), ['8', '9', '90']);
});

test('long division practice: the drawing has the point and goes on after it', () => {
  for (let i = 0; i < point.cases.length; i++) {
    assert.equal(withPoint(i).illustration.decimals, true);
  }
  // Each question starts where the one before ended; the first one, with the
  // first step already drawn
  assert.equal(withPoint(0).illustration.pieces, 3);
  for (let i = 1; i < 3; i++) {
    assert.equal(
      withPoint(i).illustration.pieces,
      withPoint(i - 1).answeredIllustration.pieces,
    );
  }
});

test('long division practice: the quotient of a division with a point is written with it', () => {
  assert.match(withPoint(2).ifRight, /4\.5/);
});

test('long division practice: 7 ÷ 4 asks the whole quotient, with two decimals', () => {
  const question = fillTemplate(decimals, { dividend: 7, divisor: 4 }, 0);
  assert.equal(question.answer, '1.75');
  // Forgetting the point, or stopping too soon
  assert.deepEqual(question.options.sort(), ['1.7', '1.75', '175']);
});

test('long division practice: the options differ for every division with decimals', () => {
  for (const dividend of [3, 5, 7, 9])
    checkOptions(point, { dividend, divisor: 2 });
  for (const dividend of [6, 7, 8, 9])
    checkOptions(point, { dividend, divisor: 5 });
  for (const dividend of [5, 7, 9])
    checkOptions(decimals, { dividend, divisor: 4 });
});

test('long division practice: the first three practices of 3.8, one idea each', () => {
  const questions = (part) =>
    startPractice([exercise], () => ({ dividend: 75, divisor: 3 }), part)
      .length;
  // one step · bring a digit down · after the point
  assert.deepEqual([1, 2, 3].map(questions), [4, 7, 5]);
});
