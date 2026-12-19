/**
 * @file Questions solved step by step with <guided-steps> (ADR 0151):
 * exercise 2.2 of class 71, exercises 3 and 4 of class 72 and exercises 3, 4 and 5
 * of class 76.
 */

import '../../../components/board/mediatrix-board.js';
import {
  askedEnds,
  checkCircumcentre,
  checkMediatrix,
  checkPerpendicular,
  checkDistance,
  isPointBelow,
  pointLineCorners,
  threeCorners,
  triangleCorners,
} from '../../../progress/js/mediatrix.js';
import {
  answerMarks,
  checkAnswer,
  checkDrawing,
  checkIsolated,
  checkLabels,
  checkRelation,
  checkValues,
  isolatedMarks,
  labelMarks,
  letterMarks,
  relationMarks,
  valueMarks,
} from '../../../progress/js/segment-steps.js';
import {
  checkHalves,
  checkSubstitution,
  checkTotal,
  halvesMarks,
  substitutionMarks,
  totalMarks,
} from '../../../progress/js/midpoint-steps.js';
import {
  checkAngleChoice,
  checkAngleName,
  checkBisector,
  checkMeasure,
  compassHelp,
  measureHelp,
  measureSides,
  checkCrossingResult,
  checkPairReason,
  checkPairResult,
  checkPairTotal,
} from '../../../progress/js/angle-practice.js';
import {
  checkHalf,
  checkOther,
  checkPoint,
  checkReason,
  checkSide,
  checkSideSum,
} from '../../../progress/js/midpoint-choice.js';
import {
  checkGroups,
  checkOpened,
  checkOneLetter,
  checkRemoved,
  checkWritten,
  groupMarks,
  openMarks,
} from '../../../progress/js/like-terms-steps.js';
import { checkProduct } from '../../../progress/js/polynomial-products.js';
import {
  checkCommon,
  checkFraction,
} from '../../../progress/js/polynomial-fractions.js';
import {
  checkDegree,
  checkFactors,
} from '../../../progress/js/degree-steps.js';
import '../../../components/guided-steps/guided-steps.js';
import { drawBoard, listenBoard } from './board-input.js';

/** @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion */

/**
 * Draws the place of the steps. The component has its own buttons.
 * @returns {string} HTML.
 */
export function drawSteps() {
  return '<div class="practice__steps"></div>';
}

/** The steps finished, by question: once answered, the pupil's work stays. */
const finished = new WeakMap();

/**
 * Puts the steps on the screen. When the last step is right, the question is
 * answered; then the same steps go back on the screen, all done.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - With `guidedSteps`.
 * @param {(choice: string) => void} onCheck - Gets the answer.
 * @param {boolean} isAnswered - Whether the question is already answered.
 * @param {{ level: number, save: (attempt: {level: number, results: string[]}) => void }} guide
 *   The help of the whole problem, and where its try is saved.
 */
