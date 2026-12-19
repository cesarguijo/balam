/**
 * @file Practice screen (ADR 0054): short questions about one exercise,
 * before doing it in the notebook. A wrong answer shows the question solved
 * and comes back at the end (ADR 0022). At the end it opens the exercise.
 */

import {
  mediatrixNumbers,
  pointLineNumbers,
  distanceNumbers,
  threePointNumbers,
} from '../../../progress/js/mediatrix.js';
import { polynomialNumbers } from '../../../progress/js/polynomials.js';
import { polynomialSumNumbers } from '../../../progress/js/polynomial-sums.js';
import { polynomialProductNumbers } from '../../../progress/js/polynomial-products.js';
import { polynomialDivisionNumbers } from '../../../progress/js/polynomial-divisions.js';
import { polynomialCombinationNumbers } from '../../../progress/js/polynomial-combinations.js';
import { polynomialFractionNumbers } from '../../../progress/js/polynomial-fractions.js';
import { answerOption } from '../../../components/answer-option/answer-option.js';
import { lessonTop } from '../../../components/lesson-top/lesson-top.js';
import {
  illustration,
  showNextStep,
  goesInSteps,
  signsWithWords,
} from '../../../components/illustration/illustration.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { playSound } from '../../../js/sound.js';
import { canSpeak, speak, stopSpeaking } from '../../../js/speech.js';
import { keepTogether } from '../../../js/utils.js';
import {
  findChild,
  findClassWithoutExercises,
  buildTasks,
  findLearn,
  loadChildPath,
  markClassDone,
} from '../../js/child-task.js';
import { messageAt, momentOf } from '../../js/balam-messages.js';
import { exerciseId, nextPart, practiceId } from '../../js/learn.js';
import {
  getExamResults,
  getSteps,
  getTopicsToReview,
  saveExamResult,
  saveMistake,
  saveStep,
  saveTopicsToReview,
  getGuidedTries,
  saveGuidedTry,
} from '../../js/saved-steps.js';
import { currentLevel } from '../../../progress/js/guided-steps.js';
import {
  DECIMAL_FRACTIONS,
  answerPractice,
  tryAgain,
  anotherExample,
  firstRoundDone,
  hasPractice,
  practiceParts,
  startPractice,
  isRightAnswer,
  wrongChoice,
  isMissedByOne,
  figureHint,
  bisectorHint,
  collinearHint,
  rayHint,
} from '../../../progress/js/practice.js';
import { examNumbers, reviewScore } from '../../../progress/js/review-exam.js';
import { getSavedProgress } from '../../../js/progress.js';
import {
  lineNumbers,
  moveNumbers,
  segmentNumbers,
} from '../../../progress/js/geometry.js';
import { segmentStepsNumbers } from '../../../progress/js/segment-steps.js';
import { choiceNumbers } from '../../../progress/js/midpoint-choice.js';
import {
  angleNumbers,
  measureNumbers,
  bisectAngleNumbers,
  perpendicularNumbers,
  drawNumbers,
  nameLetters,
  crossingNumbers,
  pairNumbers,
} from '../../../progress/js/angle-practice.js';
import { bisectorNumbers } from '../../../progress/js/bisectors.js';
import { congruentNumbers } from '../../../progress/js/congruent-choice.js';
import { rayNumbers } from '../../../progress/js/rays.js';
import { collinearNumbers } from '../../../progress/js/collinear.js';
import {
  canMarkDone,
  countDoneClasses,
} from '../../../progress/js/task-state.js';
import {
  fitNotebook,
  isOnPaper,
  needsNotebook,
} from '../../../progress/js/draw-line.js';
import { drawBalance, listenBalance } from './balance-input.js';
import { drawBalancePlay, listenBalancePlay } from './balance-play.js';
import { drawPaper, listenPaper } from './draw-line-input.js';
import { drawNumberLine, listenNumberLine } from './number-line-input.js';
import { drawComplete, drawPracticeDone } from '../task/complete.js';
import { notebook } from '../../../components/notebook/notebook.js';
import { moneyBar } from '../../../components/money-bar/money-bar.js';
import {
  playSharing,
  sharingBar,
} from '../../../components/sharing-bar/sharing-bar.js';
import {
  chaseBar,
  playChase,
} from '../../../components/chase-bar/chase-bar.js';
import { compareBar } from '../../../components/compare-bar/compare-bar.js';
import { solutionOpen } from '../../../progress/js/guided-steps.js';
import { drawBoard, listenBoard, showBoardFigure } from './board-input.js';
import { drawSteps, listenSteps } from './steps-input.js';
import { drawBoxes, listenBoxes } from './boxes-input.js';
import { drawJumps, listenJumps } from './jumps-input.js';
import { drawMirror, listenMirror } from './mirror-input.js';
import { drawRepeat, listenRepeat } from './repeat-input.js';
import { drawMove, listenMove } from './move-input.js';
import { drawFlip, listenFlip } from './flip-input.js';
import { drawTranspose, listenTranspose } from './transpose-input.js';
import { drawInvert, listenInvert } from './invert-input.js';
import { invertMistake } from '../../../progress/js/invert.js';
import { flipMistake } from '../../../progress/js/flip.js';
import {
  bothParenthesesNumbers,
  decimalNumbers,
  hundredthNumbers,
  mixedDecimalNumbers,
  fullEquationNumbers,
  parenthesesNumbers,
  transposeMistake,
} from '../../../progress/js/transpose.js';
import { likeFractionNumbers } from '../../../progress/js/like-fractions.js';
import {
  multiplesNumbers,
  unlikeFractionNumbers,
} from '../../../progress/js/unlike-fractions.js';
import { twoTermNumbers } from '../../../progress/js/two-term-fractions.js';
import {
  fractionAndNumberNumbers,
  twoFractionsNumbers,
} from '../../../progress/js/several-fractions.js';
import { moneyNumbers } from '../../../progress/js/money.js';
import {
  sharingNumbers,
  smallSharingNumbers,
} from '../../../progress/js/sharing.js';
import {
  catchUpNumbers,
  smallCatchUpNumbers,
} from '../../../progress/js/catch-up.js';
import {
  comparisonNumbers,
  smallComparisonNumbers,
} from '../../../progress/js/comparison.js';
import { isBringDown } from '../../../progress/js/long-division.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 * @typedef {import('../../../js/lessons.js').Exercise} Exercise
 */

/**
 * Picks a random whole number.
 * @param {number} from - The smallest.
 * @param {number} to - The largest.
 * @returns {number}
 */
function randomBetween(from, to) {
  return from + Math.floor(Math.random() * (to - from + 1));
}

/** Fractions whose decimal has an exact end, e.g. 2/5 is 0.4. */
const FRACTIONS = [
  { top: 1, bottom: 2 },
  { top: 1, bottom: 4 },
  { top: 3, bottom: 4 },
  { top: 1, bottom: 5 },
  { top: 2, bottom: 5 },
  { top: 3, bottom: 5 },
];

/** Simple fractions, which can be multiplied by a number to be made bigger. */
const SIMPLE_FRACTIONS = [
  { top: 1, bottom: 2 },
  { top: 1, bottom: 3 },
  { top: 2, bottom: 3 },
  { top: 1, bottom: 4 },
  { top: 3, bottom: 4 },
  { top: 1, bottom: 5 },
  { top: 2, bottom: 5 },
  { top: 3, bottom: 5 },
];

/** Pairs from 2 to 9 with nothing to simplify, e.g. 3/8 (and not 6/8). */
const RECIPROCAL_PAIRS = [
  [2, 3],
  [2, 5],
  [2, 7],
  [2, 9],
  [3, 4],
  [3, 5],
  [3, 7],
  [3, 8],
  [4, 5],
  [4, 7],
  [5, 6],
  [5, 7],
  [5, 8],
  [7, 8],
  [7, 9],
  [8, 9],
];

/**
 * Numbers for a value that is negative with x and positive with −x (exercise
 * 1.18): base − factor × x, and a second expression for the last question.
 * Never 10 or 6, the ones of the task, nor 15, the one of the model.
 * @returns {{ base: number, factor: number, x: number, base2: number, factor2: number, x2: number }}
 * The numbers, with factor < base < factor × x.
 */
function negativeNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const bases = [5, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19];
  let base, factor, x;
  // The two mistakes offered must not be the same number
  do {
    base = pick(bases);
    factor = randomBetween(2, 7);
    x = pick([3, 4, 5, 7, 8, 9]);
  } while (
    base <= factor ||
    base >= factor * x ||
    (base - factor) * x === factor * x - base
  );
  return {
    base,
    factor,
    x,
    base2: pick(bases.filter((other) => other !== base)),
    factor2: randomBetween(3, 7),
    x2: pick([2, 3, 4, 5, 7]),
  };
}

/**
 * The numbers of −a − take (exercise 1.19), never the ones of the task (3, 3
 * and −4). The negative a is bigger than take, so the last result is positive.
 * @returns {{ pos: number, neg: number, take: number }} The numbers.
 */
function oppositeNumbers() {
  const take = [2, 4, 5][randomBetween(0, 2)];
  return {
    take,
    pos: [2, 5, 6, 7, 8][randomBetween(0, 4)],
    neg: randomBetween(take + 1, 9),
  };
}

/**
 * The numbers of exercise 1.20, with x = −n. Never x = −2, nor the numbers on
 * top in the task (12 and 14).
 * @returns {{ n: number, q1: number, q2: number }} What x hides and the two
 *   results, always different.
 */
function quotientNumbers() {
  const n = randomBetween(3, 5);
  const inTask = (quotient) => [12, 14].includes(n * quotient);
  let q1, q2;
  do {
    q1 = randomBetween(2, 6);
    q2 = randomBetween(2, 6);
  } while (q1 === q2 || inTask(q1) || inTask(q2));
  return { n, q1, q2 };
}

