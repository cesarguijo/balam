/**
 * @file The answers on paper like the child's notebook (ADR 0065): placing the
 * ruler, drawing along its edge, and putting the marks and the numbers. Missing is not a mistake:
 * a hint appears and the child tries again.
 */

import { t } from '../../../js/i18n/es.js';
import {
  checkMarks,
  checkNumber,
  demoPath,
  FIRST_MARK,
  isAligned,
  isLongEnough,
  markPlace,
  moveRuler,
  numberAt,
  NUMBERS,
  PAPER,
  placeOfNumber,
  RULER_HEIGHT,
  RULER_START,
  rulerLine,
} from '../../../progress/js/draw-line.js';

/**
 * @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion
 * @typedef {import('../../../progress/js/draw-line.js').RulerLine} RulerLine
 */

/** Size of a square in the drawing. */
const SQUARE = 20;
/** A centimeter is two squares, as in a notebook. */
const CENTIMETER = 2 * SQUARE;
const WIDTH = PAPER.columns * SQUARE;
const HEIGHT = PAPER.rows * SQUARE;
/** How far down the ruler's edge is. */
const EDGE = PAPER.ruler * SQUARE;

/**
 * The last line drawn, to keep it on screen with the feedback.
 * @type {RulerLine | null}
 */
let drawn = null;

/** Where the ruler is, in rows. */
let rulerRow = RULER_START;

/** How long without touching before the finger shows what to do. */
const IDLE_TIME = 5000;

/** A pointing hand (Tabler's "hand-finger"), with its tip moved to 0, 0. */
const HAND = /* HTML */ `
  <path
    transform="scale(1.6) translate(-9.5 -3)"
    d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5v-2.5a1.5 1.5 0 0 1 3 0v2.5v-1.5a1.5 1.5 0 0 1 3 0v1.5v-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -4.8 -2.7q-.9 -1.4 -3.5 -6a1.5 1.5 0 0 1 .54 -2.02a1.87 1.87 0 0 1 2.28 .28z"
  />
`;

/**
 * The marks put so far, in squares and in the order they were put.
 * @type {number[]}
 */
let marks = [];

/**
 * The path of the marks.
 * @param {number[]} places - In squares.
 * @returns {string} For the `d` of an SVG path.
 */
function marksPath(places) {
  return places.map((place) => `M${place * SQUARE} ${EDGE - 12}v24`).join('');
}

/**
 * The path of a line.
 * @param {RulerLine | null} line
 * @returns {string} For the `d` of an SVG path; empty without a line.
 */
function linePath(line) {
  if (!line) return '';
  return `M${line.from * SQUARE} ${EDGE}H${line.to * SQUARE}`;
}

/**
 * Writes a number with its sign, e.g. "+2".
 * @param {number} number
 * @returns {string}
 */
function withSign(number) {
  return number > 0 ? `+${number}` : `${number}`;
}

/**
 * Writes numbers under their marks.
 * @param {number[]} numbers - e.g. [0, 1].
 * @returns {string} SVG.
 */
function writeNumbers(numbers) {
  return numbers
    .map(
      (number) =>
        `<text class="paper__number paper__number--big" x="${placeOfNumber(number) * SQUARE}" y="${EDGE + 34}">${withSign(number)}</text>`,
    )
    .join('');
}

/**
 * Draws the ruler, with its centimeters. The line goes on its top edge.
 * @param {number} row - The row of that edge.
 * @returns {string} SVG.
 */
function drawRuler(row) {
  let marks = '';
  let numbers = '';
  for (let x = SQUARE; x < WIDTH; x += SQUARE) {
    const isCentimeter = x % CENTIMETER === 0;
    marks += `M${x} 0v${isCentimeter ? 12 : 7}`;
    if (isCentimeter) {
      numbers += `<text class="paper__number" x="${x}" y="28">${x / CENTIMETER}</text>`;
    }
  }
  return /* HTML */ `
    <g class="paper__ruler" transform="${rulerPlace(row)}">
      <rect
        class="paper__wood"
        x="1"
        width="${WIDTH - 2}"
        height="${RULER_HEIGHT * SQUARE}"
        rx="3"
      />
      <path class="paper__marks" d="${marks}" />
      ${numbers}
    </g>
  `;
}