export function listenSteps(app, question, onCheck, isAnswered, guide) {
  const place = app.querySelector('.practice__steps');
  if (isAnswered) {
    const done = finished.get(question);
    if (done) place.append(done);
    return;
  }
  const { numbers } = question.guidedSteps;
  // The check of each step, by its name in the template
  const { points, isHalved } = question.guidedSteps;
  // Only the midpoint is drawn to measure
  const half = isHalved ? numbers.known : undefined;
  const checks = {
    draw: (answer) => checkDrawing(JSON.parse(answer), points, { half }),
    labels: (answer) => checkLabels(answer, numbers),
    relation: (answer) => checkRelation(answer),
    halves: (answer) => checkHalves(answer, numbers),
    values: (answer) => checkValues(answer, numbers),
    substitute: (answer) => checkSubstitution(answer, numbers),
    isolate: (answer) => checkIsolated(answer, numbers),
    total: ({ result }) => checkTotal(result, numbers),
    // The box gives an object, and this check takes the number in it
    answer: ({ result }) => checkAnswer(result, numbers),
  };
  // Exercise 4 of class 72: its own steps, checked with its numbers
  const { problem } = question.guidedSteps;
  const choiceChecks = problem && {
    point: (letter) => checkPoint(letter, problem),
    half: ({ result }) => checkHalf(result, problem),
    'side-sum': (tiles) => checkSideSum(tiles, problem),
    side: ({ result }) => checkSide(result, problem),
    other: ({ result }) => checkOther(result, problem),
    reason: (reason) => checkReason(reason),
  };
  const steps = document.createElement('guided-steps');
  steps.steps = question.guidedSteps;
  // Exercise 3 of class 76: the kind and the reason, checked with its measure
  const { angleDegrees } = question.guidedSteps;
  const angleChecks =
    angleDegrees === undefined
      ? undefined
      : {
          kind: (chosen) => checkAngleChoice(chosen, angleDegrees),
          reason: (chosen) => checkAngleChoice(chosen, angleDegrees),
        };
  // Class 75: the name chosen, checked with the vertex and the sides
  const { name } = question.guidedSteps;
  const nameChecks = name && {
    name: (chosen) => checkAngleName(chosen, name.vertex, name.sides),
  };
  // Class 75, exercise 1.1: the degrees typed, checked with the angle on the board
  const { measure } = question.guidedSteps;
  const measureChecks = measure && {
    measure: ({ result }) => checkMeasure(result, measure.degrees),
    // Class 76, exercise 1.2: the degrees drawn are checked the same way
    trace: ({ result }) => checkMeasure(result, measure.degrees),
  };
  // Exercise 4 of class 76: the sum, the rest and the result, with their reasons
  const { pair } = question.guidedSteps;
  const pairChecks = pair && {
    total: ({ result }) => checkPairTotal(result, pair.task),
    'sum-reason': (chosen) => checkPairReason(chosen, pair.task),
    rest: ({ result }) => checkPairTotal(result, pair.task),
    'rest-reason': (chosen) => checkPairReason(chosen, 'subtract'),
    result: ({ result }) => checkPairResult(result, pair.task, pair.given),
  };
  // Exercise 5 of class 76: one angle of the crossing lines, with its reason
  const { crossing } = question.guidedSteps;
  const crossingChecks = crossing && {
    statement: ({ result }) =>
      checkCrossingResult(result, crossing.task, crossing.given),
    reason: (chosen) => checkPairReason(chosen, 'vertical'),
    total: ({ result }) => checkPairTotal(result, 'supplement'),
    'sum-reason': (chosen) => checkPairReason(chosen, 'straight'),
    result: ({ result }) =>
      checkCrossingResult(result, crossing.task, crossing.given),
  };
  // Class 77: the ray drawn after the compass, checked as the board saw it
  // Class 79: the side of a triangle (3.3), the point P and its line (3.2)
  // or three points (3.4)
  const { bisect } = question.guidedSteps;
  const bisectChecks = bisect && {
    bisect: bisect.triangle
      ? (drawn) => checkMediatrix(drawn)
      : bisect.distance
        ? (drawn) => checkDistance(drawn)
        : bisect.point
          ? (drawn) => checkPerpendicular(drawn)
          : bisect.three
            ? (drawn) => checkCircumcentre(drawn)
            : (drawn) => checkBisector(drawn),
  };
  // Class 8-3: like terms grouped, then written
  const { likeTerms } = question.guidedSteps;
  const likeChecks = likeTerms && {
    open: (tiles) => checkOpened(tiles, likeTerms),
    group: (tiles) => checkGroups(tiles, likeTerms),
    write: (tiles) => checkWritten(tiles, likeTerms),
  };
  // Class 8-4: typed one term, or one letter, at a time
  // Class 8-5 also asks to write 1b as b
  const { parts, isProduct, common, bottoms } = question.guidedSteps;
  const checkPart = isProduct ? checkProduct : checkOneLetter;
  const partChecks = parts && {
    // Exercise 1.11: the m.c.m. of the bottoms, a number with no letter
    common: (keys) => checkCommon(keys, common, bottoms),
    // And at the end the whole fraction: top, ↓ and bottom (ADR 0176)
    whole: (keys) => checkFraction(keys, parts.flat(), common, bottoms),
    conclusion: (keys) => checkPart(keys, parts.flat()),
    remove: (keys) => checkRemoved(keys, parts.flat()),
    first: (keys) => checkPart(keys, parts[0]),
    second: (keys) => checkPart(keys, parts[1]),
  };
  // Class 8-2: the letters that multiply, then the degree
  const { monomial } = question.guidedSteps;
  const degreeChecks = monomial && {
    factors: (keys) => checkFactors(keys, monomial.letters),
    degree: (keys) => checkDegree(keys, monomial.letters, monomial.coefficient),
  };
  steps.check = (step, answer) =>
    (partChecks ??
      degreeChecks ??
      likeChecks ??
      bisectChecks ??
      crossingChecks ??
      pairChecks ??
      nameChecks ??
      measureChecks ??
      angleChecks ??
      choiceChecks ??
      checks)[step](answer);
  // What to mark after checking: the places of the figure, the tiles
  // or the boxes
  const marks = {
    labels: (answer) => labelMarks(answer, numbers),
    relation: (answer) => relationMarks(answer),
    halves: (answer) => halvesMarks(answer, numbers),
    values: (answer) => valueMarks(answer, numbers),
    substitute: (answer) => substitutionMarks(answer, numbers),
    isolate: (answer) => isolatedMarks(answer, numbers),
    total: ({ result }) => totalMarks(result, numbers),
    answer: ({ result }) => answerMarks(result, numbers),
  };
  // Exercise 4 marks only its boxes: a wrong number gets its ✗
  steps.marks = (step, answer) => {
    if (monomial || parts) return [];
    if (likeTerms) {
      if (step === 'open') return openMarks(answer, likeTerms);
      return step === 'group' ? groupMarks(answer, likeTerms) : [];
    }
    if (problem || pair || crossing)
      return answer?.result === undefined ? {} : { result: 'wrong' };
    return step in marks ? marks[step](answer) : {};
  };
  steps.draw = (slot, send) => drawFigureStep(slot, question, send);
  // The exam brings its own check (ADR 0172)
  const { oneTry, check } = question.guidedSteps;
  if (oneTry) steps.check = (_, answer) => check(answer);
  if (question.guidedSteps.board) {
    steps.boardElement = protractorBoard(
      question.guidedSteps.board,
      guide.level,
    );
  }
  if (question.guidedSteps.bisect) {
    steps.boardElement = compassBoard(
      question.guidedSteps.bisect,
      // An exam has no help: no demo, nothing marked
      oneTry ? 'task' : compassHelp(guide.level),
    );
  }
  // A step alone has no level and is not saved (ADR 0152)
  const isWhole =
    question.guidedSteps.isWhole ?? question.guidedSteps.steps.length > 1;
  if (isWhole) steps.level = guide.level;
  steps.addEventListener('steps-done', (event) => {
    if (isWhole) guide.save(/** @type {CustomEvent} */ (event).detail);
    finished.set(question, steps);
    // With one try the answer may be wrong: the event says what it was
    const { result } = /** @type {CustomEvent} */ (event).detail;
    onCheck(oneTry ? result : question.answer);
  });
  place.append(steps);
}