/**
 * The numbers of exercise 1.21: a = sp and then a = −sm. Never 2, so a² and
 * 2a differ, nor the numbers of the task (2 and −1) and of its example.
 * @returns {{ sp: number, sm: number }}
 */
function squareNumbers() {
  return {
    sp: [3, 6, 7, 8, 9][randomBetween(0, 4)],
    sm: [3, 5, 6, 7, 8, 9][randomBetween(0, 5)],
  };
}

/**
 * The numbers of exercise 1.22: x = xp, y = −ym; then x = −xr, y = ys; and
 * x = −2 × half for the fraction. 2x + y is never zero, and never x = −2,
 * y = 6, as in the task.
 * @returns {{ xp: number, ym: number, xr: number, ys: number, half: number }}
 */
function twoLetterNumbers() {
  const xp = randomBetween(2, 5);
  let ym;
  do {
    ym = randomBetween(3, 9);
  } while (ym === 2 * xp);
  return {
    xp,
    ym,
    xr: randomBetween(3, 6),
    ys: randomBetween(1, 2),
    half: randomBetween(2, 5),
  };
}

/**
 * The numbers of exercise 1.23: x = ux, y = −uy; and y = −2 × uh for the
 * fraction. Never 3 and −6, as in the task, and x − y is never zero.
 * @returns {{ ux: number, uy: number, uh: number }}
 */
function hiddenOneNumbers() {
  const ux = [2, 4, 5][randomBetween(0, 2)];
  let uy;
  do {
    uy = [3, 4, 5, 7, 8, 9][randomBetween(0, 5)];
  } while (uy === ux);
  return { ux, uy, uh: [2, 4, 5][randomBetween(0, 2)] };
}

/**
 * The numbers of exercise 2.1: ta·x − tb, x − tc·y + td and a/tn − b. Never
 * the ones of the task, and always bigger than 1, so a written 1 stands out.
 * @returns {{ ta: number, tb: number, tc: number, td: number, tn: number }}
 */
function termNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const ta = pick([5, 7, 8, 9]);
  return {
    ta,
    // Two equal numbers on one screen would be confusing
    tb: pick([4, 6, 7, 9].filter((number) => number !== ta)),
    tc: pick([4, 5, 6, 7]),
    td: pick([3, 5, 7, 9]),
    tn: pick([2, 3, 5, 6]),
  };
}

/**
 * The numbers of exercise 2.2: like terms drawn as piles and holes (ADR
 * 0116). Small, so the drawing fits 320 px (9 columns at most), and never one
 * of the items of the task.
 * @returns {{ lj: number, lk: number, la: number, lb: number, lc: number, ld: number, le: number, lf: number, lg: number, lh: number, li: number }}
 */
function likeTermNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const la = pick([3, 5]);
  const lc = pick([2, 3, 5]);
  return {
    // lj·x piles and lk·x holes, to meet the blocks
    lj: pick([3, 4, 5]),
    lk: pick([2, 3]),
    // la·x + lb·x
    la,
    lb: pick([2, 4].filter((number) => number !== la)),
    // lc·x + ld·y: two equal numbers would hide that the letters differ
    lc,
    ld: pick([2, 3, 4].filter((number) => number !== lc)),
    // x − le·x
    le: pick([5, 8]),
    // −lf·a − lg·a
    lf: pick([2, 3]),
    lg: pick([5, 6]),
    // −lh·y + li·y, without a drawing
    lh: pick([3, 5]),
    li: pick([7, 8]),
  };
}

/**
 * The numbers of exercise 2.4: a parenthesis with + in front. At most 3 blocks
 * of one height in the tray, so the drawing fits 320 px, and never one of the
 * items of the task.
 * @returns {Record<string, number>}
 */
function plusParenthesisNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const qa = pick([3, 4, 5]);
  return {
    // pa·x + (pb − x)
    pa: pick([3, 4]),
    pb: pick([2, 3]),
    // ya·y − yb + (−yc·y − yd)
    ya: pick([4, 5]),
    yb: 1,
    yc: 2,
    yd: pick([2, 3]),
    // qa·a + (qb − qc·a): one a is left
    qa,
    qb: pick([1, 2]),
    qc: qa - 1,
    // ra·y − rb + (−rc·y − 1)
    ra: 5,
    rb: pick([2, 3]),
    rc: pick([2, 3]),
  };
}

/**
 * The numbers of exercise 2.5: a parenthesis with − in front. At most 3 blocks
 * of one height in the tray and 6 in the drawing, so it fits 320 px, and never
 * one of the items of the task.
 * @returns {Record<string, number>}
 */
function minusParenthesisNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // −(refA·x − refK)
    refA: pick([1, 2]),
    refK: pick([1, 2, 3]),
    // takeA·x − (x − takeK)
    takeA: pick([3, 4, 5]),
    takeK: pick([2, 3]),
    // joinB·y − (−joinC·y + joinK)
    joinB: pick([3, 4]),
    joinC: 2,
    joinK: pick([1, 2]),
    // openD·a − (openE·a − openF)
    openD: pick([3, 4]),
    openE: 2,
    openF: pick([2, 3]),
    // loseG·x − (x + loseH)
    loseG: pick([2, 3]),
    loseH: pick([2, 3]),
    // plusI·a + (a − plusK)
    plusI: pick([3, 4]),
    plusK: pick([2, 3]),
    // zeroM·y − (zeroM·y − zeroK)
    zeroM: pick([2, 3]),
    zeroK: pick([2, 3]),
  };
}

/**
 * The numbers of exercise 2.6: adding in vertical form. Never one of the items
 * of the task.
 * @returns {Record<string, number>}
 */
function columnNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // (colA·x + colB) + (colC·x − colD)
    colA: pick([4, 5]),
    colB: pick([5, 6]),
    colC: pick([6, 7]),
    colD: pick([2, 3]),
    // (colE·x + colF) + (−colG + colH·x)
    colE: pick([3, 4]),
    colF: pick([5, 6]),
    colG: pick([2, 3]),
    colH: pick([7, 8]),
    // (colI·x + colK) + (x − colK)
    colI: pick([3, 5]),
    colK: pick([2, 3]),
    // (colL·x − colM) + (−colL·x − colN)
    colL: pick([4, 5]),
    colM: pick([4, 6]),
    colN: pick([2, 3]),
  };
}

/**
 * The numbers of exercise 2.7: subtracting two parentheses. Small, so the
 * blocks fit 320 px, and never one of the items of the task.
 * @returns {Record<string, number>}
 */
function differenceNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // (difA·x + difB) − (2x − (difB + 1))
    difA: pick([3, 4]),
    difB: pick([1, 2]),
    // (difE·x + difF) − (x − 2), and the same added
    difE: pick([4, 5]),
    difF: pick([3, 4]),
    // (difH·x − difI) − (−3x − 1)
    difH: pick([1, 2]),
    difI: pick([4, 5]),
  };
}

/**
 * The numbers of exercise 2.8: an expression times a number. The drawings stay
 * small to fit 320 px, and never one of the items of the task.
 * @returns {Record<string, number>}
 */
function timesNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // Three copies of mulA·a
    mulA: pick([2, 4]),
    // mulB·x × mulK, with no drawing
    mulB: pick([6, 7, 8]),
    mulK: pick([4, 5]),
    // mulC·a × (−2) and −mulD·x × (−2), with the mirror
    mulC: pick([3, 4]),
    mulD: pick([3, 4]),
    // −a × (−mulE)
    mulE: pick([4, 6, 8]),
    // Review: mulF·a + mulG·a
    mulF: pick([5, 6]),
    mulG: pick([2, 3]),
  };
}

/**
 * The numbers of exercise 2.9: an expression divided by a number. The result
 * and the divisor are drawn first, so the division is always exact.
 * @returns {Record<string, number>}
 */
function divisionNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // 3·divA x ÷ 3, drawn as three layers of divA
    divA: pick([2, 3, 4]),
    // divB·divK a ÷ divK, with no drawing
    divB: pick([3, 4, 6]),
    divK: pick([4, 5]),
    // 3·divC x ÷ (−3), with the mirror
    divC: pick([2, 3, 4]),
    // −divD·divJ a ÷ (−divJ)
    divD: pick([3, 5]),
    divJ: pick([4, 6]),
    // −divE t ÷ divE = −t
    divE: pick([3, 4, 7]),
    // Review: −divF x × divG
    divF: pick([2, 3]),
    divG: pick([4, 5, 6]),
  };
}

/**
 * The numbers of exercise 2.12: a negative number times two terms. None is a
 * case of the task.
 * @returns {Record<string, number | number[]>}
 */
function mirroredNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  // [letter coefficient, number, factor]
  const three = (factors) => [
    pick([3, 4, 5]),
    pick([2, 3, 5, 6]),
    pick(factors),
  ];
  return {
    // −2 × (oppA·x + oppB) and −2 × (oppC·x − oppD), drawn: few blocks
    oppA: pick([2, 3]),
    oppB: pick([3, 5]),
    oppC: pick([2, 3]),
    oppD: pick([3, 5]),
    oppE: three([3, 4, 5]),
    oppF: three([3, 4, 6]),
    // Times −1: [letter coefficient, number]
    oppG: [pick([3, 4, 5]), pick([2, 3, 4, 6])],
    oppH: three([4, 6, 9]),
    // Review: a positive factor
    oppReview: three([3, 4, 6]),
  };
}

/**
 * The numbers of exercise 2.13: a fraction times two terms. Each term divides
 * exactly, and no fraction is one of the task (2/3 is only drawn).
 * @returns {Record<string, number[]>}
 */
function portionNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  // The blocks of one layer: [x blocks, ones]. Few, so they fit when drawn
  const layer = () => [pick([2, 3]), pick([2, 3])];
  // [top, bottom, letter part, number part], the last two before multiplying
  const ruled = () => [
    ...pick([
      [3, 4],
      [2, 5],
      [3, 5],
    ]),
    pick([2, 3, 4]),
    pick([1, 2, 3]),
  ];
  return {
    parA: layer(),
    parC: layer(),
    parE: layer(),
    parG: ruled(),
    parH: ruled(),
    parI: ruled(),
    // Review of 2.12: [number, letter coefficient, number]
    parReview: [pick([2, 3, 4]), pick([2, 3]), pick([4, 5])],
  };
}

