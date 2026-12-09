import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkMarks,
  checkNumber,
  demoPath,
  fitNotebook,
  isAligned,
  isLongEnough,
  markPlace,
  moveRuler,
  needsNotebook,
  numberAt,
  NUMBERS,
  placeOfNumber,
  RULER_START,
  rulerLine,
} from '../../public/progress/js/draw-line.js';
import { startPractice } from '../../public/progress/js/practice.js';
import { DRAW_NUMBER_LINE } from '../../public/js/lessons/warm-ups.js';

describe('moveRuler', () => {
  test('moves as much as the finger', () => {
    assert.equal(moveRuler(1, 0.25, 0.5), 3);
    assert.equal(moveRuler(3, 0.5, 0.25), 1);
  });

  test('stays on the paper', () => {
    assert.equal(moveRuler(1, 0.5, 0), 0);
    assert.equal(moveRuler(5, 0, 1), 6); // the ruler is 2 squares tall
  });
});

describe('isAligned', () => {
  test('up to half a square above or below the line', () => {
    assert.equal(isAligned(4), true);
    assert.equal(isAligned(3.5), true);
    assert.equal(isAligned(4.5), true);
    assert.equal(isAligned(3.4), false);
    assert.equal(isAligned(4.6), false);
  });

  test('the ruler does not start aligned', () => {
    assert.equal(isAligned(RULER_START), false);
  });
});

describe('rulerLine', () => {
  test('goes from where the finger started to where it is', () => {
    assert.deepEqual(rulerLine(0, 1), { from: 0, to: 16 });
  });

  test('snaps to the nearest square', () => {
    assert.deepEqual(rulerLine(0.07, 0.93), { from: 1, to: 15 });
  });

  test('stays on the paper', () => {
    assert.deepEqual(rulerLine(-0.2, 1.3), { from: 0, to: 16 });
  });
});

describe('isLongEnough', () => {
  test('12 squares are enough, 11 are not', () => {
    assert.equal(isLongEnough({ from: 2, to: 14 }), true);
    assert.equal(isLongEnough({ from: 2, to: 13 }), false);
  });

  test('can be drawn from right to left', () => {
    assert.equal(isLongEnough({ from: 14, to: 2 }), true);
  });

  test('a tap is not a line', () => {
    assert.equal(isLongEnough({ from: 8, to: 8 }), false);
  });
});

test('the drawing is asked before the written questions', () => {
  const written = {
    prompt: '',
    answer: 1,
    input: /** @type {const} */ ('number-line'),
  };
  const practice = startPractice(
    [{ warmUp: DRAW_NUMBER_LINE, practice: [written, written] }],
    () => 0,
  );
  assert.deepEqual(
    practice.map(({ question }) => question.input),
    [
      'place-ruler',
      'draw-line',
      'place-marks',
      'place-numbers',
      'number-line',
      'number-line',
    ],
  );
});

describe("the child's notebook", () => {
  const drawing = startPractice([{ warmUp: DRAW_NUMBER_LINE }], () => 0);
  const other = startPractice(
    [{ practice: [{ prompt: '', answer: 'a', options: ['a'] }] }],
    () => 0,
  );

  test('matters only if something is drawn', () => {
    assert.equal(needsNotebook([...other, ...drawing]), true);
    assert.equal(needsNotebook(other), false);
  });

  test('with squares, keeps the usual texts', () => {
    const [{ question }] = fitNotebook(drawing, true);
    assert.equal(question.hasSquares, true);
    assert.equal(question.ifRight, DRAW_NUMBER_LINE.practice[0].ifRight);
  });

  test('without squares, uses the texts for plain paper', () => {
    for (const { question } of fitNotebook(drawing, false)) {
      assert.equal(question.hasSquares, false);
      assert.doesNotMatch(question.prompt + question.ifRight, /cuadrícula/);
    }
  });

  test('does not change the other questions', () => {
    assert.deepEqual(fitNotebook(other, false), other);
  });
});

describe('markPlace', () => {
  test('snaps to the nearest square', () => {
    assert.equal(markPlace(0.51), 8);
  });

  test('stays between the first mark and the end of the line', () => {
    assert.equal(markPlace(0), 2);
    assert.equal(markPlace(1), 15);
  });
});

describe('checkMarks', () => {
  test('right: the seven marks, in any order', () => {
    assert.equal(checkMarks([2, 4, 6, 8, 10, 12, 14]), 'right');
    assert.equal(checkMarks([2, 14, 4, 12, 6, 10, 8]), 'right');
  });

  test('missing: evenly spaced, but not all yet', () => {
    assert.equal(checkMarks([2]), 'missing');
    assert.equal(checkMarks([2, 4, 6]), 'missing');
  });

  test('uneven: one too close, or one skipped', () => {
    assert.equal(checkMarks([2, 4, 5]), 'uneven');
    assert.equal(checkMarks([2, 4, 8]), 'uneven');
    assert.equal(checkMarks([2, 4, 6, 8, 10, 12, 14, 15]), 'uneven');
  });
});

describe('the numbers', () => {
  test('go on the marks, with the zero in the middle', () => {
    assert.equal(placeOfNumber(0), 8);
    assert.equal(checkMarks(NUMBERS.map(placeOfNumber)), 'right');
  });

  test('numberAt finds the nearest mark', () => {
    for (const number of NUMBERS) {
      assert.equal(numberAt(placeOfNumber(number) / 16), number);
    }
    assert.equal(numberAt(0.49), 0);
    assert.equal(numberAt(0), -3);
    assert.equal(numberAt(1), 3);
  });
});

describe('checkNumber', () => {
  test('right on its mark', () => {
    assert.equal(checkNumber(0, 0), 'right');
    assert.equal(checkNumber(-2, -2), 'right');
  });

  test('the zero out of the middle', () => {
    assert.equal(checkNumber(0, -3), 'zero');
  });

  test('on the wrong side, or on the zero', () => {
    assert.equal(checkNumber(2, -2), 'positive');
    assert.equal(checkNumber(-2, 2), 'negative');
    assert.equal(checkNumber(-2, 0), 'negative');
  });

  test('on the right side, but badly counted', () => {
    assert.equal(checkNumber(2, 3), 'count');
    assert.equal(checkNumber(-2, -1), 'count');
  });
});

describe('demoPath', () => {
  test('the ruler goes down to the line, from where it is', () => {
    assert.deepEqual(demoPath('place-ruler', 2, []), {
      from: [8, 3],
      to: [8, 5],
    });
  });

  test('the line goes from side to side', () => {
    assert.deepEqual(demoPath('draw-line', 4, []), {
      from: [2, 4],
      to: [14, 4],
    });
  });

  test('the next mark', () => {
    assert.deepEqual(demoPath('place-marks', 4, [2, 4]), {
      from: [4, 5],
      to: [6, 5],
    });
  });

  test('nothing to drag if the marks only need checking', () => {
    assert.equal(demoPath('place-marks', 4, [2, 4, 6, 8, 10, 12, 14]), null);
    assert.equal(demoPath('place-marks', 4, [2, 5]), null);
  });

  test('with the numbers, it does not stop on the answer', () => {
    const { from, to } = demoPath('place-numbers', 4, []);
    assert.deepEqual(
      [from, to],
      [
        [2, 4],
        [14, 4],
      ],
    );
  });
});