/**
 * Where the ruler goes in the drawing.
 * @param {number} row - The row of its edge.
 * @returns {string} For the `transform` of the SVG group.
 */
function rulerPlace(row) {
  return `translate(0 ${row * SQUARE})`;
}

/**
 * Draws the paper, with squares or plain. To place the ruler, it has the blue
 * line where it goes; after that, the ruler is already there. To put the marks,
 * so are the line and the first mark. To put the numbers there is no ruler:
 * its own numbers would confuse.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - The answer, or empty before.
 * @returns {string} HTML.
 */
export function drawPaper(question, chosen) {
  const isAnswered = chosen !== '';
  const isPlacing = question.input === 'place-ruler';
  const isMarking = question.input === 'place-marks';
  const isNumbering = question.input === 'place-numbers';
  if (isMarking || isNumbering) drawn = { from: 0, to: PAPER.columns };
  else if (isPlacing || !isAnswered) drawn = null;
  if (isNumbering) marks = NUMBERS.map(placeOfNumber);
  else if (!isMarking) marks = [];
  else if (!isAnswered) marks = [FIRST_MARK];
  const row = isPlacing && !isAnswered ? RULER_START : PAPER.ruler;
  // Over the ruler, so it never hides the line
  const guide = isPlacing
    ? `<path class="paper__guide" d="M0 ${EDGE}H${WIDTH}" />`
    : '';
  let squares = '';
  if (question.hasSquares) {
    for (let x = 0; x <= WIDTH; x += SQUARE) squares += `M${x} 0V${HEIGHT}`;
    for (let y = 0; y <= HEIGHT; y += SQUARE) squares += `M0 ${y}H${WIDTH}`;
  }

  return /* HTML */ `
    <div class="paper ${isAnswered ? '' : 'paper--active'}">
      <svg
        class="paper__sheet"
        viewBox="0 0 ${WIDTH} ${HEIGHT}"
        role="img"
        aria-label="${t('practice.paper')}"
      >
        <path class="paper__squares" d="${squares}" />
        ${isNumbering ? '' : drawRuler(row)} ${guide}
        <path class="paper__line" d="${linePath(drawn)}" />
        <path class="paper__line" d="${marksPath(marks)}" data-marks />
        <g data-numbers>
          ${isNumbering && isAnswered ? writeNumbers(NUMBERS) : ''}
        </g>
        <path class="paper__preview" />
        <text
          class="paper__number paper__number--big"
          y="${SQUARE}"
          data-moving
        ></text>
        <g class="paper__hand">${HAND}</g>
      </svg>
    </div>
    ${isNumbering && !isAnswered ? '<p class="paper__turn" aria-live="polite"></p>' : ''}
    <p class="paper__hint" aria-live="polite"></p>
    ${
      isMarking && !isAnswered
        ? `<div class="paper__buttons">
            <button class="flat-button flat-button--secondary" type="button" data-erase>${t('practice.erase')}</button>
            <button class="flat-button" type="button" data-check>${t('practice.check')}</button>
          </div>`
        : ''
    }
  `;
}

/**
 * A place on the paper: `x` from 0 (left) to 1 (right), `y` from 0 (top) to 1
 * (bottom).
 * @typedef {{ x: number, y: number }} Place
 */

/**
 * Follows a finger from when it touches the paper until it lifts.
 * @param {HTMLElement} paper
 * @param {object} drag
 * @param {(start: Place, now: Place) => void} drag.onMove
 * @param {(start: Place, end: Place) => void} drag.onEnd
 * @param {() => void} drag.onCancel - The phone took the finger away, e.g. a
 *   call came in.
 */