/**
 * The numbers of exercise 2.14: two terms divided by a number or a fraction.
 * Each term divides exactly, and no divisor is 3/2 or 2/5, which are in the
 * task.
 * @returns {Record<string, number[]>}
 */
function splitNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  // The blocks of one layer: [x blocks, ones]. Few, so they fit when drawn
  const layer = () => [pick([2, 3]), pick([2, 3])];
  // [top, bottom, letter part, number part] of a division by top/bottom
  const turned = () => [
    ...pick([
      [2, 3],
      [3, 4],
      [3, 5],
    ]),
    pick([2, 3, 4]),
    pick([1, 3]),
  ];
  return {
    quoA: layer(),
    quoC: layer(),
    // [letter part, number part, divisor], with no drawing
    quoE: [pick([2, 3, 4]), pick([2, 3]), pick([4, 5])],
    quoG: turned(),
    quoH: turned(),
    quoI: turned(),
    // Review of 2.13: [top, bottom, letter part, number part]
    quoReview: [
      ...pick([
        [2, 3],
        [3, 4],
      ]),
      pick([2, 4]),
      pick([1, 3]),
    ],
  };
}

/**
 * The numbers of exercise 2.15: a number times two terms over a number. The
 * pairs of the task (9 over 3, 15 over 5, 3 over 6) are never used.
 * @returns {Record<string, number[]>}
 */
function overNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  return {
    // The blocks of one layer: [x blocks, ones]
    ovrA: [pick([2, 3]), pick([2, 3])],
    // [letter part, number part, how many piles]; the pile has 3 layers
    ovrB: [pick([4, 5, 7]), pick([1, 2]), 2],
    // [bottom, quotient, letter part, number part]
    ovrC: [4, pick([3, 5]), pick([3, 5]), 1],
    ovrD: [pick([4, 7]), pick([2, 3]), pick([2, 3]), 5],
    ovrE: [pick([4, 7]), pick([2, 3]), pick([2, 5]), pick([1, 3])],
    // [number outside, letter part, number part]; the bottom is twice it
    ovrF: [pick([2, 4, 5]), pick([3, 5]), pick([1, 3])],
    // Review of 2.14: [letter part, number part, divisor]
    ovrReview: [pick([2, 3, 4]), pick([5, 7]), pick([4, 5])],
  };
}

/**
 * The numbers of exercise 2.16: two parentheses in a row. The first numbers are
 * the ones outside; none of the sets is an item of the task.
 * @returns {Record<string, number[]>}
 */
function twoGroupNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const first = pick([3, 4, 5, 6]);
  return {
    // k(x − m) + n(px + q), opened already: [k, m, n, p, q]
    twoA: [3, pick([2, 3]), 4, 2, pick([4, 5])],
    // Only open both: k(x + m) + n(px + q)
    twoB: [3, pick([2, 4]), pick([4, 5]), pick([3, 5]), pick([3, 7])],
    // Both steps, all plus
    twoC: [pick([4, 5]), pick([2, 3]), pick([2, 3]), pick([3, 5]), 2],
    // k(x − m) − n(x − q): [k, m, n, q]
    twoD: [first, pick([1, 2]), first + pick([2, 3]), pick([3, 4])],
    // k(x − m) − (x + q): [k, m, q]
    twoE: [pick([3, 4, 6]), pick([2, 3]), pick([2, 5])],
    // k(a + m) + n(a − q), where the numbers cancel: [k, m, n, q]
    twoF: pick([
      [4, 3, 2, 6],
      [5, 2, 2, 5],
      [2, 6, 3, 4],
      [4, 2, 2, 4],
    ]),
    // Review of 2.15: [bottom, quotient, letter part, number part]
    twoReview: [pick([4, 5]), pick([2, 3]), pick([2, 4]), pick([1, 3])],
  };
}

/**
 * The numbers of exercise 2.11: a number times two terms. None uses the ×10 or
 * ×7 of the task.
 * @returns {Record<string, number | number[]>}
 */
function binomialNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  // [letter coefficient, number, factor]
  const three = (factors) => [
    pick([3, 4, 5]),
    pick([2, 3, 5, 6]),
    pick(factors),
  ];
  return {
    // 2 × (binA·x + binB) and 2 × (binC·x − binD), drawn: few blocks
    binA: pick([2, 3]),
    binB: pick([3, 4]),
    binC: pick([2, 3]),
    binD: pick([3, 5]),
    binE: three([3, 4, 6]),
    binF: three([4, 6, 8]),
    binG: three([3, 4, 6]),
    binH: three([4, 8, 9]),
    // Review: (2·j)x ÷ 2/3
    binReview: pick([2, 4, 5]),
  };
}

/**
 * The numbers of exercise 2.10: an expression divided by a fraction. None is
 * 3/2 or 3/4, which are in the task.
 * @returns {object}
 */
function divideFractionNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const divisor = (fractions, times) => {
    const [top, bottom] = pick(fractions);
    return { top, bottom, j: pick(times) };
  };
  return {
    one: { k: pick([4, 5]), a: pick([2, 3]) },
    breads: pick([3, 4, 5]),
    turn: divisor(
      [
        [2, 3],
        [2, 5],
        [3, 5],
      ],
      [4, 5],
    ),
    turnNegative: divisor(
      [
        [2, 5],
        [4, 5],
        [5, 3],
      ],
      [2, 4],
    ),
    negative: divisor(
      [
        [3, 5],
        [5, 4],
        [4, 3],
      ],
      [2, 4],
    ),
    review: { d: pick([3, 4]), r: pick([3, 5]) },
  };
}

/**
 * The numbers of exercise 2.3: letter terms and numbers. At most 9 columns in
 * a drawing, so it fits 320 px, and never one of the items of the task.
 * @returns {Record<string, number>}
 */
function simplifyNumbers() {
  const pick = (list) => list[randomBetween(0, list.length - 1)];
  const sa = pick([2, 3]);
  return {
    // sn blocks of height 1
    sn: pick([3, 4, 5]),
    // sa·x + sb
    sa,
    sb: pick([3, 4].filter((number) => number !== sa)),
    // ma·x + mb + mc·x + md
    ma: pick([3, 4]),
    mb: pick([1, 2]),
    mc: pick([1, 2]),
    md: 1,
    // −oa·x + ob + oc·x − od
    oa: 5,
    ob: pick([3, 4]),
    oc: pick([2, 3]),
    od: pick([1, 2]),
    // −za·x − zb + za·x − zc
    za: pick([3, 4]),
    zb: pick([2, 3]),
    zc: pick([1, 2]),
    // ga·y − gb + gc·y + gd: small, the feedback draws them (9 columns)
    ga: pick([3, 4]),
    gb: 3,
    gc: 2,
    gd: pick([1, 2]),
    // −ha − a + hb + hc·a, also drawn in the feedback
    ha: pick([4, 5]),
    hb: pick([2, 3]),
    hc: pick([3, 4]),
  };
}

/** The numbers of the last guided-steps problem, so the next one differs. */
let lastSegmentSteps;

/** The numbers of the last midpoint-choice question, to change sides. */
let lastChoice;

/**
 * Picks the numbers of a question. Random, so a retry does not repeat them.
 * - segment-steps: FH from 5 to 15, GH smaller, never the last problem's.
 * - division: from the times tables, e.g. 3 and 4 for 12 ÷ 3.
 * - compare: two different sizes, e.g. 5 and 15 for -5 ___ +15, and whether to
 *   swap the sides: +5 ___ -15.
 * - fraction: a simple fraction with an exact decimal, e.g. 2/5.
 * - simplify: a simple fraction and the number that makes it bigger, e.g. 2/5 and 3.
 * - rational: a fraction that may or may not be an integer, e.g. 8/4.
 * - reciprocal: a fraction with nothing to simplify, from 2 to 9, in either
 *   order, e.g. 3/8 or 8/3. A case can use only its top or its bottom.
 * - group: a repeated number and two others, all different, e.g. 3, 5 and 2.
 * - reference: three different sizes from 2 to 6, e.g. 2, 3 and 4.
 * - expression: four different prices (multiples of 5, 15 to 150) and four
 *   different letters, none of them "x" or a Spanish word (a, e, o, u, y).
 * - total: the same as expression (two items use two of the prices and letters).
 * - share: the same as expression (only its letters).
 * - age: the same as expression (letters, and a price in the mixed cases).
 * - variable: the same as expression (only the letters are used).
 * - product, fraction-form, division-form, mixed-form and perimeter: the same
 *   as variable.
 * - two-parts: two different amounts (2 to 5) and prices (2 to 9), four
 *   letters, a ribbon (50 to 90 cm, 3 to 5 pieces), two different digits and
 *   the prices of an adult and a child ticket.
 * - substitute: a bonus (not the task's 150), two daily pays and what is
 *   spent; and, for a negative x, a number to subtract from, one to multiply
 *   by and the value of x, twice (never 10, 2 or 6, the ones of the task); and
 *   the ones of −a − take (see `oppositeNumbers`).
 * - volume: letters, a length of 10, 20, 30 or 40 and a height from 2 to 5.
 * - seats: two different numbers of tables, from 4 to 9, e.g. 4 and 7.
 * - order: five sizes from 2 to 6.
 * - divide-chain: a number from 2 to 6, a multiplier from 1 to 3 and a fraction such as 2/5.
 * - signed-power: a size (3, 4, 6 or 7) and whether the negative base has parentheses.
 * - power: a base from 4 to 9 and 2 or 3 factors, e.g. 4 and 3 for 4 × 4 × 4.
 * - jumps and undo: two sizes that add up to 6 at most, so the arrows fit on the line.
 * - add and subtract: two different sizes from 2 to 9, e.g. 6 and 2 for (+6) + (+2).
 * - flip: three different sizes from 2 to 9.
 * - inverse and quotient: two different sizes from 2 to 9, e.g. 3 and 4 for (-3) × (+4).
 * - chain: three different sizes from 2 to 6, for a product of up to 120.
 * - boxes: four sizes from 1 to 9, for a sum of up to four numbers.
 * - convert: four different sizes from 2 to 9.
 * - unparen: three different sizes from 2 to 9.
 * - repeat: only the order of the options, 0 to 2.
 * - arrow: places from zero on the number line, 1 to 5.
 * - point: halves from zero on the number line, 1 to 6, e.g. 3 for 1.5.
 * - the rest: 5, 10, 15… up to 55, like minutes on a clock.
 * @param {import('../../../progress/js/practice.js').Template['type']} type
 * @returns {import('../../../progress/js/practice.js').Numbers}
 */