/**
 * The first step of the whole problem: the same board as the drawing alone. A
 * wrong drawing stays on it, with why under it.
 * @param {HTMLElement} slot - Where the board goes, inside its step.
 * @param {PracticeQuestion} question - With `guidedSteps`.
 * @param {(answer: string) => string} send - Gives the drawing to the steps.
 */
function drawFigureStep(slot, question, send) {
  const { points, steps, isHalved, numbers } = question.guidedSteps;
  const half = isHalved ? numbers.known : undefined;
  const { ifMistake } = steps[0];
  const drawing = /** @type {PracticeQuestion} */ ({
    boardPlay: { goal: 'figure', letters: points, half },
    ifMistake,
  });
  slot.innerHTML = drawBoard(drawing, '');
  listenBoard(slot, drawing, '', (answer) => {
    const result = send(answer);
    if (result === 'right') return;
    const why = slot.querySelector('.practice__step-mistake');
    why.textContent = ifMistake[result] ?? '';
    if (result === 'letters-swapped') markLetters(slot, answer, points, why);
  });
}

/** Rings the points with a wrong letter until the pupil moves one. */
function markLetters(slot, answer, letters, why) {
  const board =
    /** @type {import('../../../components/board/board.js').BalamBoard} */ (
      slot.querySelector('balam-board')
    );
  const marks = letterMarks(JSON.parse(answer), letters);
  board.points.forEach((point, index) => {
    point.mark = marks[index];
  });
  board.redraw();
  const clear = () => {
    for (const point of board.points) delete point.mark;
    board.redraw();
    why.textContent = '';
  };
  board.addEventListener('board-change', clear, { once: true });
}

/**
 * The board with the angle to bisect and the compass (class 77, ADR 0165). The
 * vertex is at the centre and the sides are long enough for the arcs to cut
 * them. The three screens (`compassHelp`) differ in the help:
 * - `watch`: `demo`, the compass plays the construction with «Siguiente»;
 * - `steps`: the pill tells the next move, and the next point pulses;
 * - `task`: no hints, only the task.
 * With `line` (class 78) the angle is straight: a line m with the point F on it,
 * `position` steps left or right of the centre.
 * @param {{ degrees: number, slant: number, letters: [string, string, string], line?: boolean, position?: number }} bisect
 * @param {'watch' | 'steps' | 'task'} help - From `compassHelp`.
 * @returns {HTMLElement}
 */