function listenDrag(paper, { onMove, onEnd, onCancel }) {
  /** @type {Place | null} */
  let start = null;

  /**
   * Where the finger is.
   * @param {PointerEvent} event
   * @returns {Place}
   */
  function placeOf({ clientX, clientY }) {
    const { left, top, width, height } = paper.getBoundingClientRect();
    return { x: (clientX - left) / width, y: (clientY - top) / height };
  }

  paper.addEventListener('pointerdown', (event) => {
    // A second finger does not start another drag
    if (!event.isPrimary) return;
    // It goes on even if the finger leaves the paper
    paper.setPointerCapture(event.pointerId);
    start = placeOf(event);
    onMove(start, start);
  });
  paper.addEventListener('pointermove', (event) => {
    if (start && event.isPrimary) onMove(start, placeOf(event));
  });
  paper.addEventListener('pointerup', (event) => {
    if (!start || !event.isPrimary) return;
    const from = start;
    start = null;
    onEnd(from, placeOf(event));
  });
  paper.addEventListener('pointercancel', () => {
    start = null;
    onCancel();
  });
}

/**
 * Makes the marks work: sliding the finger shows where the mark will be, and
 * lifting it leaves it there.
 * @param {HTMLElement} app - Where the paper is drawn.
 * @param {HTMLElement} paper
 * @param {Element} hint - Where the hint is written.
 * @param {() => void} onRight - Called when the marks are right.
 */
function listenMarks(app, paper, hint, onRight) {
  const preview = app.querySelector('.paper__preview');
  const path = app.querySelector('[data-marks]');

  /** @param {number[]} next */
  function showMarks(next) {
    marks = next;
    path?.setAttribute('d', marksPath(marks));
    preview?.setAttribute('d', '');
    hint.textContent = '';
  }

  listenDrag(paper, {
    // As tall as the paper, so the finger does not hide it
    onMove: (_, now) =>
      preview?.setAttribute('d', `M${markPlace(now.x) * SQUARE} 0V${HEIGHT}`),
    onEnd: (_, end) => {
      const place = markPlace(end.x);
      showMarks(marks.includes(place) ? marks : [...marks, place]);
    },
    onCancel: () => showMarks(marks),
  });
  // Erases the last mark; the first one stays
  app
    .querySelector('[data-erase]')
    ?.addEventListener('click', () =>
      showMarks(marks.length > 1 ? marks.slice(0, -1) : marks),
    );
  app.querySelector('[data-check]')?.addEventListener('click', () => {
    const result = checkMarks(marks);
    if (result === 'right') onRight();
    else hint.textContent = t(`practice.marks-${result}`);
  });
}

/**
 * Makes the numbers work, one at a time: the number follows the finger and stays
 * on its mark. On another mark it does not stay, and a hint appears.
 * @param {HTMLElement} app - Where the paper is drawn.
 * @param {HTMLElement} paper
 * @param {Element} hint - Where the hint is written.
 * @param {() => void} onRight - Called when all the numbers are placed.
 */
function listenNumbers(app, paper, hint, onRight) {
  const preview = app.querySelector('.paper__preview');
  const moving = app.querySelector('[data-moving]');
  const placed = app.querySelector('[data-numbers]');
  const turn = app.querySelector('.paper__turn');
  if (!preview || !moving || !placed || !turn) return;
  let done = 0;

  /** Says which number is next. */
  function showTurn() {
    turn.innerHTML = `${t('practice.place-number')} <strong class="paper__turn-number">${withSign(NUMBERS[done])}</strong>`;
  }

  /** Takes away the number that follows the finger. */
  function hideMoving() {
    preview.setAttribute('d', '');
    moving.textContent = '';
  }

  showTurn();
  listenDrag(paper, {
    // The number goes at the top, so the finger does not hide it
    onMove: (_, now) => {
      const x = placeOfNumber(numberAt(now.x)) * SQUARE;
      hint.textContent = '';
      preview.setAttribute('d', `M${x} ${SQUARE + 8}V${EDGE}`);
      moving.setAttribute('x', `${x}`);
      moving.textContent = withSign(NUMBERS[done]);
    },
    onEnd: (_, end) => {
      hideMoving();
      const result = checkNumber(NUMBERS[done], numberAt(end.x));
      if (result !== 'right') {
        hint.textContent = t(`practice.number-${result}`);
        return;
      }
      done += 1;
      placed.innerHTML = writeNumbers(NUMBERS.slice(0, done));
      if (done === NUMBERS.length) onRight();
      else showTurn();
    },
    onCancel: hideMoving,
  });
}