function randomNumbers(type) {
  if (type === 'segment-steps') {
    // Never the same numbers twice in a row (ADR 0151)
    lastSegmentSteps = segmentStepsNumbers(randomBetween, lastSegmentSteps);
    return lastSegmentSteps;
  }
  if (type === 'midpoint-choice') {
    // The part with no number changes side on each try (ADR 0154)
    lastChoice = choiceNumbers(randomBetween, lastChoice);
    return lastChoice;
  }
  // Exercise 3 of class 76 (ADR 0166): the two angles that change; 90° and 180° are fixed
  if (type === 'angle-kind') return angleNumbers(randomBetween);
  // Class 75: the letters of the angle to name
  if (type === 'angle-name') return nameLetters(randomBetween);
  // Class 75, exercise 1.1: the angle to measure and where it points
  if (type === 'angle-measure') return measureNumbers(randomBetween);
  // Class 76, exercise 1.2: the angle to draw, in steps of 5°
  if (type === 'angle-draw') return drawNumbers(randomBetween);
  // Class 77, exercise 1: the angle to bisect, in steps of 10°
  if (type === 'angle-bisect') return bisectAngleNumbers(randomBetween);
  // Class 78, exercise 1: the line and the point F
  if (type === 'perpendicular') return perpendicularNumbers(randomBetween);
  if (type === 'mediatrix') return mediatrixNumbers(randomBetween);
  if (type === 'circumcentre') return threePointNumbers(randomBetween);
  // Class 79, exercise 3.2 (ADR 0169): the point P and the line m
  if (type === 'perpendicular-point') return pointLineNumbers(randomBetween);
  // Class 80, exercise 5: the same figure, with P above or below m
  if (type === 'point-distance') return distanceNumbers(randomBetween);
  // Exercise 4 of class 76: the given angle of a complement and of a supplement
  if (type === 'angle-pair') return pairNumbers(randomBetween);
  // Exercise 5 of class 76: the given angle of each kind of screen
  if (type === 'angle-crossing') return crossingNumbers(randomBetween);
  if (type === 'exam') return examNumbers(randomBetween);
  if (type === 'midpoint') return moveNumbers(randomBetween);
  if (type === 'bisectors') return bisectorNumbers(randomBetween);
  if (type === 'congruent') return congruentNumbers(randomBetween);
  if (type === 'collinear') return collinearNumbers(randomBetween);
  if (type === 'lines') return lineNumbers(randomBetween);
  if (type === 'segment-length') {
    // The ruler, and the rays and distance of the same class (ADR 0158)
    return { ...segmentNumbers(randomBetween), ...rayNumbers(randomBetween) };
  }
  if (type === 'division') {
    return { divisor: randomBetween(2, 6), quotient: randomBetween(3, 9) };
  }
  if (type === 'compare') {
    const first = 5 * randomBetween(1, 11);
    let second = first;
    while (second === first) second = 5 * randomBetween(1, 11);
    return { first, second, swap: randomBetween(0, 1) === 1 };
  }
  if (type === 'add' || type === 'subtract') {
    const first = randomBetween(2, 9);
    let second = first;
    while (second === first) second = randomBetween(2, 9);
    return { first, second };
  }
  if (type === 'flip' || type === 'convert' || type === 'unparen') {
    // Different sizes from 2 to 9
    const count = type === 'convert' ? 4 : 3;
    const sizes = new Set();
    while (sizes.size < count) sizes.add(randomBetween(2, 9));
    return { sizes: [...sizes] };
  }
  if (type === 'divide-fraction') return divideFractionNumbers();
  if (type === 'inverse' || type === 'quotient') {
    const first = randomBetween(2, 9);
    let second = first;
    while (second === first) second = randomBetween(2, 9);
    return { sizes: [first, second] };
  }
  if (type === 'reciprocal') {
    const [small, big] =
      RECIPROCAL_PAIRS[randomBetween(0, RECIPROCAL_PAIRS.length - 1)];
    return randomBetween(0, 1) === 0
      ? { top: small, bottom: big }
      : { top: big, bottom: small };
  }
  if (type === 'two-parts') {
    // Both of each pair differ, so swapping them is a real mistake
    const pair = (min, max) => {
      const first = randomBetween(min, max);
      let second = first;
      while (second === first) second = randomBetween(min, max);
      return [first, second];
    };
    const letters = new Set();
    while (letters.size < 4) letters.add('bcmnpt'[randomBetween(0, 5)]);
    return {
      counts: pair(2, 5),
      prices: pair(2, 9),
      letters: [...letters],
      length: 10 * randomBetween(5, 9),
      pieces: randomBetween(3, 5),
      digits: pair(2, 9),
      tickets: [10 * randomBetween(10, 15), 10 * randomBetween(5, 8)],
    };
  }
  if (type === 'substitute') {
    // Never the numbers of the task: bonus 150, pays 200 and 300
    return {
      bonus: [100, 120, 130, 140, 160, 180][randomBetween(0, 5)],
      pays: [10 * randomBetween(21, 29), 10 * randomBetween(31, 39)],
      expense: 10 * randomBetween(5, 9),
      ...negativeNumbers(),
      ...oppositeNumbers(),
      ...quotientNumbers(),
      letters: twoLetterNumbers(),
      hidden: hiddenOneNumbers(),
      squares: squareNumbers(),
      terms: termNumbers(),
      like: likeTermNumbers(),
      simplify: simplifyNumbers(),
      parens: plusParenthesisNumbers(),
      minusParens: minusParenthesisNumbers(),
      column: columnNumbers(),
      difference: differenceNumbers(),
      times: timesNumbers(),
      division: divisionNumbers(),
      binomial: binomialNumbers(),
      mirrored: mirroredNumbers(),
      portion: portionNumbers(),
      split: splitNumbers(),
      over: overNumbers(),
      twoGroups: twoGroupNumbers(),
      polynomials: polynomialNumbers(randomBetween),
      polynomialSums: polynomialSumNumbers(randomBetween),
      polynomialProducts: polynomialProductNumbers(randomBetween),
      polynomialDivisions: polynomialDivisionNumbers(randomBetween),
      polynomialCombinations: polynomialCombinationNumbers(randomBetween),
      polynomialFractions: polynomialFractionNumbers(randomBetween),
    };
  }
  if (type === 'group') {
    // c from 2 to 3 and b bigger, with b + c at most 8 so the dots fit;
    // the repeated number is different from both
    const c = randomBetween(2, 3);
    const b = randomBetween(c + 1, 8 - c);
    let a = randomBetween(2, 6);
    while (a === b || a === c) a = randomBetween(2, 6);
    return { a, b, c };
  }
  if (
    type === 'expression' ||
    type === 'total' ||
    type === 'age' ||
    type === 'variable' ||
    type === 'product' ||
    type === 'fraction-form' ||
    type === 'division-form' ||
    type === 'share' ||
    type === 'mixed-form' ||
    type === 'perimeter' ||
    type === 'volume'
  ) {
    // Four different prices and four different letters
    const prices = new Set();
    while (prices.size < 4) prices.add(5 * randomBetween(3, 30));
    const letters = new Set();
    // A box measured in cm and m does not use "c" or "m" as letters
    const pool = type === 'volume' ? 'bnpt' : 'bcmnpt';
    while (letters.size < 4) {
      letters.add(pool[randomBetween(0, pool.length - 1)]);
    }
    const picked = { prices: [...prices], letters: [...letters] };
    if (type !== 'volume') return picked;
    // The box and the pile also change their numbers on each try
    return {
      ...picked,
      length: 10 * randomBetween(1, 4),
      height: randomBetween(2, 5),
    };
  }
  if (type === 'seats') {
    // Two different numbers of tables, from 4 to 9
    const first = randomBetween(4, 9);
    let second = first;
    while (second === first) second = randomBetween(4, 9);
    return { sizes: [first, second] };
  }
  if (type === 'reference') {
    const sizes = new Set();
    while (sizes.size < 3) sizes.add(randomBetween(2, 6));
    const [a, b, c] = sizes;
    return { a, b, c };
  }
  if (type === 'order') {
    // Small, so the divisions made from them stay easy
    return { sizes: Array.from({ length: 5 }, () => randomBetween(2, 6)) };
  }
  if (type === 'divide-chain') {
    // The fraction top/bottom: the last number is a multiple of its top
    const fractions = [
      [2, 3],
      [2, 5],
      [2, 7],
      [3, 5],
      [3, 7],
    ];
    const [top, bottom] = fractions[randomBetween(0, fractions.length - 1)];
    return { x: randomBetween(2, 6), k: randomBetween(1, 3), top, bottom };
  }
  if (type === 'signed-power') {
    // Not 2 (2 × 2 = 2²) and not 5 or 8 (the numbers of the task)
    const sizes = [3, 4, 6, 7];
    return {
      size: sizes[randomBetween(0, sizes.length - 1)],
      parens: randomBetween(0, 1) === 0,
    };
  }
  if (type === 'power') {
    return { base: randomBetween(4, 9), factors: randomBetween(2, 3) };
  }
  if (type === 'long-division') {
    // One step: a quotient of one digit and a remainder, e.g. 17 ÷ 5
    const divisor = randomBetween(2, 9);
    let dividend = 0;
    while (dividend < 10) {
      dividend = divisor * randomBetween(2, 9) + randomBetween(1, divisor - 1);
    }
    return { dividend, divisor };
  }
  if (type === 'fraction-decimal') {
    // One fraction of each kind; each case takes the one it needs
    const pick = (list) => list[randomBetween(0, list.length - 1)];
    return {
      exact: pick(DECIMAL_FRACTIONS.exact),
      repeating: pick(DECIMAL_FRACTIONS.repeating),
      twoDigits: pick(DECIMAL_FRACTIONS.twoDigits),
    };
  }
  if (type === 'long-division-point') {
    // One decimal: halves and fifths, e.g. 9 ÷ 2 = 4.5 and 6 ÷ 5 = 1.2
    const pairs = [3, 5, 7, 9]
      .map((dividend) => ({ dividend, divisor: 2 }))
      .concat([6, 7, 8, 9].map((dividend) => ({ dividend, divisor: 5 })));
    return pairs[randomBetween(0, pairs.length - 1)];
  }
  if (type === 'long-division-decimals') {
    // Two decimals: quarters, e.g. 7 ÷ 4 = 1.75
    return { dividend: [5, 7, 9][randomBetween(0, 2)], divisor: 4 };
  }
  if (type === 'long-division-bring-down') {
    // Two steps, exact, e.g. 75 ÷ 3: the first digit is not a multiple of the
    // divisor (something is left to bring the next digit down to) and the
    // second digit of the quotient is not 0
    const divisor = randomBetween(2, 5);
    let dividend = 0;
    while (!isBringDown(dividend, divisor)) {
      dividend = divisor * randomBetween(10, 49);
    }
    return { dividend, divisor };
  }
  if (type === 'chain') {
    const sizes = new Set();
    while (sizes.size < 3) sizes.add(randomBetween(2, 6));
    return { sizes: [...sizes] };
  }
  if (type === 'solution') {
    return {
      // Never 3: it is the value of the task
      value: [2, 4, 5][randomBetween(0, 2)],
      times: randomBetween(2, 4),
      number: randomBetween(1, 3),
      gap: randomBetween(2, 6),
      yes: randomBetween(0, 1) === 1,
    };
  }
  if (type === 'balance-share') {
    // 2x to 4x against ones, never the book's (4x = 12), and x is never the
    // same as how many there are, so "how many groups" is not mixed up with
    // "how many in each"
    const sizes = [
      { times: 2, value: 3 },
      { times: 2, value: 4 },
      { times: 3, value: 2 },
      { times: 3, value: 4 },
      { times: 4, value: 2 },
    ];
    return sizes[randomBetween(0, sizes.length - 1)];
  }
  if (type === 'add-both-sides') {
    // x − a = b with a and b from 2 to 6, never equal (so "which one do I
    // add" is not mixed up) and never the book's x − 4 = 3
    let subtract = 0;
    let right = 0;
    while (subtract === right || (subtract === 4 && right === 3)) {
      subtract = randomBetween(2, 6);
      right = randomBetween(2, 6);
    }
    return { subtract, right };
  }
  if (type === 'subtract-both-sides') {
    // x + a = b with a from 2 to 6 and b above it (x stays positive), b is
    // never twice a, and never the book's x + 2 = 10
    let plus = 0;
    let right = 0;
    while (
      right <= plus ||
      right === 2 * plus ||
      (plus === 2 && right === 10)
    ) {
      plus = randomBetween(2, 6);
      right = randomBetween(3, 9);
    }
    return { plus, right };
  }
  if (type === 'multiply-both-sides') {
    // x/d = r with d from 2 to 6 and r from 1 to 6, positive or negative, its
    // size never d (so "divide by" is not mixed up with "result"), and never
    // the book's x/5 = −1, x/4 = −3 or x/3 = 2
    const book = [
      [5, -1],
      [4, -3],
      [3, 2],
    ];
    let divisor = 0;
    let right = 0;
    while (
      Math.abs(right) === divisor ||
      right === 0 ||
      book.some(([d, r]) => d === divisor && r === right)
    ) {
      divisor = randomBetween(2, 6);
      right = randomBetween(1, 6) * (randomBetween(0, 1) ? 1 : -1);
    }
    return { divisor, right };
  }
  if (type === 'divide-both-sides') {
    // ax = b with a and x from 2 to 9, both positive or negative,
    // x never the size of a (so "divide by" is not mixed up with "result"),
    // and never the book's 5x = 40, 7x = −21 or −8x = −16
    const book = [
      [5, 8],
      [7, -3],
      [-8, 2],
    ];
    const randomSign = () => (randomBetween(0, 1) ? 1 : -1);
    let coefficient = 0;
    let value = 0;
    while (
      Math.abs(value) === Math.abs(coefficient) ||
      book.some(([a, x]) => a === coefficient && x === value)
    ) {
      coefficient = randomBetween(2, 9) * randomSign();
      value = randomBetween(2, 9) * randomSign();
    }
    return { coefficient, right: coefficient * value };
  }
  if (type === 'two-steps') {
    // ax + b = c or x/d + b = c, with a whole solution. The loose number b is
    // never the size of the factor (so "the 5" or "the 3" is never unclear)
    // and never the book's 6x + 3 = 21, 4x − 1 = 7, x/2 + 10 = 14, x/5 + 2 = 4
    const book = [
      ['times', 6, 3, 21],
      ['times', 4, -1, 7],
      ['over', 2, 10, 14],
      ['over', 5, 2, 4],
    ];
    const kind = randomBetween(0, 1) ? 'times' : 'over';
    let factor = 0;
    let loose = 0;
    let right = 0;
    while (
      Math.abs(loose) === factor ||
      book.some(
        ([k, f, l, r]) =>
          k === kind && f === factor && l === loose && r === right,
      )
    ) {
      factor = randomBetween(2, 9);
      loose = randomBetween(1, 9) * (randomBetween(0, 1) ? 1 : -1);
      const solution =
        kind === 'times' ? randomBetween(2, 9) : randomBetween(2, 6);
      right = (kind === 'times' ? factor * solution : solution) + loose;
    }
    return { kind, factor, loose, right };
  }
  if (type === 'transposition') {
    // ax + b = c with a whole solution (positive or negative). a is 1 (nothing
    // to divide) or one of 2, 6, 7, 9; the loose number b is never the size of
    // a. None of the numbers of the task (1 and 8; 4, 5 and 3) nor of its
    // example (3, 4 and 11) shows up: not in b, not in c, not in a.
    const used = [1, 3, 4, 5, 8, 11];
    const randomSign = () => (randomBetween(0, 1) ? 1 : -1);
    let coefficient = 0;
    let loose = 0;
    let right = 0;
    while (
      used.includes(Math.abs(loose)) ||
      used.includes(Math.abs(right)) ||
      right === 0 ||
      Math.abs(loose) === coefficient
    ) {
      coefficient = [1, 2, 6, 7, 9][randomBetween(0, 4)];
      loose = randomBetween(2, 9) * randomSign();
      right = coefficient * randomBetween(2, 9) * randomSign() + loose;
    }
    return { coefficient, loose, right };
  }
  if (type === 'transposition-x') {
    // ax = bx + c with a whole solution (positive or negative). The joined
    // x (a − b) is never 1, −1 or 0. None of the numbers of the task (6, 2, 8,
    // 7 and 5) nor of its example (8, 5 and 6) shows up in a, b or c.
    const used = [2, 5, 6, 7, 8];
    const randomSign = () => (randomBetween(0, 1) ? 1 : -1);
    let coefficient = 0;
    let moving = 0;
    let loose = 0;
    while (
      Math.abs(coefficient - moving) < 2 ||
      used.includes(coefficient) ||
      used.includes(Math.abs(moving)) ||
      used.includes(Math.abs(loose)) ||
      Math.abs(loose) > 40
    ) {
      coefficient = randomBetween(3, 12);
      moving = randomBetween(2, 9) * randomSign();
      loose = (coefficient - moving) * randomBetween(2, 5) * randomSign();
    }
    return { coefficient, moving, loose };
  }
  if (type === 'transposition-full') {
    return fullEquationNumbers(randomBetween);
  }
  if (type === 'parentheses') {
    return parenthesesNumbers(randomBetween);
  }
  if (type === 'both-parentheses') {
    return bothParenthesesNumbers(randomBetween);
  }
  if (type === 'decimals') {
    return decimalNumbers(randomBetween);
  }
  if (type === 'decimals-any-side') {
    return decimalNumbers(randomBetween, { anySide: true });
  }
  if (type === 'hundredths') {
    return hundredthNumbers(randomBetween);
  }
  if (type === 'decimals-mixed') {
    return mixedDecimalNumbers(randomBetween);
  }
  if (type === 'like-fractions') {
    return likeFractionNumbers(randomBetween);
  }
  if (type === 'like-fractions-mixed') {
    return likeFractionNumbers(randomBetween, { anyKind: true });
  }
  if (type === 'multiples') {
    return multiplesNumbers(randomBetween);
  }
  if (type === 'unlike-fractions') {
    return unlikeFractionNumbers(randomBetween);
  }
  if (type === 'unlike-fractions-mixed') {
    return unlikeFractionNumbers(randomBetween, { anySide: true });
  }
  // Exercise 2.1 (ADR 0144): both practices use the same kind of problem
  if (type === 'money') {
    return moneyNumbers(randomBetween);
  }
  // Exercise 2.2 (ADR 0145): the first practice has a small problem, the second a large one
  if (type === 'sharing') {
    return sharingNumbers(randomBetween);
  }
  // The first practice tells it with dots, so the numbers are small
  if (type === 'sharing-small') {
    return smallSharingNumbers(randomBetween);
  }
  // Exercise 2.3 (ADR 0146): a small problem drawn hour by hour, then a large one
  if (type === 'catch-up') {
    return catchUpNumbers(randomBetween);
  }
  if (type === 'catch-up-small') {
    return smallCatchUpNumbers(randomBetween);
  }
  // Exercise 2.4 (ADR 0147): a small problem drawn to scale, then a large one
  if (type === 'comparison') {
    return comparisonNumbers(randomBetween);
  }
  if (type === 'comparison-small') {
    return smallComparisonNumbers(randomBetween);
  }
  if (type === 'two-term-fractions') {
    return twoTermNumbers(randomBetween);
  }
  if (type === 'two-term-fractions-mixed') {
    return twoTermNumbers(randomBetween, { anySide: true });
  }
  if (type === 'several-fractions') {
    return fractionAndNumberNumbers(randomBetween);
  }
  if (type === 'several-fractions-mixed') {
    return twoFractionsNumbers(randomBetween);
  }
  if (type === 'transposition-two') {
    // ax + b = cx + d with a whole solution. None of the numbers of the task
    // (1 to 7 and 14) shows up, and a − c is never 0, 1 or −1 (never written
    // 1x) nor bigger than 12.
    const used = [1, 2, 3, 4, 5, 6, 7, 14];
    const coefficients = [5, 7, 8, 9, 10, 11];
    const randomSign = () => (randomBetween(0, 1) ? 1 : -1);
    const anyOf = (list) => list[randomBetween(0, list.length - 1)];
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    while (
      Math.abs(a - c) < 2 ||
      Math.abs(a - c) > 12 ||
      used.includes(Math.abs(d)) ||
      Math.abs(d) > 40 ||
      d === 0
    ) {
      a = anyOf(coefficients) * randomSign();
      c = anyOf(coefficients) * randomSign();
      b = randomBetween(8, 13) * randomSign();
      d = b + (a - c) * randomBetween(2, 9) * randomSign();
    }
    return { a, b, c, d };
  }
  if (type === 'balance-play') {
    // Never x = 3 or x + 1 = 4 (the book's balance); the ones to add are not
    // the ones beside x nor the right side, and the pan still has room
    const value = [1, 2, 4][randomBetween(0, 2)];
    const plus = randomBetween(2, 3);
    const choices = [1, 2, 3].filter(
      (add) => add !== plus && add !== value + plus,
    );
    return { value, plus, add: choices[randomBetween(0, choices.length - 1)] };
  }
  if (type === 'boxes') {
    return { sizes: [1, 2, 3, 4].map(() => randomBetween(1, 9)) };
  }
  if (type === 'jumps' || type === 'undo') {
    const first = randomBetween(1, 5);
    return { first, second: randomBetween(1, 6 - first) };
  }
  if (type === 'fraction')
    return FRACTIONS[randomBetween(0, FRACTIONS.length - 1)];
  if (type === 'simplify') {
    const { top, bottom } =
      SIMPLE_FRACTIONS[randomBetween(0, SIMPLE_FRACTIONS.length - 1)];
    return {
      smallTop: top,
      smallBottom: bottom,
      factor: [2, 3, 5][randomBetween(0, 2)],
    };
  }
  if (type === 'rational') {
    return { top: randomBetween(1, 12), bottom: randomBetween(2, 5) };
  }
  if (type === 'repeat') return randomBetween(0, 2);
  if (type === 'arrow') return randomBetween(1, 5);
  if (type === 'point') return randomBetween(1, 6);
  return 5 * randomBetween(1, 11);
}