function compassBoard(bisect, help) {
  const { degrees, slant, letters, line, position } = bisect;
  const { triangle, point, three, distance } = bisect;
  const element = document.createElement(
    triangle || point || three ? 'balam-mediatrix-board' : 'balam-board',
  );
  element.setAttribute('compass', '');
  if (help === 'watch') element.setAttribute('demo', '');
  // The size is known only when the board is on the page
  /** @type {any} */ (element).angle = (size) => {
    const short = Math.min(size.width, size.height);
    if (point) {
      // Exercise 3.2 (ADR 0169): P above the line m; the compass starts at the bottom right
      // Class 80: P above or below m
      const below = distance === true && isPointBelow(help, bisect.below);
      const figure = pointLineCorners(size, { ...bisect, below });
      // With P below, the compass goes to the other side, to stay clear of it
      const isLeft = below && figure.point.x > size.width / 2;
      return {
        kind: 'point',
        distance,
        ...figure,
        compassAt: {
          x: size.width * (isLeft ? 0.12 : 0.68),
          y: size.height * 0.86,
        },
        help: help !== 'task',
        keepsOpening: help === 'steps',
      };
    }
    if (three) {
      // Exercise 3.4 (ADR 0170): the compass starts below, between the points
      return {
        kind: 'three',
        triangle: threeCorners(size, bisect),
        compassAt: { x: size.width * 0.5, y: size.height * 0.88 },
        help: help !== 'task',
        keepsOpening: help === 'steps',
      };
    }
    if (triangle) {
      return {
        triangle: triangleCorners(size, bisect),
        asked: askedEnds(bisect.top),
        // Starts away from the triangle
        compassAt: { x: size.width * 0.72, y: size.height * 0.86 },
        help: help !== 'task',
        // With steps, the second arc keeps the opening of the first
        keepsOpening: help === 'steps',
      };
    }
    if (line) {
      // Low on the board: the arcs cross above the line
      const vertex = {
        name: letters[1],
        x: Math.round(size.width * (0.5 + 0.05 * position)),
        y: Math.round(size.height * 0.62),
      };
      const length = Math.round(short * 0.42);
      return {
        vertex,
        // The left end of the line first, so A is on the left
        sides: measureSides(vertex, degrees, slant + 180, length, ['', '']),
        help: help !== 'task',
        line: true,
      };
    }
    const length = Math.round(short * 0.38);
    const names = [letters[0], letters[2]];
    // The angle is centred by its own size, so it leaves no empty half
    const corner = { x: 0, y: 0 };
    const ends = measureSides(corner, degrees, slant, length, names);
    const xs = [0, ends[0].x, ends[1].x];
    const ys = [0, ends[0].y, ends[1].y];
    const vertex = {
      name: letters[1],
      x: Math.round(size.width / 2 - (Math.min(...xs) + Math.max(...xs)) / 2),
      y: Math.round(size.height / 2 - (Math.min(...ys) + Math.max(...ys)) / 2),
    };
    return {
      vertex,
      sides: measureSides(vertex, degrees, slant, length, names),
      help: help !== 'task',
    };
  };
  return element;
}

/**
 * The board with the angle to measure and the protractor to place (class 75,
 * ADR 0165). The vertex is at the centre, where the half circle of the
 * protractor fits on either side. It is made once and the steps keep it.
 * @param {{ degrees: number, slant: number, letters: [string, string, string], start?: number, target?: number, noHelp?: boolean }} board
 * @param {number} level - The level of guidance of the pupil.
 * @returns {HTMLElement}
 */
function protractorBoard(
  { degrees, slant, letters, start, target, noHelp },
  level,
) {
  const element = document.createElement('balam-board');
  element.setAttribute('protractor', '');
  // The size is known only when the board is on the page, so the board asks
  // for the angle then
  /** @type {any} */ (element).angle = (size) => {
    const vertex = {
      name: letters[1],
      x: Math.round(size.width / 2),
      y: Math.round(size.height / 2),
    };
    return {
      vertex,
      // To draw, the second side starts at `start` and the pupil drags it
      sides: measureSides(
        vertex,
        target === undefined ? degrees : start,
        slant,
        100,
        [letters[0], letters[2]],
      ),
      // Drawing keeps the help; measuring loses it as the level rises
      help: !noHelp && (target !== undefined || measureHelp(level)),
      target,
    };
  };
  return element;
}