/**
 * Shows what to do to a child who does not touch the screen for a while: a hand
 * makes the movement, or "Comprobar" beats. Any touch takes it away.
 * @param {HTMLElement} app - Where the paper is drawn.
 * @param {HTMLElement} paper
 * @param {PracticeQuestion['input']} input
 */
function listenIdle(app, paper, input) {
  const hand = /** @type {SVGElement | null} */ (
    paper.querySelector('.paper__hand')
  );
  const check = app.querySelector('[data-check]');
  // Drawn again with each question, so its listeners go away with it
  const screen = app.querySelector('main');
  if (!hand || !screen) return;
  let timer = 0;

  function show() {
    // Answered, or the family left
    if (!paper.isConnected) return;
    const path = demoPath(input, rulerRow, marks);
    if (!path) {
      check?.classList.add('paper__check--idle');
      return;
    }
    const [from, to] = [path.from, path.to].map(
      ([x, y]) => `translate(${x * SQUARE}px, ${y * SQUARE}px)`,
    );
    hand.style.setProperty('--_from', from);
    hand.style.setProperty('--_to', to);
    hand.classList.add('paper__hand--idle');
  }

  function hide() {
    clearTimeout(timer);
    hand.classList.remove('paper__hand--idle');
    check?.classList.remove('paper__check--idle');
  }

  function wait() {
    hide();
    timer = window.setTimeout(show, IDLE_TIME);
  }

  screen.addEventListener('pointerdown', hide);
  screen.addEventListener('pointerup', wait);
  screen.addEventListener('pointercancel', wait);
  wait();
}

/**
 * Makes the paper of `drawPaper` work.
 * @param {HTMLElement} app - Where it is drawn.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {(answer: string | number) => void} onCheck - Called when it is right.
 */
export function listenPaper(app, question, onCheck) {
  const paper = /** @type {HTMLElement | null} */ (app.querySelector('.paper'));
  const ruler = app.querySelector('.paper__ruler');
  const path = app.querySelector('.paper__line');
  const hint = app.querySelector('.paper__hint');
  if (!paper || !path || !hint) return;
  rulerRow = RULER_START;
  listenIdle(app, paper, question.input);

  /**
   * Shows a line, or clears the paper.
   * @param {RulerLine | null} line
   */
  function showLine(line) {
    drawn = line;
    path.setAttribute('d', linePath(line));
  }

  /** @param {number} row */
  function showRuler(row) {
    ruler?.setAttribute('transform', rulerPlace(row));
  }

  if (question.input === 'place-marks') {
    listenMarks(app, paper, hint, () => onCheck(question.answer));
    return;
  }

  if (question.input === 'place-numbers') {
    listenNumbers(app, paper, hint, () => onCheck(question.answer));
    return;
  }

  if (question.input === 'place-ruler') {
    listenDrag(paper, {
      onMove: (start, now) => showRuler(moveRuler(rulerRow, start.y, now.y)),
      onEnd: (start, end) => {
        rulerRow = moveRuler(rulerRow, start.y, end.y);
        showRuler(rulerRow);
        if (isAligned(rulerRow)) onCheck(question.answer);
        else hint.textContent = t('practice.ruler-off');
      },
      onCancel: () => showRuler(rulerRow),
    });
    return;
  }

  listenDrag(paper, {
    onMove: (start, now) => {
      hint.textContent = '';
      showLine(rulerLine(start.x, now.x));
    },
    onEnd: (start, end) => {
      const line = rulerLine(start.x, end.x);
      showLine(line);
      if (isLongEnough(line)) onCheck(question.answer);
      else hint.textContent = t('practice.short-line');
    },
    onCancel: () => showLine(null),
  });
}