/**
 * Draws the sheet with the key idea and the question solved. It starts
 * closed; the bulb opens it over the question.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {Exercise} exercise - Where it comes from, for the key idea.
 * @returns {string} HTML of the sheet.
 */
function drawExampleSheet(question, exercise) {
  // An exam gives no help (ADR 0129)
  if (question.isExam) return '';
  return /* HTML */ `
    <dialog class="action-sheet" aria-label="${t('worked-example.title')}">
      <form class="practice__sheet" method="dialog">
        <div class="practice__sheet-top">
          <h2 class="practice__sheet-title">
            ${icon('bulb')} ${t('worked-example.title')}
          </h2>
          <button
            class="icon-button"
            aria-label="${t('practice.close-example')}"
          >
            ${icon('x')}
          </button>
        </div>
        <div class="practice__idea">
          <strong>${t('practice.key-idea')}</strong>
          ${exercise.keyIdea ?? ''}
        </div>
        <div class="practice__solved">
          <p>${question.solution ?? ''}</p>
          ${illustration(question.solutionIllustration ?? '')}
        </div>
        <button class="flat-button">${t('practice.close-example')}</button>
      </form>
    </dialog>
  `;
}

/**
 * Draws the answer options. `chosen` is the option the child picked, if any.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The option picked, or empty before answering.
 * @returns {string} HTML of the options.
 */
function drawOptions(question, chosen) {
  return (question.options ?? [])
    .map((option, index) => {
      let state = 'default';
      if (chosen === option) {
        state = chosen === question.answer ? 'correct' : 'wrong';
      } else if (chosen) {
        state = 'disabled';
      }
      const words = question.optionWords?.[index];
      const content = words ? signsWithWords(String(option), words) : undefined;
      const kind = question.optionKinds?.[index];
      return answerOption(option, state, 'ABCDEF'[index], content, kind);
    })
    .join('');
}

/**
 * Once the board is solved, what it shows, in a card under the board.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The answer, or empty before answering.
 * @returns {string} HTML, or '' while it is not right.
 */
function drawFigureDone(question, chosen) {
  const hasCard = question.boardPlay?.goal === 'figure' || question.stepHelp;
  if (!hasCard) return '';
  if (!chosen || !isRightAnswer(question, chosen)) return '';
  const result = (question.ifRight ?? '').replace(/^¡Correcto!\s*/, '');
  return `<p class="practice__done">${icon('circle-check')} <span>${result}</span></p>`;
}

/**
 * Draws where the child answers: the number line, the paper or the options.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The answer, or empty before answering.
 * @returns {string} HTML.
 */
function drawAnswer(question, chosen) {
  if (question.input === 'read') {
    // A solved example that goes one step at a time
    const inSteps = goesInSteps(question.illustration);
    return /* HTML */ `
      ${illustration(question.illustration)}
      ${
        inSteps
          ? /* HTML */ `<button
              class="flat-button practice__next-step"
              type="button"
            >
              ${t('practice.next-step')}
            </button>`
          : ''
      }
      <div class="practice__read-end" ${inSteps ? 'hidden' : ''}>
        <button class="flat-button practice__read" type="button">
          ${t('practice.understood')}
        </button>
        <button
          class="flat-button flat-button--secondary practice__another"
          type="button"
        >
          ${t('practice.another-example')}
        </button>
      </div>
    `;
  }
  if (question.input === 'number-line') return drawNumberLine(question, chosen);
  if (question.input === 'jumps') return drawJumps(question, chosen);
  if (question.input === 'balance') return drawBalance(question, chosen);
  if (question.input === 'balance-play') {
    return drawBalancePlay(question, chosen);
  }
  if (question.input === 'board') {
    const board = drawBoard(question, chosen);
    // Drawing a figure: all of it in one card, like the steps
    if (question.boardPlay.goal === 'figure' && chosen === '') {
      return `<div class="practice__draw-card">${board}</div>`;
    }
    return `${board}${drawFigureDone(question, chosen)}`;
  }
  if (question.input === 'steps') return drawSteps();
  if (question.input === 'boxes') return drawBoxes(question, chosen);
  if (question.input === 'flip') return drawFlip(question, chosen);
  if (question.input === 'transpose') return drawTranspose(question, chosen);
  if (question.input === 'invert') return drawInvert(question, chosen);
  if (isOnPaper(question)) return drawPaper(question, chosen);
  // A story's question goes after the drawing, with the options (ADR 0080)
  // With the ways on a board, the question goes with the statement, on top
  const ask =
    question.ask && !question.boardFigure?.paths
      ? `<h2 class="practice__prompt">${question.ask}</h2>`
      : '';
  if (question.taps && chosen === '') {
    return /* HTML */ `
      ${drawRepeat(question)}
      <div class="practice__options" hidden>
        ${ask} ${drawOptions(question, chosen)}
      </div>
    `;
  }
  if (question.move && chosen === '') {
    return /* HTML */ `
      ${drawMove(question)}
      <div class="practice__options" hidden>
        ${ask} ${drawOptions(question, chosen)}
      </div>
    `;
  }
  if (question.mirror && chosen === '') {
    return /* HTML */ `
      ${drawMirror(question)}
      <div class="practice__options" hidden>
        ${ask} ${drawOptions(question, chosen)}
      </div>
    `;
  }
  const mustRepeat = question.mustBeRight && !isRightAnswer(question, chosen);
  const answered =
    chosen !== '' && !mustRepeat && question.answeredIllustration;
  return /* HTML */ `
    ${drawFigureDone(question, chosen)}
    ${illustration(
      answered ||
        // Moved blocks stay moved after an answer (ADR 0117)
        (question.move && chosen !== ''
          ? question.solutionIllustration
          : question.illustration) ||
        '',
    )}
    <div class="practice__options">${ask} ${drawOptions(question, chosen)}</div>
  `;
}

/**
 * Which message comes next. It starts at random: a practice is short, so it
 * would always begin with the same ones.
 */
let turn = randomBetween(0, 59);

/** Where the words of encouragement start, so practices do not all begin alike. */

/**
 * Draws the panel under an answer: right or not yet, what Balam says, why,
 * the drawing with the answer (it is what the child looks at after answering)
 * and "Continuar".
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The answer given.
 * @param {boolean} isRetry - True on a question that came back.
 * @param {string} name - The student's name.
 * @param {boolean} canSee - True if the solved step may be opened.
 * @returns {string} HTML of the panel.
 */
function drawFeedback(question, chosen, isRetry, name, canSee) {
  const isRight = isRightAnswer(question, chosen);
  // The same question again, right now
  const canTryAgain = !isRight && (isRetry || Boolean(question.mustBeRight));
  // In an exam a mistake does not come back: the summary says what to review
  const isLast = canTryAgain || question.isExam;
  const balam = t(messageAt(momentOf(isRight, isRetry || canTryAgain), turn));
  turn += 1;
  // Changing parts has a hint for each kind of mistake
  let hint = question.ifWrong || (question.solution ?? '');
  // The exam has its own line for each typical mistake (ADR 0172)
  hint = question.ifMistake?.[String(chosen)] ?? hint;
  if (isMissedByOne(question, chosen)) hint = question.ifOffByOne;
  if (question.boardPlay?.goal === 'figure')
    hint = figureHint(question, chosen);
  if (['bisector', 'bisectors'].includes(question.boardPlay?.goal))
    hint = bisectorHint(question, chosen) ?? hint;
  if (question.boardPlay?.goal === 'collinear')
    hint = collinearHint(question, chosen) ?? hint;
  if (question.boardPlay?.goal === 'ray')
    hint = rayHint(question, chosen) ?? hint;
  if (question.flip) {
    hint = t(
      `practice.flip-wrong-${flipMistake(question.flip, String(chosen))}`,
    );
  }
  if (question.transpose) {
    const mistake = transposeMistake(question.transpose, String(chosen));
    hint = t(`practice.transpose-wrong-${mistake}`);
  }
  if (question.invert) {
    const mistake = invertMistake(question.invert.divisor, String(chosen));
    hint = t(`practice.invert-wrong-${mistake}`);
  }
  if (chosen === 'dont-know') hint = t('steps.dont-know-help');
  // A right step or drawing already says its result in its card, by the figure
  const isInCard =
    isRight &&
    !question.isExam &&
    (question.input === 'steps' ||
      question.boardPlay?.goal === 'figure' ||
      question.stepHelp);
  // The title already says it is right
  let why = isRight
    ? (question.ifRight ?? '').replace(/^¡Correcto!\s*/, '')
    : hint;
  if (isInCard) why = '';
  const comesBack =
    isRight || isLast ? '' : `${name} ${t('practice.comes-back')}`;

  const picked = wrongChoice(question, chosen);
  const solved =
    !isRight && canSee
      ? /* HTML */ `<button
            class="flat-button flat-button--secondary practice__see-solution"
            type="button"
          >
            ${t('steps.see-solution')}
          </button>
          <p class="practice__solution" hidden>${question.solution}</p>`
      : '';

  return /* HTML */ `
    <div
      class="practice__feedback practice__feedback--${isRight ? 'right' : 'wrong'}${question.stepHelp ? ' practice__feedback--step' : ''}"
    >
      <div>
        <p class="practice__verdict">
          ${icon(isRight ? 'circle-check' : 'refresh')}
          ${t(isRight ? 'practice.right' : 'practice.not-yet')}
        </p>
        <p class="practice__balam">${balam}</p>
      </div>
      ${picked ? `<p>${t('practice.you-chose')} <strong>${picked}</strong></p>` : ''}
      ${why || comesBack ? `<p>${why} ${comesBack}</p>` : ''} ${solved}
      ${!isRight && question.bar && question.barAt === 'feedback' ? moneyBar({ ...question.bar, focus: 'all', label: 'x' }) : ''}
      ${!isRight && question.sharingBar && question.barAt === 'feedback' ? sharingBar({ ...question.sharingBar, focus: 'both' }) : ''}
      ${!isRight && question.chaseBar && question.barAt === 'feedback' ? chaseBar({ ...question.chaseBar, focus: 'both' }) : ''}
      ${!isRight && question.comparisonBar && question.barAt === 'feedback' ? compareBar({ ...question.comparisonBar, focus: 'together', toScale: false, cut: false }) : ''}
      ${question.notebook && (isRight || !question.mustBeRight) ? notebook(t('practice.notebook-write'), question.notebook) : ''}
      ${illustration((isRight ? question.answeredIllustration : question.solutionIllustration) ?? '')}
      ${
        canTryAgain
          ? `<button class="flat-button practice__try-again">${t('practice.try-again')}</button>`
          : `<button class="flat-button practice__next ${isRight ? 'flat-button--success' : ''}">${t('practice.next')}</button>`
      }
    </div>
  `;
}

/**
 * Shows the practice of one exercise:
 * `#/practice?child=ana-123&class=g7-c003&exercise=5`.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`, `class` and `exercise` from the
 * route; `part` to ask a practice of an exercise that has several (without it,
 * the one that comes now).
 */
export async function showPractice(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }
  const { id: childId } = child;
  const classId = params.get('class') ?? '';
  const number = Number(params.get('exercise'));
  const back = `#/path?child=${childId}`;
  const path = await loadChildPath(child, getSavedProgress(childId));
  // A class with no exercises may have a practice of its own (ADR 0080)
  const exercise =
    findClassWithoutExercises(path, classId)?.introPractice ??
    findLearn(path, childId, classId)?.steps.find(
      (step) => step.exercise.number === number,
    )?.exercise;
  if (!exercise || !hasPractice(exercise)) {
    location.replace(back);
    return;
  }

  // An exercise may have several practices, each alone (ADR 0089): the one
  // that comes now, unless the route asks for another
  const parts = practiceParts(exercise);
  const part =
    Number(params.get('part')) ||
    nextPart(classId, number, parts, getSteps('practiced', childId));

  let practice = startPractice([exercise], randomNumbers, part);
  // The total never changes: a retry does not add a question to the count
  const total = practice.length;
  let hasMistake = false;
  /** The last question missed: trying it again does not count twice. */
  let missed = null;
  /** The classes to review after an exam, once each. */
  const toReview = new Map();
  /** Tries on the question on screen, to open its solved step. */
  let tries = { question: null, wrong: 0, gaveUp: false };
  let examMistakes = 0;

  /**
   * The end of an exam (ADR 0129): saves the result, marks the class as done
   * and celebrates. The last exam of the unit also shows the practice score.
   */
  async function finishExam() {
    const topics = [...toReview].map(([reviewId, name]) => ({
      classId: reviewId,
      name,
    }));
    saveTopicsToReview(childId, classId, topics);
    saveExamResult(childId, classId, { mistakes: examMistakes, total });
    saveStep('practiced', childId, practiceId(classId, number, 1, 1));

    // Without internet the class cannot be marked: say it and try again
    const saved = getSavedProgress(childId);
    if (saved && canMarkDone(buildTasks(path, saved), classId)) {
      try {
        await markClassDone(path, childId, classId);
      } catch (error) {
        console.warn(error.cause ?? error);
        showExamNotSaved(error.type === 'offline');
        return;
      }
    }
    playSound('task');

    const exams = path.lessons
      .find(({ classes }) => classes.some(({ id }) => id === classId))
      .classes.map(({ id }) => id);
    const score =
      classId === exams.at(-1)
        ? reviewScore(getExamResults(childId), exams)
        : null;
    const now = getSavedProgress(childId);
    app.innerHTML = drawComplete(
      0,
      countDoneClasses(buildTasks(path, now)),
      path.total,
      true,
      score === null
        ? undefined
        : { score, hasTopics: getTopicsToReview(childId).length > 0 },
    );
    window.scrollTo(0, 0);
    app.querySelector('.complete__next')?.addEventListener('click', () => {
      location.replace(back);
    });
  }

  /**
   * Says the finished exam could not be saved, with a button to try again.
   * @param {boolean} isOffline
   */
  function showExamNotSaved(isOffline) {
    app.innerHTML = /* HTML */ `
      <main class="practice">
        <p class="practice__prompt" role="alert">
          ${t(isOffline ? 'mark-done.offline' : 'mark-done.error')}
        </p>
        <button class="flat-button practice__next">
          ${t('practice.try-again')}
        </button>
      </main>
    `;
    app.querySelector('.practice__next')?.addEventListener('click', finishExam);
  }

  /** Saves the practice, finished or skipped, and opens the exercise. */
  function openExercise() {
    const saved = practiceId(classId, number, part, parts);
    // A practice that is not the last one has no task after it: Balam
    // celebrates, and the path offers the next one
    if (part < parts) {
      saveStep('practiced', childId, saved);
      app.innerHTML = drawPracticeDone(part, parts);
      window.scrollTo(0, 0);
      app.querySelector('.complete__next')?.addEventListener('click', () => {
        location.replace(back);
      });
      return;
    }
    saveStep('practiced', childId, saved);
    const task = new URLSearchParams(params);
    task.set('step', 'do');
    // replace: going back from the exercise does not return to the questions
    location.replace(`#/task?${task}`);
  }

  /** Asks which notebook the child has: how to draw depends on it (ADR 0065). */
  function askNotebook() {
    const yes = t('practice.squares');
    app.innerHTML = /* HTML */ `
      ${lessonTop({
        close: back,
        value: 0,
        max: total,
        status: t('practice.notebook-start'),
        end: '',
      })}
      <main class="practice">
        <h1 class="practice__prompt">${t('practice.notebook')}</h1>
        <div class="practice__options">
          ${answerOption(yes)} ${answerOption(t('practice.plain'))}
        </div>
      </main>
    `;
    app.querySelectorAll('.answer-option').forEach((button) => {
      if (!(button instanceof HTMLButtonElement)) return;
      button.addEventListener('click', () => {
        practice = fitNotebook(practice, button.value === yes);
        drawQuestion();
      });
    });
  }

  /**
   * Draws the first question of the practice and, once answered, its
   * feedback. After a mistake, the question solved.
   * @param {string | number} [chosen] - The option the child picked, or the
   * number of the point.
   */
  function drawQuestion(chosen = '') {
    const [{ question, exercise: source, isRetry }] = practice;
    const done = firstRoundDone(practice, total);
    // The bar counts the question on screen too, as in Figma; full on a retry
    const step = isRetry ? total : done + 1;
    // "Pregunta 2 de 3", or "Repaso" for one that came back after a mistake
    const count = isRetry
      ? t('practice.review')
      : `${t('practice.question')} ${done + 1} ${t('practice.of')} ${total}`;
    // Not just "chosen": the point can be on 0, which counts as an answer
    const isAnswered = chosen !== '';
    // With blocks to move, the family hears what to do together (ADR 0117)
    // Only a note that helps with the task; the encouragement comes after an answer
    const noteKey = source.isWarmUp
      ? 'practice.warm-up'
      : question.move
        ? 'practice.count-aloud'
        : '';
    const note = noteKey ? t(noteKey) : '';
    // What the voice reads: the note first, then the question
    const aloud = `${note} ${question.prompt} ${question.ask ?? ''} ${question.boxes?.operation ?? ''}. ${question.hint ?? ''}`;

    const screen = /* HTML */ `
      ${lessonTop({
        close: back,
        value: step,
        max: total,
        status: count,
        end: question.isExam
          ? ''
          : `<button class="lesson-top__end practice__bulb ripple" type="button" aria-label="${t('practice.example')}">${icon('bulb')}</button>`,
      })}
      <main class="practice">
        ${parts > 1 ? `<p class="practice__detail">${t('practice.part')} ${part} ${t('practice.of')} ${parts}</p>` : ''}
        ${note ? `<p class="practice__detail">${note}</p>` : ''}
        <div class="practice__question">
          ${
            canSpeak()
              ? `<button class="icon-button icon-button--outline ripple practice__listen" type="button" aria-label="${t('practice.listen')}">${icon('volume')}</button>`
              : ''
          }
          <h1
            class="practice__prompt${question.sharingBar?.dots ? ' practice__prompt--story' : ''}"
          >
            ${question.prompt}${question.boardFigure?.paths && question.ask ? ` ${question.ask}` : ''}
          </h1>
          ${question.hint && !isAnswered && !question.sharingBar?.dots ? `<p class="practice__hint">${question.hint}</p>` : ''}
        </div>
        ${question.bar && (question.barAt ?? 'question') === 'question' ? moneyBar(question.bar) : ''}
        ${question.sharingBar && (question.barAt ?? 'question') === 'question' ? sharingBar({ ...question.sharingBar, start: !isAnswered }) : ''}
        ${question.chaseBar && (question.barAt ?? 'question') === 'question' ? chaseBar(question.chaseBar) : ''}
        ${question.comparisonBar && (question.barAt ?? 'question') === 'question' ? compareBar(question.comparisonBar) : ''}
        ${question.boardFigure ? '<div class="practice__board"></div>' : ''}
        ${drawAnswer(question, chosen)}
        ${
          question.stepHelp && !isAnswered
            ? `<button class="practice__skip--quiet practice__dont-know" type="button">${t('steps.dont-know')}</button>`
            : ''
        }
        ${
          isAnswered
            ? drawFeedback(
                question,
                chosen,
                Boolean(isRetry),
                child.name,
                solutionOpen(tries.wrong, tries.gaveUp),
              )
            : question.isExam
              ? ''
              : question.input === 'balance' ||
                  question.input === 'balance-play' ||
                  question.input === 'steps' ||
                  question.sharingBar?.dots
                ? // The balance and the steps need the room: a quieter way out
                  `<button class="practice__skip practice__skip--quiet" type="button">${t('practice.skip')}</button>`
                : `<button class="flat-button flat-button--secondary practice__skip">${t('practice.skip')} ${icon('arrow-right')}</button>`
        }
        ${drawExampleSheet(question, source)}
      </main>
    `;
    app.innerHTML = keepTogether(screen);

    // Small phones: bring the feedback into view, or go up for a new question
    if (isAnswered) {
      app
        .querySelector('.practice__feedback')
        ?.scrollIntoView({ block: 'nearest' });
    } else {
      window.scrollTo(0, 0);
    }

    // "Ver animación": the sharing plays only when the child asks, after
    // reading the story. Each button plays the drawing of its own card.
    for (const button of app.querySelectorAll('.sharing-bar__play')) {
      button.addEventListener('click', () => {
        const drawing = button.parentElement?.querySelector('.sharing-bar');
        if (drawing) playSharing(/** @type {HTMLElement} */ (drawing));
      });
    }
    for (const button of app.querySelectorAll('.chase-bar__play')) {
      button.addEventListener('click', () => {
        const drawing = button.parentElement?.querySelector('.chase-bar');
        if (drawing) playChase(/** @type {HTMLElement} */ (drawing));
      });
    }

    // The voice only reads when asked; any redraw silences it
    stopSpeaking();
    app
      .querySelector('.practice__listen')
      ?.addEventListener('click', () => speak(aloud));

    const sheet = app.querySelector('dialog');
    app
      .querySelector('.practice__bulb')
      ?.addEventListener('click', () => sheet?.showModal());
    // A tap on the dark background is a tap on the dialog itself
    sheet?.addEventListener('click', (event) => {
      if (event.target === sheet) sheet.close();
    });

    /** Checks an answer and shows its feedback. */
    function check(choice) {
      const isRight = isRightAnswer(question, choice);
      if (tries.question !== question) {
        tries = { question, wrong: 0, gaveUp: false };
      }
      if (choice === 'dont-know') tries.gaveUp = true;
      else if (!isRight) tries.wrong += 1;
      if (choice !== 'dont-know') playSound(isRight ? 'right' : 'notYet');
      if (!isRight && question.review) {
        examMistakes += 1;
        toReview.set(question.review.classId, question.review.name);
      }
      // Only first tries count: not the questions that come back
      if (!isRight && !practice[0].isRetry && missed !== question) {
        missed = question;
        hasMistake = true;
        saveMistake(childId, exerciseId(classId, number), false);
      }
      drawQuestion(choice);
    }

    // A step that only teaches goes on with no feedback (ADR 0174)
    // A solved example goes one step at a time (ADR 0174)
    app
      .querySelector('.practice__next-step')
      ?.addEventListener('click', (event) => {
        const button = /** @type {HTMLElement} */ (event.currentTarget);
        if (!showNextStep(app)) {
          button.remove();
          app.querySelector('.practice__read-end').removeAttribute('hidden');
        }
        app
          .querySelector('.practice__read-end, .practice__next-step')
          .scrollIntoView({ block: 'nearest' });
      });
    app.querySelector('.practice__another')?.addEventListener('click', () => {
      practice = anotherExample(practice, randomNumbers);
      drawQuestion();
    });
    app.querySelector('.practice__read')?.addEventListener('click', () => {
      practice = answerPractice(practice, 'read', randomNumbers);
      drawQuestion();
    });
    app
      .querySelector('.practice__dont-know')
      ?.addEventListener('click', () => check('dont-know'));
    app
      .querySelector('.practice__see-solution')
      ?.addEventListener('click', ({ currentTarget }) => {
        const button = /** @type {HTMLElement} */ (currentTarget);
        button.hidden = true;
        app.querySelector('.practice__solution').removeAttribute('hidden');
      });
    app.querySelectorAll('.answer-option:not([disabled])').forEach((button) => {
      if (!(button instanceof HTMLButtonElement)) return;
      button.addEventListener('click', () => check(button.value));
    });
    if (!isAnswered && question.input === 'number-line') {
      listenNumberLine(app, question, check);
    }
    if (!isAnswered && question.input === 'transpose') {
      listenTranspose(app, question, check);
    }
    if (!isAnswered && question.input === 'jumps') {
      listenJumps(app, question, check);
    }
    if (!isAnswered && question.taps) {
      listenRepeat(app, question);
    }
    if (!isAnswered && question.move) {
      listenMove(app, question);
    }
    if (!isAnswered && question.mirror) {
      listenMirror(app, question);
    }
    if (!isAnswered && question.input === 'balance') {
      listenBalance(app, question, check);
    }
    if (!isAnswered && question.input === 'balance-play') {
      listenBalancePlay(app, question, check);
    }
    // Also once answered: the board shows where P was left
    if (question.input === 'board') {
      listenBoard(app, question, chosen, check);
    }
    if (question.boardFigure) {
      showBoardFigure(
        app,
        question,
        isRightAnswer(question, chosen),
        isAnswered,
      );
    }
    // Also once answered: the figure and the equations stay
    if (question.input === 'steps') {
      const id = exerciseId(classId, number);
      listenSteps(app, question, check, isAnswered, {
        level: currentLevel(getGuidedTries(childId, id)),
        save: (attempt) => saveGuidedTry(childId, id, attempt),
      });
    }
    if (!isAnswered && question.input === 'boxes') {
      listenBoxes(app, question, check);
    }
    if (!isAnswered && question.input === 'flip') {
      listenFlip(app, question, check);
    }
    if (!isAnswered && question.input === 'invert') {
      listenInvert(app, question, check);
    }
    if (!isAnswered && isOnPaper(question)) {
      listenPaper(app, question, check);
    }

    app
      .querySelector('.practice__skip')
      ?.addEventListener('click', openExercise);
    // The same question again, clean
    app.querySelector('.practice__try-again')?.addEventListener('click', () => {
      practice = tryAgain(practice, randomNumbers);
      // Still the same step: its mistakes go on counting, and only once
      if (missed === question) missed = practice[0].question;
      tries.question = practice[0].question;
      drawQuestion();
    });
    app.querySelector('.practice__next')?.addEventListener('click', () => {
      practice = answerPractice(practice, chosen, randomNumbers);
      if (practice.length === 0) {
        if (!hasMistake) {
          saveMistake(childId, exerciseId(classId, number), true);
        }
        if (question.isExam) finishExam();
        else openExercise();
        return;
      }
      drawQuestion();
    });
  }

  // Leaving the practice, by any way, silences the voice
  window.addEventListener('hashchange', stopSpeaking, { once: true });
  if (needsNotebook(practice)) askNotebook();
  else drawQuestion();
}
