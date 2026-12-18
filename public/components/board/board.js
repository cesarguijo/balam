/**
 * @file Geometry board (ADR 0149): a grid where the pupil taps to put points
 * and draw lines. Drawn with SVG. Each class adds one tool.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import {
  canDropOn,
  guideTarget,
  isCongruent,
  labelSide,
  boardGoalMet,
  keepRulerGrabbable,
  letterSpots,
  lengthInSquares,
  lineAcrossBoard,
  lineNameSpot,
  nextLineName,
  nextLetter,
  pointNear,
  pointToPull,
  rayAcrossBoard,
  rulerGrabbedAt,
  snapToGrid,
  tapForPair,
  turnRuler,
  undoLast,
} from '../../progress/js/geometry.js';
import {
  isDrag,
  numbersLeft,
  placeLabel,
} from '../../progress/js/guided-steps.js';
import {
  collinearAction,
  pointsOnLine,
  restRuler,
} from '../../progress/js/collinear.js';
import {
  markUnderFinger,
  placementAfterTap,
  pointAtMark,
  protractorTurn,
  readingAtMark,
  scaleToRead,
  touchedPart,
  zeroDirection,
} from '../../progress/js/angles.js';
import { drawProtractor, protractorRadius } from './protractor.js';
import { drawCompass, drawArcs } from './compass.js';
import {
  addArc,
  autoArc,
  bisectorApex,
  arcGrowth,
  canDrawArc,
  smallestCrossOpening,
  compassHingeSide,
  compassHingeTurned,
  hingeTurn,
  turnBetween,
  cutsOfArcs,
  glideCompass,
  newCompass,
  nextSpot,
  pencilTip,
  placeNeedle,
  setOpening,
  smallestOpening,
} from '../../progress/js/compass.js';

const svgNamespace = 'http://www.w3.org/2000/svg';

/** Catalog key of each tool's button and of what the board says it does. */
const toolTexts = {
  point: { button: 'board.tool-point', label: 'board.label' },
  line: { button: 'board.tool-line', label: 'board.label-line' },
  segment: { button: 'board.tool-segment', label: 'board.label-segment' },
  ray: { button: 'board.tool-ray', label: 'board.label-ray' },
  move: { button: 'board.tool-move', label: 'board.label-move' },
  ruler: { button: 'board.tool-ruler', label: 'board.label-ruler' },
  straightedge: {
    button: 'board.tool-straightedge',
    label: 'board.label-straightedge',
  },
};

/**
 * @typedef {'point' | 'line' | 'segment' | 'ray' | 'move' | 'ruler' | 'straightedge'} Tool
 * @typedef {{ name: string | null, x: number, y: number,
 *   mark?: 'right' | 'wrong' }} Point
 *   A point without a name waits for its letter (`letters`). A `wrong` mark
 *   rings it, once checked.
 * @typedef {{ kind: 'line' | 'segment' | 'ray', points: [Point, Point], name?: string }} Figure
 *   What a tool of two taps draws. For a ray, the first point is where it starts.
 *   Only lines have a lowercase `name`.
 */

/** Counts the boards, so each group of buttons gets its own name. */
let boardCount = 0;

/**
 * A board with a grid and one tool at a time:
 * - `point` (default): tapping puts a point on the nearest crossing, named
 *   with the next letter (A, B, C…). Tapping a point that is already there
 *   does not add another one on top.
 * - `line`: tapping two points draws the line through them, edge to edge,
 *   with an arrow at each end. The first point stays marked until the second.
 * - `segment`: tapping two points draws the piece between them, no arrows.
 * - `ray`: tapping two points draws a ray: it starts at the first, passes
 *   through the second and goes to the edge, with one arrow at that end.
 *
 * Attributes:
 * - `tools`: the tools the class uses, e.g. `"point line"` (default
 *   `"point"`). With two or more, one button for each sits above the board;
 *   the first one starts selected.
 * - `wide`: a small, wide board, for a figure that lies flat (ADR 0151).
 *
 * - `move` (class 72): the pupil drags the point `movable` (P). A and B, the
 *   first two `points`, stay where they are. P jumps from crossing to
 *   crossing and never lands on A or B. The board draws PA and PB, and when
 *   they measure the same it puts a small tick on each. Dragging is not
 *   something Undo takes away.
 *
 * - `ruler` (ADR 0150): shows a ruler from 0 to 6 cm: a square counts as 1 cm. The pupil
 *   slides it with one finger and its 0 jumps from crossing to crossing.
 *   Points come before the ruler. «Girar regla» turns it around its 0. Turned,
 *   it stays off the first column; flat, off the last row: there it could
 *   hardly be grabbed. While there is a ruler, the length is not written under
 *   the board: the pupil reads it (`showsLength` writes it once checked).
 *
 * - `ruler` as a tool: nothing is drawn, the ruler is only slid into place.
 *
 * - `straightedge` (class 73, ADR 0157): a ruler with no numbers. Tap a point,
 *   tap another: its edge lies along both, at any slant, from border to
 *   border. Taps on empty crossings are ignored; the next tap on a point
 *   starts over. Nothing says which points touch the edge: the pupil looks.
 *   «Trazar recta» draws the line ℓ along the edge and lifts the ruler.
 *   Never with the `ruler` attribute: one ruler measures, this one does not.
 *
 * - `protractor` (class 75 and 76, ADR 0165): no grid, and the `angle`
 *   property says what is drawn. In the first one the pupil taps the vertex,
 *   then a side: the protractor glides there, its 0 on that side, and the pupil
 *   reads it. With `angle.target` the protractor is already on the first side
 *   and the pupil drags the end of the second side to that many degrees.
 *
 * With the `segment` tool, a line of text under the board gives the length of
 * the last segment in squares of the grid. With `move`, it gives PA and PB,
 * and says so when they are congruent.
 *
 * With `collinear` (ADR 0156), once locked, the line of text says which of
 * the points the board starts with the last line goes through, and with three
 * points, which one is left out. Before, the pupil looks (ADR 0157).
 *
 * A button under the board takes away the last point or line drawn. The
 * points the board starts with stay.
 *
 * Property:
 * - `points`: the points drawn, e.g. `[{ name: 'A', x: 32, y: 64 }]`, in px.
 *   Set it before the board is on the page to start with points.
 * - `angle`: with `protractor`, the angle to measure or to draw, e.g.
 *   `{ vertex: { name: 'Q', x: 136, y: 200 }, sides: [{ name: 'P', x: 200,
 *   y: 200 }, { name: 'R', x: 180, y: 150 }], help: true }`. `sides` are the
 *   far ends of the two rays. `help` writes numbers only on the band to read.
 *   `target` (degrees) asks the pupil to draw: the protractor is already on
 *   the first side and the second one is dragged. The screen or template picks
 *   the positions; `angleFits` says whether the protractor stays on the board.
 *   Set it before the board is on the page. It can also be a function that
 *   takes `{ width, height }`, the real size of the board, and returns that.
 * - `movable`: the point the `move` tool drags, e.g.
 *   `{ name: 'P', x: 96, y: 64 }`. Needed with `move`; set it before the
 *   board is on the page.
 * - `ruler`: where the ruler's 0 is, e.g. `{ x: 32, y: 160 }`, and
 *   `vertical: true` if it counts downwards. Set it before the board is on
 *   the page to choose where it starts.
 * - `goal`: with `move`, `midpoint`. No lengths under the
 *   board. Once locked with P solving it, PA and PB show their tick and, on
 *   the midpoint, their number. An attribute.
 * - `numbers`: with `move`, writes the length of PA and PB. Only when both are
 *   whole numbers of squares. An attribute.
 * - `collinear`: once locked, says which points the last line goes through.
 * - `adjustable`: the points the pupil added can be dragged, and their lines
 *   follow (class 72); what the pupil draws is maya blue.
 *   An attribute.
 * - `look`: with `straightedge`, the ruler is only to look: no «Trazar recta»
 *   and no Undo. An attribute.
 * - `letters`: the names the pupil gives the points (ADR 0151), e.g.
 *   `['P', 'Q', 'R']`. Points are then born without a name, and each letter
 *   is a chip under the board, dragged onto its point (or tapped, then the
 *   point tapped), like the numbers of <guided-steps>. A letter goes on one
 *   point only: dropped on another, it moves. Set it before the board is on
 *   the page.
 *
 * @example
 * <balam-board tools="point line"></balam-board>
 */
export class BalamBoard extends HTMLElement {
  /** @type {Point[]} */
  points = [];

  /** @type {Figure[]} Lines, segments and rays; undo takes the last one. */
  lines = [];

  /**
   * Ways from one point to another, only to look at, with their length
   * written at `labelAt` (class 71, ADR 0158).
   * @type {{ kind?: 'segment' | 'above' | 'below', name?: string, points: { x: number, y: number }[], label: string, labelAt: { x: number, y: number } }[]}
   */
  paths = [];

  /**
   * What the pupil drew, in order, so Undo knows what was last.
   * @type {('point' | 'line')[]}
   */
  history = [];

  /** @type {Point | undefined} */
  chosen = undefined;
  /** Compass: the vertex was tapped, the crossing of the arcs comes next. */
  rayStarted = false;

  /** @type {Point | undefined} The point the Move tool drags (P). */
  movable = undefined;

  /** True to only show the figure, e.g. once a question is answered. */
  locked = false;

  /** @type {Point[] | undefined} Two points to join: a ring pulses on the next one to tap. */
  guide = undefined;

  /** True while a finger is dragging P. */
  dragging = false;

  /** @type {{ x: number, y: number, vertical?: boolean } | undefined} */
  ruler = undefined;

  /** True to write the length despite the ruler: the drawing was checked. */
  showsLength = false;

  /** @type {{ x: number, y: number } | undefined} Where the finger holds the ruler, from its 0. */
  rulerHold = undefined;

  /** True if the last finger down was on the ruler: its tap puts nothing. */
  onRuler = false;

  /** @type {Point[]} The points the straightedge rests on: none, one or two. */
  resting = [];

  /** @type {Point[]} Where the straightedge lies now: it stays until two new points move it. */
  laid = [];

  /** @type {string[] | undefined} Letters to drag onto the points. */
  letters = undefined;

  /** @type {string | null} The letter tapped, waiting for a tap on a point. */
  chosenLetter = null;

  /** @type {{ chip: HTMLElement, x: number, y: number, moving: boolean } | undefined} */
  letterDrag = undefined;

  /** True once the figure is drawn: a tap only names a point. */
  namingOnly = false;

  /** True right after a letter is dropped: the click that follows is no tap. */
  dropped = false;

  /** @type {Point | undefined} The point of a line the finger is dragging. */
  pulling = undefined;

  /** True once the dragged point reached another crossing. */
  pullMoved = false;

  /** True after a point was dragged: the click that follows is no tap. */
  justPulled = false;

  /**
   * The angle of a protractor board (ADR 0165).
   * @type {{ vertex: Point, sides: [Point, Point], help?: boolean, target?: number } | ((size: { width: number, height: number }) => object) | undefined}
   */
  angle = undefined;

  /** @type {{ step: 'vertex' | 'side' | 'placed', side: 0 | 1 | null }} Where the two taps are. */
  placement = { step: 'vertex', side: null };

  /** @type {{ turn: number, zeroOn: 'outer' | 'inner' } | undefined} How the protractor lies. */
  laidProtractor = undefined;

  /** The mark of the protractor the dragged side is on, when drawing. */
  traceMark = 0;

  /** True while a finger drags the end of the side that is being drawn. */
  holdingSide = false;

  connectedCallback() {
    const tools = this.tools();
    const label = () => {
      if (this.locked) return t('board.label-figure');
      if (this.hasAttribute('goal')) return t('board.label-place');
      return t(toolTexts[this.tool].label);
    };
    // Only the points of the question: a tap may add more
    this.given = [...this.points];
    /** @type {Tool} The tool in use. */
    this.tool = tools[0];
    this.innerHTML = /* HTML */ `
      ${tools.length > 1 ? toolButtons(tools) : ''}
      ${
        // The straightedge computes its own pill; any other card gets its
        // sentence from the screen (`say`, ADR 0159)
        !this.locked &&
        (tools.includes('straightedge') ||
          this.hasAttribute('card') ||
          this.angle)
          ? '<p class="board__status" aria-live="polite"></p>'
          : ''
      }
      <svg
        class="board ${this.hasAttribute('wide') ? 'board--wide' : ''}"
        role="img"
        aria-label="${label()}"
      >
        <defs>
          <marker
            id="board-arrow"
            viewBox="0 0 10 10"
            refX="10"
            refY="5"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path class="board__arrow" d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>
        <g class="board__grid"></g>
        <g class="board__ruler"></g>
        <g class="board__protractor"></g>
        <g class="board__halos"></g>
        <g class="board__angle"></g>
        <g class="board__arcs"></g>
        <g class="board__compass"></g>
        <g class="board__straightedge"></g>
        <circle class="board__chosen" hidden />
        <circle class="board__guide" hidden />
        <g class="board__measures"></g>
        <g class="board__lines"></g>
        <g class="board__rests"></g>
        <g class="board__points"></g>
        <g class="board__mover"></g>
      </svg>
      ${this.legend()}
      ${
        this.hasAttribute('collinear') && this.locked
          ? '<p class="board__length" aria-live="polite"></p>'
          : ''
      }
      ${
        // With a ruler, the pupil reads the length: the board does not say it.
        // With letters, the points have no name to say it with
        (tools.includes('move') &&
          !this.locked &&
          !this.hasAttribute('goal')) ||
        (tools.includes('segment') &&
          !this.letters &&
          (!this.hasAttribute('ruler') || this.showsLength))
          ? `<p class="board__length ${
              tools.includes('move') ? 'board__length--measures' : ''
            }" aria-live="polite"></p>`
          : ''
      }
      ${
        // In a card the pill says it, so there is no text above the letters
        this.letters && !this.locked
          ? /* HTML */ `${
                this.hasAttribute('card')
                  ? ''
                  : `<p class="board__how">${t('board.letters-how')}</p>`
              }
              <div
                class="board__letters"
                role="group"
                aria-label="${t('board.letters')}"
              ></div>`
          : ''
      }
      ${this.hasAttribute('ruler') && !this.locked ? this.turnButton() : ''}
      ${
        this.hasAttribute('compass') &&
        this.hasAttribute('demo') &&
        !this.locked &&
        !this.compass?.rayThrough
          ? `<div class="board__compass-actions">
              <button class="button button--default-primary board__next" type="button">
                <span class="button__body">
                  ${icon('arrow-right', { className: 'button__icon' })}
                  <span class="button__label">${t('board.compass-next')}</span>
                </span>
              </button>
            </div>`
          : this.hasAttribute('compass') && !this.locked
            ? `<div class="board__compass-actions">
              <div class="board__modes" role="group" aria-label="${t('board.compass-modes')}">
                <button class="button button--secondary board__mode" type="button" data-mode="move" aria-pressed="true">
                  <span class="button__body">
                    ${icon('arrows-move', { className: 'button__icon' })}
                    <span class="button__label">${t('board.compass-move-mode')}</span>
                  </span>
                </button>
                <button class="button button--secondary board__mode" type="button" data-mode="open" aria-pressed="false">
                  <span class="button__body">
                    ${icon('ruler-2', { className: 'button__icon' })}
                    <span class="button__label">${t('board.compass-open-mode')}</span>
                  </span>
                </button>
              </div>
              <label class="board__opening" hidden>
                <span class="board__opening-label">${t('board.compass-opening')}</span>
                <input class="board__opening-slider" type="range" step="1" />
              </label>
              <button class="button button--default-primary board__draw-arc" type="button" disabled>
                <span class="button__body">
                  ${icon('pencil', { className: 'button__icon' })}
                  <span class="button__label">${t('board.compass-draw-arc')}</span>
                </span>
              </button>
              <div class="board__compass-row">
                <button class="button button--secondary board__compass-undo" type="button" disabled>
                  <span class="button__body">
                    ${icon('arrow-back-up', { className: 'button__icon' })}
                    <span class="button__label">${t('board.undo')}</span>
                  </span>
                </button>
                <button class="button button--secondary board__compass-clear" type="button" disabled>
                  <span class="button__body">
                    ${icon('eraser', { className: 'button__icon' })}
                    <span class="button__label">${t('board.compass-clear')}</span>
                  </span>
                </button>
              </div>
            </div>`
            : ''
      }
      ${
        // Nothing to undo: moving P is not undone and a figure is only looked at
        this.locked ||
        this.angle ||
        this.hasAttribute('look') ||
        (['move', 'ruler'].includes(tools.join()) && !this.hasAttribute('card'))
          ? ''
          : this.actionButtons(tools)
      }
    `;
    this.svg = this.querySelector('svg');
    // Sizes come from tokens.css, so the board and Figma agree
    this.gap = this.tokenInPixels('--board-grid-gap');
    this.touchRadius = this.tokenInPixels('--board-touch-size') / 2;
    this.pointRadius = this.tokenInPixels('--board-point-radius');
    this.tickSize = this.tokenInPixels('--board-tick-size');
    // A marker cannot take a CSS variable as its size, so it is set here
    const arrow = this.tokenInPixels('--board-arrow-size');
    const marker = this.querySelector('marker');
    marker.setAttribute('markerWidth', String(arrow));
    marker.setAttribute('markerHeight', String(arrow));
    // The compass places its drawing by the size: the card's padding has to be
    // there before measuring
    if (this.hasAttribute('compass')) this.setAttribute('card', '');
    const { width, height } = this.svg.getBoundingClientRect();
    this.size = { width, height };
    // Angles (ADR 0165): slanted sides make a grid a distraction
    if (this.hasAttribute('protractor')) this.startAngle();
    else if (this.hasAttribute('compass')) this.startCompass();
    else this.drawGrid();
    if (this.hasAttribute('ruler')) this.drawRuler();
    this.drawGuide();
    // Figures the class starts with, e.g. segment AB of a question
    this.paths.forEach((path) => this.drawPath(path));
    this.lines.forEach((figure) => this.drawFigure(figure));
    this.points.forEach((point) => this.drawPoint(point));
    // The straightedge board is a white card with its buttons inside (ADR 0157);
    // a screen can ask for the card with the `card` attribute (ADR 0159)
    if (this.querySelector('.board__status')) this.setAttribute('card', '');
    this.showStatus();
    if (this.movable) {
      // A and B: the first two points. Copies, so nothing can move them
      this.fixed = this.points.slice(0, 2).map((point) => ({ ...point }));
      this.drawMovable();
    }
    if (this.showsLength) this.showLength();
    this.svg.addEventListener('click', (event) => this.touch(event));
    this.svg.addEventListener('pointerdown', (event) => this.startDrag(event));
    this.svg.addEventListener('pointermove', (event) => this.drag(event));
    this.svg.addEventListener('pointerup', (event) => this.endDrag(event));
    this.svg.addEventListener('pointercancel', () => this.endDrag());
    // Only on the ruler the page must not scroll. CSS `touch-action` does not
    // work on shapes inside an SVG, so the scroll is stopped here
    this.svg.addEventListener(
      'touchstart',
      (event) => {
        const finger = this.fingerAt(event.touches[0]);
        if (
          this.isOnRuler(finger) ||
          this.pointToPull(finger) ||
          this.isOnDraggedSide(finger)
        ) {
          event.preventDefault();
        }
      },
      { passive: false },
    );
    this.markTool();
    this.querySelector('.board__undo')?.addEventListener('click', () =>
      this.undo(),
    );
    this.listenLetters();
    this.listenCompass();
    this.querySelector('.board__next')?.addEventListener('click', () =>
      this.playCompassStep(),
    );
    this.querySelector('.board__compass-undo')?.addEventListener('click', () =>
      this.undoCompass(),
    );
    this.querySelector('.board__compass-clear')?.addEventListener('click', () =>
      this.clearCompass(),
    );
    this.querySelector('.board__turn')?.addEventListener('click', () => {
      this.moveRuler(turnRuler(this.ruler));
    });
    // One main button that changes (ADR 0159): it draws, then it checks
    this.querySelector('.board__main')?.addEventListener('click', (event) => {
      const { action } = /** @type {HTMLElement} */ (event.currentTarget)
        .dataset;
      if (action === 'check') {
        this.dispatchEvent(new CustomEvent('board-check'));
      } else {
        this.drawAlongStraightedge();
      }
    });
    // A tool button was pressed
    this.addEventListener('change', (event) => {
      const input = /** @type {HTMLInputElement} */ (event.target);
      this.changeTool(/** @type {Tool} */ (input.value));
    });
  }

  /**
   * The tools the class uses, from the `tools` attribute.
   * @returns {Tool[]} e.g. `['point', 'line']`.
   */
  tools() {
    const names = (this.getAttribute('tools') ?? 'point').split(' ');
    return /** @type {Tool[]} */ (names.filter((name) => name in toolTexts));
  }

  /**
   * Starts using another tool. A point chosen for a line is let go, so a
   * half-made line never waits behind another tool.
   * @param {Tool} tool - The new tool.
   */
  changeTool(tool) {
    this.tool = tool;
    this.chosen = undefined;
    this.markChosen();
    this.svg.setAttribute('aria-label', t(toolTexts[tool].label));
    this.markTool();
    this.showLength();
  }

  /**
   * Only the Move tool turns off the browser's own scrolling on the board:
   * otherwise the page would scroll while the finger drags P.
   */
  markTool() {
    this.svg.classList.toggle(
      'board--moving',
      this.tool === 'move' && !this.locked,
    );
  }

  /**
   * Where the finger touched, measured from the corner of the board.
   * @param {MouseEvent | Touch} event - The tap, the drag or the finger.
   * @returns {{ x: number, y: number }} The position, in px.
   */
  fingerAt(event) {
    const corner = this.svg.getBoundingClientRect();
    return { x: event.clientX - corner.left, y: event.clientY - corner.top };
  }

  /**
   * Reads a size variable, e.g. `'--board-grid-gap'` → `32`.
   * @param {string} name - The CSS variable.
   * @returns {number} Its value, in px.
   */
  tokenInPixels(name) {
    return parseFloat(getComputedStyle(this).getPropertyValue(name));
  }

  /**
   * One line for each crossing where a point can land: from one square in to
   * the last crossing that `snapToGrid` allows.
   */
  drawGrid() {
    const grid = this.querySelector('.board__grid');
    const { width, height } = this.size;
    const first = snapToGrid({ x: 0, y: 0 }, this.gap, this.size);
    const last = snapToGrid({ x: width, y: height }, this.gap, this.size);
    for (let x = first.x; x <= last.x; x += this.gap) {
      grid.append(svgElement('line', { x1: x, y1: 0, x2: x, y2: height }));
    }
    for (let y = first.y; y <= last.y; y += this.gap) {
      grid.append(svgElement('line', { x1: 0, y1: y, x2: width, y2: y }));
    }
  }

  /**
   * The angle of a protractor board (ADR 0165). To measure, the pupil taps the
   * vertex and then a side; to draw, the protractor is already on the first
   * side.
   */
  startAngle() {
    if (!this.angle) return;
    // The positions may depend on the size the board really has
    if (typeof this.angle === 'function') this.angle = this.angle(this.size);
    this.radius = protractorRadius(this.size.width);
    const { vertex, sides, target } = this.angle;
    if (target !== undefined) {
      this.placement = { step: 'placed', side: 0 };
      this.laidProtractor = this.protractorOn(0);
      // Only the first time: put back on the page, what was drawn stays
      this.traceMark ??= markUnderFinger(
        vertex,
        this.laidProtractor.turn,
        sides[1],
      );
      this.glideProtractor();
    }
    this.drawAngle();
  }

  /**
   * How the protractor lies when the pupil taps this side: its 0 on it, and
   * its half circle on the side of the other one.
   * @param {0 | 1} tapped - Which side.
   */
  protractorOn(tapped) {
    const { vertex, sides } = this.angle;
    const side = sides[tapped];
    const other = sides[1 - tapped];
    return {
      turn: protractorTurn(vertex, side, other),
      zeroOn: scaleToRead(vertex, side, other),
    };
  }

  /**
   * Draws the protractor at the vertex. The first time it comes up from below
   * the vertex, already turned, and glides into place (a CSS transform, like
   * the straightedge); after that it only moves.
   */
  glideProtractor() {
    const { vertex, help = false } = this.angle;
    const layer = this.querySelector('.board__protractor');
    const { turn, zeroOn } = this.laidProtractor;
    const isFirst = layer.style.transform === '';
    if (isFirst) {
      layer.style.transition = 'none';
      layer.style.transform = `translate(${vertex.x}px, ${vertex.y + this.radius}px) rotate(${-turn}deg)`;
      layer.getBoundingClientRect(); // makes the browser place it now
      layer.style.transition = '';
    }
    drawProtractor(layer, {
      vertex,
      radius: this.radius,
      turn,
      zeroOn,
      help,
    });
  }

  /**
   * Where the two sides end. Before the protractor lies on them, they go all
   * the way; after, they go a little past the rim of the protractor, so the
   * pupil sees where they meet the scale and the dot does not cover it.
   * @returns {Point[]}
   */
  sideEnds() {
    const { vertex, sides } = this.angle;
    if (this.placement.step !== 'placed') return sides;
    // A little past the rim, so the dot at the end does not cover the scale
    const reach = this.radius + 6;
    const ends = sides.map((end) => {
      const length = Math.hypot(end.x - vertex.x, end.y - vertex.y);
      return {
        ...end,
        x: vertex.x + ((end.x - vertex.x) * reach) / length,
        y: vertex.y + ((end.y - vertex.y) * reach) / length,
      };
    });
    if (this.angle.target !== undefined) {
      // The side being drawn goes where the finger put it
      Object.assign(
        ends[1],
        pointAtMark(vertex, this.laidProtractor.turn, this.traceMark, reach),
      );
    }
    return ends;
  }

  /**
   * The compass board (class 77, ADR 0165): the angle's sides and a compass
   * worked with buttons: «Mover» (tap Q or a cut to put the needle there),
   * «Abrir» (a slider sets the opening) and «Trazar arco». Needs `angle`
   * ({ vertex, sides }) as the protractor board does.
   */
  startCompass() {
    if (!this.angle) return;
    if (typeof this.angle === 'function') this.angle = this.angle(this.size);
    // The screen may put this same board back on the page (a new step): what
    // the pupil did stays, only the drawing is made again
    if (!this.compass) {
      // It starts away from the angle, in the free corner, open a little and
      // high enough for its legs to fit on the board
      const { width, height } = this.size;
      /** The pure state of the compass (`progress/js/compass.js`). */
      this.compass = newCompass(
        this.angle.compassAt ?? { x: width * 0.72, y: height * 0.72 },
        60,
        0,
      );
      /** The compass before each change, so «Deshacer» can go back. */
      this.compassHistory = [];
      /** What the finger does on the board: `move` the needle or choose the opening (`open`). */
      this.compassMode = 'move';
      /** The compass before the slider began to move, for «Deshacer». */
      this.beforeOpening = null;
    }
    const slider = this.querySelector('.board__opening-slider');
    if (slider) {
      slider.min = String(smallestOpening);
      slider.max = String(this.biggestOpening());
    }
    this.drawAngle();
    this.drawCompassBoard();
  }

  /**
   * The most the compass can open: a little under the sides, so the arcs cut
   * them.
   * @returns {number}
   */
  biggestOpening() {
    const { vertex, sides } = this.angle;
    const side = Math.hypot(sides[0].x - vertex.x, sides[0].y - vertex.y);
    const widest = Math.min(this.size.width * 0.6, side * 0.95);
    // On a line the cuts are two radii apart: a wider first arc would leave
    // no room to open more for the arcs of A and B
    const { needle } = this.compass;
    const onVertex = Math.hypot(needle.x - vertex.x, needle.y - vertex.y) < 1;
    return Math.round(
      this.angle.line && onVertex ? Math.min(widest, side * 0.6) : widest,
    );
  }

  /** The buttons and the slider of the compass. */
  listenCompass() {
    for (const button of this.querySelectorAll('.board__mode')) {
      button.addEventListener('click', () =>
        this.setCompassMode(/** @type {HTMLElement} */ (button).dataset.mode),
      );
    }
    const slider = this.querySelector('.board__opening-slider');
    // Moving: the compass opens at once; letting go is one step to undo
    slider?.addEventListener('input', () => {
      this.beforeOpening ??= this.compass;
      this.compass = setOpening(
        this.compass,
        Number(slider.value),
        this.biggestOpening(),
      );
      this.drawCompassBoard();
    });
    slider?.addEventListener('change', () => {
      if (this.beforeOpening && this.beforeOpening !== this.compass) {
        this.compassHistory.push(this.beforeOpening);
        this.dispatchEvent(new CustomEvent('board-change'));
      }
      this.beforeOpening = null;
      this.drawCompassBoard();
    });
    this.querySelector('.board__draw-arc')?.addEventListener('click', () =>
      this.drawArc(),
    );
  }

  /**
   * «Mover» or «Abrir».
   * @param {string} mode
   */
  setCompassMode(mode) {
    this.compassMode = mode;
    this.drawCompassBoard();
  }

  /**
   * The points the needle can rest on: the vertex and the cuts of the arcs.
   * @returns {Point[]}
   */
  compassSpots() {
    const { vertex, sides } = this.angle;
    return [vertex, ...cutsOfArcs(this.compass.arcs, vertex, sides)];
  }

  /**
   * Runs `frame` over `duration` ms with a number from 0 to 1. With «reduce
   * motion» on the phone it jumps to the end at once.
   * @param {number} duration - In ms.
   * @param {(progress: number) => void} frame
   * @returns {Promise<void>} Resolves when it is over.
   */
  animate(duration, frame) {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    return new Promise((resolve) => {
      if (reduced) {
        frame(1);
        resolve();
        return;
      }
      const begin = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - begin) / duration);
        frame(progress);
        if (progress < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  /**
   * A tap in «Mover»: the compass glides to the point near the finger (the
   * vertex or a cut). Then the pupil chooses the opening.
   * @param {Point} finger
   * @param {boolean} [isDemo] - The move comes from «Siguiente».
   */
  async touchCompass(finger, isDemo = false) {
    // In the demo (level 1) only «Siguiente» moves the compass
    if (this.busy || (this.hasAttribute('demo') && !isDemo)) return;
    // The arcs are done: a tap says where the bisector goes
    if (this.arcsAreDone()) {
      // The ray goes in two taps, as with the ray tool: the vertex, then the
      // point where the arcs cross
      const apex = this.arcsApex();
      if (!this.rayStarted) {
        if (pointNear([this.angle.vertex], finger, this.touchRadius)) {
          this.rayStarted = true;
          this.drawCompassBoard();
        }
      } else if (apex && pointNear([apex], finger, this.touchRadius)) {
        this.drawRayThrough(apex);
      }
      return;
    }
    if (this.compassMode !== 'move') return;
    const spot = pointNear(this.compassSpots(), finger, this.touchRadius);
    if (!spot) return;
    const start = this.compass;
    const target = this.needleOn(spot);
    this.compassHistory.push(start);
    this.busy = true;
    // Slow at the start and at the end, like a hand
    const ease = (p) => p * p * (3 - 2 * p);
    // The hinge side the compass will have at the end, so it does not jump
    const turn = this.restingHingeTurn(
      target.needle,
      pencilTip(target.needle, target.opening, target.direction),
    );
    await this.animate(700, (progress) =>
      this.drawCompassBoard({
        ...glideCompass(start, target, ease(progress)),
        turn,
      }),
    );
    this.busy = false;
    this.compass = target;
    this.compassMode = 'open';
    this.dispatchEvent(new CustomEvent('board-change'));
    this.drawCompassBoard();
  }

  /**
   * The compass with its needle moved to a point.
   * @param {Point} spot
   */
  needleOn(spot) {
    const { vertex, sides } = this.angle;
    return placeNeedle(this.compass, spot, vertex, sides);
  }

  /**
   * «Trazar arco»: the pencil goes to the start of the arc and turns, and the
   * arc is drawn as it passes. Then the needle waits to be moved.
   */
  async drawArc() {
    if (this.busy || !this.canDraw() || this.openingIsTooSmall()) return;
    const start = this.compass;
    const arc = this.nextArc();
    this.compassHistory.push(start);
    this.busy = true;
    // The hinge side the compass will have at the end, so it does not jump
    const turn = this.restingHingeTurn(
      start.needle,
      pencilTip(start.needle, start.opening, arc.to),
    );
    const ease = (p) => p * p * (3 - 2 * p);
    const bigTurn = (angle) => Math.abs(turnBetween(0, angle, 1)) / Math.PI;
    // 1. The pencil turns to the start of the arc, in the air: the bigger the
    //    turn, the longer it takes (so it never looks like a flick)
    const toStart = turnBetween(start.direction, arc.from, 1);
    await this.animate(400 + 500 * bigTurn(toStart), (progress) =>
      this.drawCompassBoard({
        direction: start.direction + toStart * ease(progress),
        turn,
      }),
    );
    // 2. It touches the paper and turns along the arc, drawing it
    await this.animate(900 + 500 * bigTurn(arc.to - arc.from), (progress) => {
      const { direction, arc: growing } = arcGrowth(arc, ease(progress));
      this.drawCompassBoard({ direction, growing, turn });
    });
    this.busy = false;
    this.compass = addArc(start, arc);
    this.compassMode = this.restingMode();
    this.dispatchEvent(new CustomEvent('board-change'));
    this.drawCompassBoard();
  }

  /**
   * Whether «Trazar arco» can work where the needle is. A board with another
   * construction (mediatrix-board.js) has its own rule.
   * @returns {boolean}
   */
  canDraw() {
    const { vertex, sides } = this.angle;
    return canDrawArc(this.compass, vertex, sides);
  }

  /** The arc «Trazar arco» draws now. */
  nextArc() {
    const { vertex, sides } = this.angle;
    return autoArc(this.compass, vertex, sides);
  }

  /**
   * «Mover» if the needle has to go somewhere, «Abrir» if it is already on the
   * next point.
   * @returns {'move' | 'open'}
   */
  restingMode() {
    const { vertex, sides } = this.angle;
    const next = nextSpot(this.compass.arcs, vertex, sides);
    const { needle } = this.compass;
    const there = next && Math.hypot(next.x - needle.x, next.y - needle.y) < 1;
    return there ? 'open' : 'move';
  }

  /**
   * The three arcs of the construction are drawn: the one on the vertex and
   * the two on its cuts.
   * @returns {boolean}
   */
  arcsAreDone() {
    const { vertex, sides } = this.angle;
    const { arcs } = this.compass;
    return arcs.length >= 3 && nextSpot(arcs, vertex, sides) === null;
  }

  /**
   * Where the arcs of A and B cross: the point the bisector goes through.
   * @returns {Point | null} `null` until the three arcs are drawn.
   */
  arcsApex() {
    if (!this.arcsAreDone()) return null;
    const { vertex, sides } = this.angle;
    const { arcs } = this.compass;
    return bisectorApex(vertex, sides, arcs[0].opening, arcs[1].opening);
  }

  /**
   * The ray from the vertex through the finger: the pupil's bisector. Each tap
   * draws it again; «Deshacer» takes it away.
   * @param {Point} through
   */
  drawRayThrough(through) {
    this.rayStarted = false;
    this.compassHistory.push(this.compass);
    this.compass = { ...this.compass, rayThrough: through };
    this.drawCompassBoard();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * What the pupil drew, to check with `checkBisector`: the angle, the opening
   * of the arc on the vertex and of the arcs that cross, and the ray.
   * @returns {{ vertex: Point, sides: [Point, Point], opening: number, crossOpening: number, through: Point } | undefined}
   *   `undefined` until the ray is drawn.
   */
  get drawnConstruction() {
    const { rayThrough, arcs } = this.compass ?? {};
    if (!rayThrough) return undefined;
    return {
      vertex: this.angle.vertex,
      sides: this.angle.sides,
      opening: arcs[0].opening,
      crossOpening: arcs[1].opening,
      through: rayThrough,
    };
  }

  /**
   * «Siguiente» of the demo (level 1): one move of the construction each
   * time: the needle goes to a point, the arc is drawn, and at the end the
   * ray. It uses the same moves the pupil makes.
   */
  async playCompassStep() {
    if (this.busy || this.compass.rayThrough) return;
    const { vertex, sides } = this.angle;
    const { arcs, needle } = this.compass;
    const next = nextSpot(arcs, vertex, sides);
    if (next === null) {
      const apex = bisectorApex(
        vertex,
        sides,
        arcs[0].opening,
        arcs[1].opening,
      );
      if (apex) this.drawRayThrough(apex);
      return;
    }
    const there = Math.hypot(next.x - needle.x, next.y - needle.y) < 1;
    if (!there) {
      this.compassMode = 'move';
      await this.touchCompass(next, true);
      return;
    }
    // The first arc needs an opening that cuts both sides; the rest keep it
    if (arcs.length === 0) {
      const { vertex: centre, sides: ends } = this.angle;
      const side = Math.hypot(ends[0].x - centre.x, ends[0].y - centre.y);
      this.compass = setOpening(
        this.compass,
        side * 0.5,
        this.biggestOpening(),
      );
    }
    // The second and third arcs: a wide angle puts A and B far apart, so the
    // compass opens more
    if (arcs.length === 1) {
      this.compass = setOpening(
        this.compass,
        Math.max(arcs[0].opening, this.crossMinimum()),
        this.biggestOpening(),
      );
    }
    await this.drawArc();
  }

  /** «Limpiar»: the arcs are erased; the compass stays where it is. */
  clearCompass() {
    if (this.busy) return;
    this.rayStarted = false;
    this.compassHistory.push(this.compass);
    this.compass = { ...this.compass, arcs: [], rayThrough: undefined };
    this.compassMode = this.restingMode();
    this.drawCompassBoard();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /** «Deshacer»: the compass goes back to how it was before the last change. */
  undoCompass() {
    const before = this.compassHistory.pop();
    if (this.busy || !before) return;
    this.rayStarted = false;
    this.compass = before;
    this.compassMode = this.restingMode();
    this.drawCompassBoard();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * The side of the hinge when the compass is at rest (see `hingeTurn`).
   * @param {Point} [needle]
   * @param {Point} [pencil]
   * @returns {1 | -1}
   */
  restingHingeTurn(needle = this.compass.needle, pencil = undefined) {
    const { vertex, sides } = this.angle;
    const { opening, direction } = this.compass;
    const foot = pencil ?? pencilTip(needle, opening, direction);
    const legLength = Math.max(opening * 0.75, 75);
    const side = compassHingeSide(needle, foot, legLength, vertex, sides);
    return hingeTurn(needle, foot, legLength, side);
  }

  /**
   * The compass, its arcs, the buttons and the pill, as they are now.
   * @param {object} [moving] - While an animation runs: where the compass is
   *   on its way (`needle`, `direction`) and the arc being drawn (`growing`).
   * @param {Point} [moving.needle]
   * @param {number} [moving.direction]
   * @param {1 | -1} [moving.turn] - The side of the hinge, kept while it moves.
   * @param {object | null} [moving.growing]
   */
  drawCompassBoard(moving = {}) {
    const { opening, arcs } = this.compass;
    const needle = moving.needle ?? this.compass.needle;
    const direction = moving.direction ?? this.compass.direction;
    const pencil = pencilTip(needle, opening, direction);
    // The legs grow a little with the opening, so the hinge stays on the board
    const legLength = Math.max(opening * 0.75, 75);
    // While it moves, the hinge keeps its side; at rest it goes where it
    // covers the sides of the angle the least
    const hinge = compassHingeTurned(
      needle,
      pencil,
      legLength,
      moving.turn ?? this.restingHingeTurn(needle, pencil),
    );
    const choosing = this.compassMode === 'open' && !this.busy;
    const canDraw = this.canDraw();
    // While the opening is chosen, a faint arc shows what «Trazar arco» draws
    const ghost = choosing && canDraw ? this.nextArc() : null;
    const layer = this.querySelector('.board__arcs');
    drawArcs(layer, moving.growing ? [...arcs, moving.growing] : arcs, ghost);
    this.drawCuts();
    this.drawBisector();
    drawCompass(this.querySelector('.board__compass'), {
      needle,
      pencil,
      hinge,
      showOpening: choosing,
    });
    // With the arcs done the compass has finished: it does not cover the
    // drawing while the ray is drawn
    if (this.compass.rayThrough || this.arcsAreDone()) {
      this.querySelector('.board__compass').replaceChildren();
    }
    if (this.compass.rayThrough) {
      this.querySelector('.board__next')
        ?.closest('.board__compass-actions')
        ?.remove();
    }
    // The buttons: none works while the compass is moving
    for (const button of this.querySelectorAll('.board__mode')) {
      const pressed =
        /** @type {HTMLElement} */ (button).dataset.mode === this.compassMode;
      button.setAttribute('aria-pressed', String(pressed));
      /** @type {HTMLButtonElement} */ (button).disabled = this.busy;
    }
    const label = this.querySelector('.board__opening');
    if (label) label.hidden = !choosing;
    const slider = this.querySelector('.board__opening-slider');
    if (slider) {
      // The limit changes with where the needle is (see `biggestOpening`)
      slider.max = String(this.biggestOpening());
      slider.value = String(Math.round(opening));
    }
    // The opening is too small: what opens the compass calls the eye. The
    // slider if it shows; if not, «Abrir»
    const mustOpen =
      !this.busy && !this.compass.rayThrough && this.openingIsTooSmall();
    label?.classList.toggle('board__must-open', mustOpen && choosing);
    this.querySelector('.board__mode[data-mode="open"]')?.classList.toggle(
      'board__must-open',
      mustOpen && !choosing,
    );
    const draw = this.querySelector('.board__draw-arc');
    if (draw) {
      draw.disabled = this.busy || !canDraw || this.openingIsTooSmall();
      // It is the moment to press it: the compass is set and the opening is chosen
      draw.classList.toggle(
        'board__draw-arc--pulse',
        choosing && !draw.disabled,
      );
    }
    const undo = this.querySelector('.board__compass-undo');
    if (undo) undo.disabled = this.busy || this.compassHistory.length === 0;
    const clear = this.querySelector('.board__compass-clear');
    if (clear) clear.disabled = this.busy || arcs.length === 0;
    this.showStatus();
  }

  /**
   * The smallest opening for the arcs of A and B, once the first arc is drawn.
   * @returns {number} 0 before the first arc.
   */
  crossMinimum() {
    const { vertex, sides } = this.angle;
    const [a, b] = cutsOfArcs(this.compass.arcs, vertex, sides);
    return b ? smallestCrossOpening(a, b, this.biggestOpening()) : 0;
  }

  /**
   * The needle is on a cut and the opening is under the minimum for its arc.
   * @returns {boolean}
   */
  openingIsTooSmall() {
    const { vertex } = this.angle;
    const { opening, needle } = this.compass;
    const onVertex = Math.hypot(needle.x - vertex.x, needle.y - vertex.y) < 1;
    if (onVertex || this.arcsAreDone()) return false;
    // Half a px of margin: the slider gives whole numbers
    return opening < this.crossMinimum() - 0.5;
  }

  /** The ray the pupil drew from the vertex, to the edge of the board. */
  drawBisector() {
    const { rayThrough } = this.compass;
    if (!rayThrough) return;
    const { vertex } = this.angle;
    let { start, end } = rayAcrossBoard(vertex, rayThrough, this.size);
    // The perpendicular is a line: it goes on below F too
    if (this.angle.line) {
      const behind = {
        x: 2 * vertex.x - rayThrough.x,
        y: 2 * vertex.y - rayThrough.y,
      };
      start = rayAcrossBoard(vertex, behind, this.size).end;
    }
    const ray = svgElement('line', {
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
    });
    ray.classList.add('board__line', 'board__line--bisector');
    this.querySelector('.board__arcs').append(ray);
    if (this.angle.line) this.drawRightAngle(rayThrough);
  }

  /**
   * The little square at F that marks a right angle (class 78), between line m
   * and the perpendicular, with the name of the new line.
   * @param {Point} through - A point of the perpendicular, above F.
   */
  drawRightAngle(through) {
    const { vertex, sides } = this.angle;
    const side = 14;
    const step = (to) => {
      const length = Math.hypot(to.x - vertex.x, to.y - vertex.y);
      return {
        x: ((to.x - vertex.x) * side) / length,
        y: ((to.y - vertex.y) * side) / length,
      };
    };
    const along = step(sides[1]);
    const up = step(through);
    const square = svgElement('path', {
      d: `M ${vertex.x + along.x} ${vertex.y + along.y} l ${up.x} ${up.y} l ${-along.x} ${-along.y}`,
    });
    square.classList.add('board__right-angle');
    // Past the crossing, so the letter does not cover it
    const name = svgElement('text', {
      x: vertex.x + (through.x - vertex.x) * 1.3,
      y: vertex.y + (through.y - vertex.y) * 1.3,
      dx: this.pointRadius,
    });
    name.classList.add('board__letter');
    name.textContent = 'n';
    this.querySelector('.board__arcs').append(square, name);
  }

  /**
   * The two points where the first arc cut the sides get the names A and B,
   * so the pupil can say where the needle goes.
   */
  drawCuts() {
    const { vertex, sides } = this.angle;
    const first = this.compass.arcs.find(
      (arc) => Math.hypot(arc.centre.x - vertex.x, arc.centre.y - vertex.y) < 1,
    );
    if (!first) return;
    const names = ['A', 'B'];
    cutsOfArcs([first], vertex, sides).forEach((cut, i) =>
      this.drawPoint({ ...cut, name: names[i] }, '.board__arcs'),
    );
    // The arcs of A and B cross: a point appears there to tap
    const apex = this.arcsApex();
    if (apex) this.drawPoint({ ...apex }, '.board__arcs');
  }

  /** What the pupil does next, in the pill above the board. */
  showCompassStatus() {
    const { vertex, sides, help } = this.angle;
    const { needle, arcs, rayThrough } = this.compass;
    const onVertex = Math.hypot(needle.x - vertex.x, needle.y - vertex.y) < 1;
    const cuts = cutsOfArcs(arcs, vertex, sides);
    const next = nextSpot(arcs, vertex, sides);
    const isNext = (point) =>
      next && Math.hypot(next.x - point.x, next.y - point.y) < 1;
    let state = 'idle';
    let iconName = 'hand-finger';
    // Each step has its own hint: it changes as the construction goes on
    let sentence = t('board.compass-place').replace(
      '{name}',
      vertex.name ?? '',
    );
    if (rayThrough) {
      state = 'done';
      iconName = 'circle-check';
      sentence = t(
        this.angle.line
          ? 'board.compass-perpendicular-drawn'
          : 'board.compass-ray-drawn',
      );
    } else if (this.arcsAreDone()) {
      const kind = this.angle.line ? 'perpendicular' : 'ray';
      sentence = this.rayStarted
        ? t(`board.compass-${kind}`)
        : t(`board.compass-${kind}-start`).replace('{name}', vertex.name ?? '');
    } else if (cuts.length > 0) {
      state = 'done';
      iconName = 'circle-check';
      const name = ['A', 'B'][cuts.findIndex(isNext)];
      sentence = t('board.compass-drawn').replace('{name}', name);
    } else if (onVertex) {
      sentence = t('board.compass-set');
    }
    // The arcs from A and B would not cross: the opening is too small
    if (cuts.length > 0 && !rayThrough && this.openingIsTooSmall()) {
      state = 'warn';
      iconName = 'arrows-maximize';
      sentence = t('board.compass-open-more');
    }
    if (this.hasAttribute('demo')) {
      sentence = rayThrough
        ? t(
            this.angle.line
              ? 'board.compass-perpendicular-drawn'
              : 'board.compass-ray-drawn',
          )
        : t('board.compass-watch');
    }
    // Without help (level 3) the pill is empty: only the task is left. The
    // warning stays: without it the pupil cannot know why it does not draw
    this.querySelector('.board__status').hidden =
      help === false && state !== 'warn';
    if (help === false) {
      if (state === 'warn') this.say(state, iconName, sentence);
      this.querySelector('.board__halos').replaceChildren();
      return;
    }
    this.say(state, iconName, sentence);
    // In «Mover»: a halo on the places the needle can go; the next one pulses
    const halos =
      this.compassMode === 'move' && !this.busy
        ? this.compassSpots().map((point) => {
            const halo = this.markPlace(point, 'board__halo');
            if (isNext(point)) halo.classList.add('board__halo--pulse');
            return halo;
          })
        : [];
    // With the three arcs drawn, the crossing pulses: that is where to tap
    // Two taps: first the vertex, then the crossing; the one to tap pulses
    const apex = this.arcsApex();
    if (apex && !rayThrough && !this.busy) {
      const vertexHalo = this.markPlace(vertex, 'board__halo');
      const apexHalo = this.markPlace(apex, 'board__halo');
      (this.rayStarted ? apexHalo : vertexHalo).classList.add(
        'board__halo--pulse',
      );
      halos.push(vertexHalo);
      if (this.rayStarted) halos.push(apexHalo);
    }
    this.querySelector('.board__halos').replaceChildren(...halos);
  }

  /** The vertex and the two sides, as they are now. */
  drawAngle() {
    const layer = this.querySelector('.board__angle');
    layer.replaceChildren();
    const { vertex, line } = this.angle;
    // A line runs edge to edge; the sides of an angle stop at their ends
    const ends = line
      ? this.angle.sides.map(
          (side) => rayAcrossBoard(vertex, side, this.size).end,
        )
      : this.sideEnds();
    for (const end of ends) {
      const side = svgElement('line', {
        x1: vertex.x,
        y1: vertex.y,
        x2: end.x,
        y2: end.y,
      });
      side.classList.add('board__line');
      layer.append(side);
    }
    // The dragged end gets the pale halo: it can be grabbed
    if (this.angle.target !== undefined) {
      const halo = svgElement('circle', { cx: ends[1].x, cy: ends[1].y });
      halo.classList.add('board__halo');
      layer.append(halo);
    }
    // On a line, F's letter goes below: the perpendicular crosses above it
    const points = line ? [{ ...vertex, name: '' }] : [vertex, ...ends];
    points.forEach((point) => this.drawPoint(point, '.board__angle'));
    if (line) {
      this.drawBaseName();
      this.drawPointName();
    }
    this.showStatus();
  }

  /**
   * The letter of F (class 78), below it and on the side the perpendicular
   * does not take: it leans with line m, the right end up or down.
   */
  drawPointName() {
    const { vertex, sides } = this.angle;
    const goesUp = sides[1].y <= vertex.y;
    const name = svgElement('text', {
      x: vertex.x,
      y: vertex.y,
      dx: this.pointRadius * (goesUp ? -3 : 1),
      dy: this.pointRadius * 4,
    });
    name.classList.add('board__letter');
    name.textContent = vertex.name;
    this.querySelector('.board__angle').append(name);
  }

  /** The letter of line m, under its right end (class 78). */
  drawBaseName() {
    const { vertex, sides } = this.angle;
    const name = svgElement('text', {
      // Never past the right edge of the board
      x: Math.min(
        vertex.x + (sides[1].x - vertex.x) * 0.9,
        this.size.width - this.pointRadius * 4,
      ),
      y: vertex.y + (sides[1].y - vertex.y) * 0.9,
      dy: this.pointRadius * 4,
    });
    name.classList.add('board__letter');
    name.textContent = 'm';
    this.querySelector('.board__angle').append(name);
  }

  /** What the pupil does next, in the pill above the board. */
  showAngleStatus() {
    const { vertex, sides, target } = this.angle;
    const { step } = this.placement;
    const lines = {
      vertex: ['hand-finger', t('board.angle-vertex')],
      side: ['hand-finger', t('board.angle-side')],
      placed: ['pencil', t('board.angle-measure')],
    };
    if (target !== undefined) {
      lines.placed = [
        'hand-finger',
        t('board.angle-draw').replace('{degrees}', String(target)),
      ];
    }
    this.say(step === 'placed' ? 'done' : 'idle', ...lines[step]);
    // A halo on what can be tapped: the vertex first, then the two sides
    const marked = { vertex: [vertex], side: sides, placed: [] }[step];
    const ring = step === 'side' ? [vertex] : [];
    this.querySelector('.board__rests').replaceChildren(
      ...marked.map((point) => this.markPlace(point, 'board__halo')),
      ...ring.map((point) => this.markPlace(point, 'board__rest')),
    );
  }

  /**
   * A circle on a point of the angle.
   * @param {Point} point
   * @param {string} className - `board__halo` or `board__rest`.
   */
  markPlace(point, className) {
    const circle = svgElement('circle', { cx: point.x, cy: point.y });
    circle.classList.add(className);
    return circle;
  }

  /**
   * A tap on an angle board: the vertex, then a side. Anything else does
   * nothing: the board waits for the next one.
   * @param {{ x: number, y: number }} finger - Where the finger touched.
   */
  touchAngle(finger) {
    const { vertex, sides } = this.angle;
    const touched = touchedPart(finger, vertex, sides, this.touchRadius);
    const next = placementAfterTap(this.placement, touched);
    if (next === this.placement) return;
    this.placement = next;
    if (next.step === 'placed') {
      this.laidProtractor = this.protractorOn(next.side);
      this.glideProtractor();
    }
    this.drawAngle();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * Once the protractor lies on a side: the sentence for a pupil who read the
   * other row. It names where the 0 is and on which side (ADR 0165). The
   * screen asks for it when `angleMistake` finds `wrong-scale`.
   */
  showScaleHint() {
    if (this.placement.step !== 'placed') return;
    const { vertex, sides } = this.angle;
    const side = sides[this.placement.side];
    const where = t(`board.angle-where-${zeroDirection(vertex, side)}`);
    this.say(
      'hint',
      'bulb',
      t('board.angle-zero')
        .replace('{where}', where)
        .replace('{side}', `${vertex.name}${side.name}`),
    );
  }

  /**
   * The degrees the pupil has dragged the second side to, to compare with the
   * target. Only when drawing.
   * @returns {number | undefined}
   */
  get tracedDegrees() {
    if (this.angle?.target === undefined) return undefined;
    return readingAtMark(this.traceMark, this.laidProtractor.zeroOn);
  }

  /**
   * A tap: what it does depends on the tool.
   * @param {MouseEvent} event - The tap.
   */
  touch(event) {
    // The Move and Ruler tools work with drags, not taps
    const onlyDrags = this.tool === 'move' || this.tool === 'ruler';
    // The click that ends a drag of a point is not a tap
    if (this.justPulled) {
      this.justPulled = false;
      return;
    }
    if (this.locked || this.onRuler || onlyDrags) return;
    const finger = this.fingerAt(event);
    const touched = pointNear(this.points, finger, this.touchRadius);
    // A letter was tapped: a tap on a point names it
    if (this.chosenLetter) {
      const named = this.pointToName(finger);
      if (named) {
        this.nameAt(this.points.indexOf(named), this.chosenLetter);
        return;
      }
    }
    if (this.namingOnly) return;
    if (this.compass) {
      this.touchCompass(finger);
      return;
    }
    if (this.angle) {
      this.touchAngle(finger);
      return;
    }
    if (this.tool === 'straightedge') {
      this.resting = restRuler(this.resting, touched);
      this.placeStraightedge();
    } else if (this.tool === 'point') {
      if (!touched) this.addPoint(finger);
    } else this.touchForPair(touched ?? this.pointFor(finger));
  }

  /**
   * The point of a tap on an empty place with a tool of two taps: a new one,
   * so two taps anywhere draw the figure.
   * @param {{ x: number, y: number }} finger - Where the finger touched.
   * @returns {Point} The new point, or the one already on that crossing (at
   *   the edge of the board it may be farther than a touch circle).
   */
  pointFor(finger) {
    const { x, y } = snapToGrid(finger, this.gap, this.size);
    return (
      this.points.find((point) => point.x === x && point.y === y) ??
      this.addPoint(finger)
    );
  }

  /**
   * Line, Segment or Ray tool: the first point is chosen, the second one
   * draws the figure.
   * @param {Point | undefined} touched - The point tapped, if any.
   */
  touchForPair(touched) {
    const { chosen, pair } = tapForPair(this.chosen, touched);
    this.chosen = chosen;
    this.markChosen();
    // The screen may say what to tap next (the ray steps)
    this.dispatchEvent(new CustomEvent('board-choose'));
    if (pair) {
      const figure = {
        kind: /** @type {Figure['kind']} */ (this.tool),
        points: pair,
        ...(this.tool === 'line' && {
          name: nextLineName(this.lines.map((line) => line.name)),
        }),
      };
      this.lines.push(figure);
      this.history.push('line');
      this.drawFigure(figure);
      this.enableUndo();
      this.showLength();
    }
  }

  /**
   * «Trazar recta»: the line ℓ along the edge of the straightedge. The ruler
   * is lifted, as the hand lifts it once the pencil has drawn.
   */
  drawAlongStraightedge() {
    const figure = {
      kind: /** @type {const} */ ('line'),
      points: /** @type {[Point, Point]} */ (this.laid),
      name: nextLineName(this.lines.map((line) => line.name)),
    };
    this.lines.push(figure);
    this.history.push('line');
    this.drawFigure(figure);
    this.resting = [];
    this.laid = [];
    this.placeStraightedge();
    this.enableUndo();
  }

  /**
   * The buttons under the board. With the straightedge (ADR 0157) they sit
   * side by side, with their icon: Undo and «Trazar recta». The other boards
   * only have Undo, as text.
   * @param {Tool[]} tools - The tools of this board.
   * @returns {string}
   */
  actionButtons(tools) {
    if (this.hasAttribute('card') && !tools.includes('straightedge')) {
      // Nothing to undo when placing the ruler or moving P: «Comprobar» alone,
      // full width
      const hasUndo = !['ruler', 'move'].includes(tools.join());
      return this.actionsRow(
        'board__check',
        'practice.check',
        undefined,
        hasUndo,
      );
    }
    if (!tools.includes('straightedge')) {
      return `<button class="button button--tertiary board__undo" type="button" disabled>
        <span class="button__body">${t('board.undo')}</span>
      </button>`;
    }
    return this.actionsRow('board__main', 'board.draw-line', 'ruler-2');
  }

  /**
   * The key of the ways: a short line in each one's style, and its name. Empty
   * when the ways have no kind.
   * @returns {string}
   */
  legend() {
    // Above, segment, below: as they are on the grid
    const order = ['above', 'segment', 'below'];
    const byPlace = (a, b) => order.indexOf(a.kind) - order.indexOf(b.kind);
    const named = this.paths.filter(({ kind }) => kind).sort(byPlace);
    if (!named.length) return '';
    const item = ({ kind, name }) =>
      `<li class="board__key board__key--${kind}">${name}</li>`;
    return `<ul class="board__legend">${named.map(item).join('')}</ul>`;
  }

  /**
   * «Girar regla»: text only on a bare board; in a card, a light button with
   * its icon, full width (ADR 0159).
   * @returns {string}
   */
  turnButton() {
    if (!this.hasAttribute('card')) {
      return `<button class="button button--tertiary board__turn" type="button">
        <span class="button__body">${t('board.turn-ruler')}</span>
      </button>`;
    }
    return `<button class="button button--secondary board__turn" type="button">
      <span class="button__body">
        ${icon('refresh', { className: 'button__icon' })}
        <span class="button__label">${t('board.turn-ruler')}</span>
      </span>
    </button>`;
  }

  /**
   * The row of the card: «Deshacer» outlined, with its icon, and the main
   * button taking the rest (ADR 0159).
   * @param {string} mainClass - Class of the main button.
   * @param {string} textKey - Catalog key of its text.
   * @param {string} [iconName] - Its icon, if it has one.
   * @param {boolean} [hasUndo] - False when there is nothing to undo: the main
   *   button is alone, full width.
   * @returns {string}
   */
  actionsRow(mainClass, textKey, iconName, hasUndo = true) {
    const undo = hasUndo
      ? `<button class="button button--secondary board__undo" type="button" disabled>
        <span class="button__body">
          ${icon('arrow-back-up', { className: 'button__icon' })}
          <span class="button__label">${t('board.undo')}</span>
        </span>
      </button>`
      : '';
    return `<div class="board__actions ${hasUndo ? '' : 'board__actions--single'}">
      ${undo}
      <button class="button button--default-primary ${mainClass}" type="button" data-action="draw" disabled>
        <span class="button__body">${mainBody(iconName, t(textKey))}</span>
      </button>
    </div>`;
  }

  /**
   * Writes the pill above the grid: an icon and one short sentence. The
   * screen gives the state and the sentence; the board draws it (ADR 0159).
   * @param {string} state - `idle`, `progress` or `done`: sets its colour.
   * @param {string} iconName - Name of an icon of `icons.js`.
   * @param {string} sentence - Text already from the catalog.
   */
  say(state, iconName, sentence) {
    const pill = this.querySelector('.board__status');
    if (!pill) return;
    pill.dataset.state = state;
    pill.innerHTML = `${icon(iconName, { className: 'board__status-icon' })}<span></span>`;
    pill.querySelector('span').textContent = sentence;
  }

  /**
   * Above the board, what the ruler or the last line stands on: only the two
   * points the pupil tapped, never a third one: seeing that it goes through a
   * third is the pupil's job (ADR 0157). Empty until the ruler rests.
   */
  showStatus() {
    const text = this.querySelector('.board__status');
    if (!text) return;
    if (this.compass) {
      this.showCompassStatus();
      return;
    }
    if (this.angle) {
      this.showAngleStatus();
      return;
    }
    const list = new Intl.ListFormat('es');
    const names = (points) => list.format(points.map((point) => point.name));
    const line = this.lines.findLast((figure) => figure.kind === 'line');
    let state = 'idle';
    let iconName = 'hand-finger';
    let sentence = t('board.ruler-tap');
    if (this.laid.length === 2) {
      state = 'laid';
      iconName = 'ruler-2';
      sentence = t('board.ruler-on').replace('{names}', names(this.laid));
    } else if (line) {
      state = 'drawn';
      iconName = 'chart-line';
      sentence = t('board.line-drawn')
        .replace('{line}', line.name)
        .replace('{names}', names(line.points));
    }
    text.dataset.state = state;
    text.innerHTML = `${icon(iconName, { className: 'board__status-icon' })}<span></span>`;
    text.querySelector('span').textContent = sentence;
    // Under the points: a halo on each one while none is chosen (they can be
    // tapped), a ring on the two the ruler rests on
    const marked = state === 'idle' ? this.points : this.laid;
    this.querySelector('.board__rests').replaceChildren(
      ...marked.map((point) => {
        const mark = svgElement('circle', { cx: point.x, cy: point.y });
        mark.classList.add(state === 'idle' ? 'board__halo' : 'board__rest');
        return mark;
      }),
    );
  }

  /**
   * The one main button of the straightedge card: «Trazar recta» while the
   * ruler rests on two points, «Comprobar» once a line is drawn (ADR 0159).
   */
  showMainButton() {
    const main = this.querySelector('.board__main');
    if (!main) return;
    const {
      action,
      key,
      icon: iconName,
      enabled,
    } = collinearAction({
      laid: this.laid.length,
      drawn: this.lines.filter(({ kind }) => kind === 'line').length,
    });
    main.dataset.action = action;
    main.toggleAttribute('disabled', !enabled);
    main.querySelector('.button__body').innerHTML = mainBody(iconName, t(key));
  }

  /**
   * The straightedge where it rests: on one point it only marks it, like the
   * first tap of the Line tool; on two it lies along both. Its body always
   * hangs below the edge, so the edge goes exactly through the points.
   */
  placeStraightedge() {
    this.chosen = this.resting.length === 1 ? this.resting[0] : undefined;
    this.markChosen();
    // With two points the ruler moves there; with one it stays where it was
    if (this.resting.length === 2) this.laid = this.resting;
    this.showStatus();
    const layer = this.querySelector('.board__straightedge');
    layer.replaceChildren();
    this.showMainButton();
    // Tapping a point is something to take back, so Undo turns on here too
    // With `look` there is no Undo button: nothing to turn on
    this.querySelector('.board__undo')?.toggleAttribute(
      'disabled',
      !this.canUndo(),
    );
    if (this.laid.length < 2) {
      // Lifted: the next one appears in its place, with no gliding
      layer.style.transform = '';
      return;
    }
    const [a, b] = this.laid;
    let angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    if (angle > 90) angle -= 180;
    if (angle <= -90) angle += 180;
    // Longer than the board in both ways: the border of the SVG cuts it
    const reach = Math.hypot(this.size.width, this.size.height);
    const body = svgElement('rect', {
      x: -reach,
      y: 0,
      width: 2 * reach,
      height: this.gap,
    });
    body.classList.add('board__ruler-body');
    layer.append(body, ...this.straightedgeMarks(reach));
    // A CSS transform, not the SVG attribute: only the CSS one can glide, so
    // the ruler slides and turns into place, as a hand would put it. The
    // first time it has nowhere to come from: it just appears.
    const isFirst = layer.style.transform === '';
    if (isFirst) layer.style.transition = 'none';
    layer.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${angle}deg)`;
    if (isFirst) {
      layer.getBoundingClientRect(); // makes the browser place it now
      layer.style.transition = '';
    }
  }

  /**
   * The marks of a real ruler on the edge of the straightedge, with no
   * numbers (ADR 0157): it looks like the ruler on the desk, but does not
   * measure. A square counts as 1 cm, as on the ruler of class 71.
   * @param {number} reach - How far the straightedge goes each way.
   * @returns {SVGElement[]}
   */
  straightedgeMarks(reach) {
    const marks = [];
    const millimetre = this.gap / 10;
    const count = Math.floor(reach / millimetre);
    for (let step = -count; step <= count; step += 1) {
      const isCentimetre = step % 10 === 0;
      let length = this.gap / 8;
      if (step % 5 === 0) length = this.gap * 0.19;
      if (isCentimetre) length = this.gap / 4;
      const x = step * millimetre;
      const mark = svgElement('line', { x1: x, y1: 0, x2: x, y2: length });
      mark.classList.add(
        isCentimetre ? 'board__ruler-mark' : 'board__ruler-millimetre',
      );
      marks.push(mark);
    }
    return marks;
  }

  /** Takes away the last point or line, and lets go of a chosen point. */
  undo() {
    // Ruler laid or point tapped: Undo lifts it first, as Stitch shows. Only
    // when there is none does it take back the last line (ADR 0157)
    if (this.tool === 'straightedge' && this.resting.length > 0) {
      this.resting = [];
      this.laid = [];
      this.placeStraightedge();
      this.enableUndo();
      return;
    }
    Object.assign(this, undoLast(this));
    this.chosen = undefined;
    this.markChosen();
    this.redraw();
    // Undo takes back the line, not the straightedge (ADR 0157)
    if (this.tool === 'straightedge') this.placeStraightedge();
    // The letter of a point taken away goes back under the board
    this.drawLetters();
    this.enableUndo();
    this.showLength();
  }

  /**
   * Keeps only the last figure and the points given, e.g. when a new try takes
   * the place of the one before. Undo then knows only about the new one.
   * @param {number[]} indexes - The points that stay, by their place.
   * @param {('point' | 'line')[]} history - What Undo may take away now.
   */
  keepPoints(indexes, history) {
    this.points = indexes.map((index) => this.points[index]);
    this.lines = this.lines.slice(-1);
    this.history = history;
    this.redraw();
  }

  /** What was drawn so far stays: Undo only takes away what comes next. */
  forgetHistory() {
    this.history = [];
    this.querySelector('.board__undo')?.setAttribute('disabled', '');
  }

  /** Draws again every point and line, e.g. after one was taken away. */
  redraw() {
    this.querySelector('.board__points').replaceChildren();
    this.querySelector('.board__lines').replaceChildren();
    this.points.forEach((point) => this.drawPoint(point));
    this.paths.forEach((path) => this.drawPath(path));
    this.lines.forEach((figure) => this.drawFigure(figure));
    this.spots().forEach((spot, i) => this.drawSpot(spot, this.points[i]));
  }

  /** Where the boxes for the letters are, while the pupil names the points. */
  spots() {
    if (!this.letters || this.locked || !this.namingOnly) return [];
    return letterSpots(this.points, this.gap, this.size);
  }

  /**
   * The box where the letter of a point goes, empty while it has none. A box
   * moved aside stays joined to its point by a dashed line.
   * @param {{ x: number, y: number }} spot - Center of the box.
   * @param {Point} point - The point it names.
   */
  drawSpot({ x, y }, point) {
    const half = this.gap / 2;
    const layer = this.querySelector('.board__points');
    if (x !== point.x) {
      const link = svgElement('line', {
        x1: point.x,
        y1: point.y,
        x2: x,
        y2: y < point.y ? y + half : y - half,
      });
      link.classList.add('board__link');
      layer.append(link);
    }
    const box = svgElement('rect', {
      x: x - half,
      y: y - half,
      width: this.gap,
      height: this.gap,
    });
    box.classList.add('board__spot');
    const letter = svgElement('text', { x, y });
    letter.classList.add('board__letter', 'board__letter--spot');
    letter.textContent = point.name ?? '';
    layer.append(box, letter);
  }

  /**
   * The point a letter would go to: the one of the box under the finger, or
   * else the point touched.
   * @param {{ x: number, y: number }} finger - Where the finger is.
   * @returns {Point | undefined}
   */
  pointToName(finger) {
    const spots = this.spots();
    const spot = pointNear(spots, finger, this.touchRadius);
    return spot
      ? this.points[spots.indexOf(spot)]
      : pointNear(this.points, finger, this.touchRadius);
  }

  /**
   * Under the board, the length of the last segment drawn: «AB = 4 cuadritos».
   * A slanted segment is often not a whole number of squares: then it says
   * so, instead of showing a decimal. Lines and rays have no length. Nothing
   * is written while there is no segment. With the Move tool it gives PA and
   * PB instead.
   */
  showLength() {
    const text = this.querySelector('.board__length');
    if (!text) return;
    if (this.tool === 'move' && this.movable) {
      this.showMeasures(text);
      return;
    }
    if (this.hasAttribute('collinear')) {
      this.showPointsOnLine(text);
      return;
    }
    const segment = this.lines.findLast((figure) => figure.kind === 'segment');
    if (!segment) {
      text.textContent = '';
      return;
    }
    const [a, b] = segment.points;
    text.textContent = lengthText(
      a.name + b.name,
      lengthInSquares(a, b, this.gap),
      this.hasAttribute('ruler'),
    );
  }

  /**
   * Move tool: one line for PA, one for PB and, when they measure the same,
   * «PA y PB son congruentes».
   * @param {Element} text - The line of text under the board.
   */
  showPointsOnLine(text) {
    const line = this.lines.findLast((figure) => figure.kind === 'line');
    if (!line) {
      text.textContent = '';
      return;
    }
    const { on, off } = pointsOnLine(this.given, line.points);
    const list = new Intl.ListFormat('es');
    const fill = (key, names) =>
      t(key)
        .replace('{line}', line.name)
        .replace('{names}', list.format(names));
    const sentences = [
      on.length > 0
        ? fill('board.through', on)
        : fill('board.through-none', on),
    ];
    // With three points, as the book says it: «Queda fuera el punto E»
    if (this.given.length === 3 && on.length > 0 && off.length === 1) {
      sentences.push(fill('board.left-out', off));
    }
    text.textContent = sentences.join(' ');
  }

  showMeasures(text) {
    const names = this.fixed.map((end) => this.movable.name + end.name);
    const lines = this.fixed.map((end, index) =>
      lengthText(names[index], lengthInSquares(this.movable, end, this.gap)),
    );
    if (this.isBalanced()) {
      lines.push(
        t('board.congruent').replace('{a}', names[0]).replace('{b}', names[1]),
      );
    }
    text.replaceChildren(
      ...lines.map((line) => {
        const row = document.createElement('span');
        row.textContent = line;
        return row;
      }),
    );
  }

  /** @returns {boolean} Whether PA and PB measure the same. */
  isBalanced() {
    const [a, b] = this.fixed;
    return isCongruent(this.movable, a, this.movable, b);
  }

  /**
   * Finger down. With the Move tool, on P: P is picked and shows its halo. P is
   * checked first, so a finger near P and another point always gets P. On
   * the ruler, away from any point: the ruler is picked.
   * @param {PointerEvent} event - The finger.
   */
  startDrag(event) {
    const finger = this.fingerAt(event);
    this.onRuler = false;
    this.justPulled = false;
    if (this.locked) return;
    const pulled = this.pointToPull(finger);
    if (pulled) {
      this.pulling = pulled;
      this.pullMoved = false;
    } else if (
      this.tool === 'move' &&
      this.movable &&
      pointNear([this.movable], finger, this.touchRadius)
    ) {
      this.dragging = true;
      this.chosen = this.movable;
      this.markChosen();
    } else if (this.isOnDraggedSide(finger)) {
      this.holdingSide = true;
    } else if (this.isOnRuler(finger)) {
      this.onRuler = true;
      this.rulerHold = {
        x: finger.x - this.ruler.x,
        y: finger.y - this.ruler.y,
      };
    } else return;
    // The finger may leave the board: it keeps sending its moves here
    this.svg.setPointerCapture(event.pointerId);
  }

  /**
   * The point of a line a finger there would drag, in a board that allows
   * correcting its lines (`adjustable`, class 72).
   * @param {{ x: number, y: number }} finger - Where the finger is.
   * @returns {Point | undefined}
   */
  pointToPull(finger) {
    if (!this.hasAttribute('adjustable') || this.locked) return undefined;
    if (this.tool !== 'line') return undefined;
    return pointToPull(this.points, this.given, finger, this.touchRadius);
  }

  /**
   * The dragged point goes to the crossing nearest to the finger, and its
   * lines follow. It never lands on another point.
   * @param {{ x: number, y: number }} finger - Where the finger is.
   */
  pull(finger) {
    const crossing = snapToGrid(finger, this.gap, this.size);
    const others = this.points.filter((point) => point !== this.pulling);
    if (!canDropOn(others, crossing)) return;
    if (crossing.x === this.pulling.x && crossing.y === this.pulling.y) return;
    Object.assign(this.pulling, crossing);
    this.pullMoved = true;
    this.markChosen();
    this.redraw();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * Whether a finger there would slide the ruler. Points come first.
   * @param {{ x: number, y: number }} finger - Where the finger is.
   * @returns {boolean}
   */
  isOnRuler(finger) {
    return (
      this.hasAttribute('ruler') &&
      !this.locked &&
      !pointNear(this.points, finger, this.touchRadius) &&
      rulerGrabbedAt(this.ruler, finger, this.gap)
    );
  }

  /**
   * Finger moving. The ruler's 0 jumps to the nearest crossing. P does the
   * same, but a crossing taken by A or B is skipped: P stays on the last
   * crossing that was free.
   * @param {PointerEvent} event - The finger.
   */
  drag(event) {
    const finger = this.fingerAt(event);
    if (this.rulerHold) {
      const zero = {
        x: finger.x - this.rulerHold.x,
        y: finger.y - this.rulerHold.y,
      };
      const crossing = snapToGrid(zero, this.gap, this.size);
      this.moveRuler({ ...this.ruler, ...crossing });
    }
    if (this.pulling) {
      this.pull(finger);
      return;
    }
    if (this.holdingSide) {
      this.traceTo(finger);
      return;
    }
    if (!this.dragging) return;
    const crossing = snapToGrid(finger, this.gap, this.size);
    if (!canDropOn(this.fixed, crossing)) return;
    if (crossing.x === this.movable.x && crossing.y === this.movable.y) return;
    Object.assign(this.movable, crossing);
    this.markChosen();
    this.drawMovable();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * Finger up, or the system took the finger away (a call, a swipe from the
   * edge): the ruler or P stay on their last crossing, where they already are.
   */
  endDrag(event) {
    this.rulerHold = undefined;
    this.holdingSide = false;
    if (this.pulling) {
      this.pulling = undefined;
      this.justPulled = this.pullMoved;
      // A touch screen sends no click after a touchstart that was cancelled:
      // a finger that did not move was a tap on the point, so it is passed on
      if (!this.pullMoved && event?.pointerType === 'touch') this.touch(event);
      return;
    }
    // Every tap lifts the finger too: without a drag, the point chosen for a
    // line must stay chosen
    if (!this.dragging) return;
    this.dragging = false;
    this.chosen = undefined;
    this.markChosen();
  }

  /**
   * Whether a finger is on the end of the side the pupil is drawing.
   * @param {{ x: number, y: number }} finger
   * @returns {boolean}
   */
  isOnDraggedSide(finger) {
    if (this.angle?.target === undefined) return false;
    const end = this.sideEnds()[1];
    return Math.hypot(finger.x - end.x, finger.y - end.y) <= this.touchRadius;
  }

  /**
   * The side being drawn follows the finger, jumping 5° at a time. A finger
   * on the vertex has no direction, so it changes nothing.
   * @param {{ x: number, y: number }} finger
   */
  traceTo(finger) {
    const { vertex } = this.angle;
    if (Math.hypot(finger.x - vertex.x, finger.y - vertex.y) < 8) return;
    const mark = markUnderFinger(vertex, this.laidProtractor.turn, finger);
    if (mark === this.traceMark) return;
    this.traceMark = mark;
    this.drawAngle();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * Puts the ruler in its new place, never where it could hardly be grabbed.
   * @param {{ x: number, y: number, vertical?: boolean }} ruler - Where its 0
   *   would go.
   */
  moveRuler(ruler) {
    this.ruler = keepRulerGrabbable(ruler, this.gap, this.size);
    this.placeRuler();
  }

  /**
   * The ruler, drawn once with its 0 at (0, 0): a strip two squares deep, a
   * mark and a number on each crossing from 0 to 6. Moving it is only moving
   * the whole group.
   */
  drawRuler() {
    this.ruler ??= { x: this.gap, y: 5 * this.gap };
    const layer = this.querySelector('.board__ruler');
    const body = svgElement('rect', {
      x: -this.gap / 2,
      y: 0,
      width: 7 * this.gap,
      height: 2 * this.gap,
    });
    body.classList.add('board__ruler-body');
    layer.append(body);
    // Millimetres: ten spaces in each cm, no numbers, the fifth a bit longer
    for (let millimetre = 0; millimetre <= 60; millimetre += 1) {
      if (millimetre % 10 === 0) continue;
      const x = (millimetre * this.gap) / 10;
      const length = millimetre % 5 === 0 ? this.gap * 0.19 : this.gap / 8;
      const mark = svgElement('line', { x1: x, y1: 0, x2: x, y2: length });
      mark.classList.add('board__ruler-millimetre');
      layer.append(mark);
    }
    for (let number = 0; number <= 6; number += 1) {
      const x = number * this.gap;
      const mark = svgElement('line', {
        x1: x,
        y1: 0,
        x2: x,
        y2: this.gap / 4,
      });
      mark.classList.add('board__ruler-mark');
      const digit = svgElement('text', { x, y: this.gap * 0.6 });
      digit.classList.add('board__ruler-number');
      digit.textContent = String(number);
      layer.append(mark, digit);
    }
    // The unit, under the first space, as printed on a real ruler
    const unit = svgElement('text', { x: this.gap / 2, y: this.gap * 1.4 });
    unit.classList.add('board__ruler-number');
    unit.textContent = t('board.unit-cm');
    layer.append(unit);
    this.placeRuler();
  }

  /**
   * Puts the ruler's 0 on its crossing, turned if it counts downwards. Each
   * number turns back around its own centre, so it always reads upright.
   */
  placeRuler() {
    const { x, y, vertical } = this.ruler;
    this.querySelector('.board__ruler').setAttribute(
      'transform',
      `translate(${x} ${y}) rotate(${vertical ? 90 : 0})`,
    );
    for (const digit of this.querySelectorAll('.board__ruler-number')) {
      const center = `${digit.getAttribute('x')} ${digit.getAttribute('y')}`;
      digit.setAttribute(
        'transform',
        `rotate(${vertical ? -90 : 0} ${center})`,
      );
    }
  }

  /** Draws P, then PA and PB (with their ticks) and the text under the board. */
  drawMovable() {
    this.querySelector('.board__mover').replaceChildren();
    this.drawPoint(this.movable, '.board__mover');
    this.keepLettersClear();
    const layer = this.querySelector('.board__measures');
    layer.replaceChildren();
    const goal = /** @type {'midpoint' | null} */ (this.getAttribute('goal'));
    const solved =
      goal !== null &&
      this.locked &&
      boardGoalMet(goal, ...this.fixed, this.movable);
    for (const end of this.fixed) {
      const segment = svgElement('line', {
        x1: this.movable.x,
        y1: this.movable.y,
        x2: end.x,
        y2: end.y,
      });
      segment.classList.add('board__line');
      layer.append(segment);
      // With a goal, the marks would give the answer away before checking
      if (goal ? solved : this.isBalanced()) {
        layer.append(this.tick(this.movable, end));
      }
      // Halves of AB are whole numbers of squares; PA off AB may not be
      if (this.hasAttribute('numbers') || (goal === 'midpoint' && solved)) {
        layer.append(this.halfNumber(end));
      }
    }
    this.showLength();
  }

  /** Writes P, A and B in a corner where no line crosses them. */
  keepLettersClear() {
    const [a, b] = this.fixed;
    const [letterA, letterB] = this.querySelectorAll(
      '.board__points .board__letter',
    );
    const letterP = this.querySelector('.board__mover .board__letter');
    this.moveLetter(letterP, this.movable, [a, b]);
    this.moveLetter(letterA, a, [b, this.movable]);
    this.moveLetter(letterB, b, [a, this.movable]);
  }

  /**
   * @param {Element} letter - The text of a point.
   * @param {Point} point - Its point.
   * @param {Point[]} ends - Where the lines of the point go.
   */
  moveLetter(letter, point, ends) {
    const side = labelSide(point, ends);
    letter.setAttribute('dx', String(side.x * this.pointRadius));
    // Text hangs above its y: under the point it needs a whole line more
    const down = side.y > 0 ? 3 : -1;
    letter.setAttribute('dy', String(down * this.pointRadius));
    letter.classList.toggle('board__letter--left', side.x < 0);
  }

  /**
   * The length of one half, in squares, next to its middle: under a flat
   * segment or left of an upright one, away from P's letter.
   * @param {Point} end - A or B.
   * @returns {SVGElement} The number.
   */
  halfNumber(end) {
    const isFlat = end.y === this.movable.y;
    const number = svgElement('text', {
      x: (this.movable.x + end.x) / 2 - (isFlat ? 0 : this.gap / 2),
      y: (this.movable.y + end.y) / 2 + (isFlat ? this.gap / 2 : 0),
    });
    number.classList.add('board__letter', 'board__letter--line');
    number.textContent = String(lengthInSquares(this.movable, end, this.gap));
    return number;
  }

  /**
   * The small mark across the middle of a segment, the way the book shows
   * that two segments measure the same.
   * @param {Point} a - One end of the segment.
   * @param {Point} b - The other end.
   * @returns {SVGElement} The tick.
   */
  tick(a, b) {
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    // Half the tick, in the direction across the segment
    const dx = (-(b.y - a.y) / length) * (this.tickSize / 2);
    const dy = ((b.x - a.x) / length) * (this.tickSize / 2);
    const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const tick = svgElement('line', {
      x1: middle.x - dx,
      y1: middle.y - dy,
      x2: middle.x + dx,
      y2: middle.y + dy,
    });
    tick.classList.add('board__line');
    return tick;
  }

  /** True if Undo has something to take back: a line, or the ruler being placed. */
  canUndo() {
    const placing = this.tool === 'straightedge' && this.resting.length > 0;
    return this.history.length > 0 || placing;
  }

  /**
   * The Undo button works only when there is something to take away. It also
   * tells the screen that the figures changed (`board-change`).
   */
  enableUndo() {
    this.querySelector('.board__undo')?.toggleAttribute(
      'disabled',
      !this.canUndo(),
    );
    this.drawGuide();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /**
   * Puts a new point on the crossing nearest to the finger.
   * @param {{ x: number, y: number }} finger - Where the finger touched.
   */
  addPoint(finger) {
    const point = {
      // With letters to drag, the pupil names it
      name: this.letters
        ? null
        : nextLetter(this.points.map((one) => one.name)),
      ...snapToGrid(finger, this.gap, this.size),
    };
    this.points.push(point);
    this.history.push('point');
    this.drawPoint(point);
    this.enableUndo();
    return point;
  }

  /**
   * The pulsing ring on the next point to tap. It goes away once something is
   * drawn: the help is only for not knowing where to start.
   */
  drawGuide() {
    const ring = this.querySelector('.board__guide');
    const show = Boolean(this.guide) && this.lines.length === 0;
    ring.toggleAttribute('hidden', !show);
    if (!show) return;
    const { x, y } = guideTarget(this.guide, this.chosen);
    ring.setAttribute('cx', String(x));
    ring.setAttribute('cy', String(y));
  }

  /** Shows a light circle behind the chosen point, or hides it. */
  markChosen() {
    const halo = this.querySelector('.board__chosen');
    halo.toggleAttribute('hidden', !this.chosen);
    this.drawGuide();
    if (!this.chosen) return;
    halo.setAttribute('cx', String(this.chosen.x));
    halo.setAttribute('cy', String(this.chosen.y));
  }

  /**
   * A line, a segment or a ray, according to its kind:
   * - line: edge to edge, an arrow at each end (no beginning, no end);
   * - segment: from one point to the other, no arrows;
   * - ray: from the first point to the edge, an arrow only at that end.
   * @param {Figure} figure - What to draw.
   */
  drawFigure({ kind, points: [a, b], name }) {
    const arrow = 'url(#board-arrow)';
    /** @type {Record<Figure['kind'], { start: Point, end: Point }>} */
    const ends = {
      line: lineAcrossBoard(a, b, this.size),
      segment: { start: a, end: b },
      ray: rayAcrossBoard(a, b, this.size),
    };
    const { start, end } = ends[kind];
    const line = svgElement('line', {
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      ...(kind === 'line' && { 'marker-start': arrow }),
      ...(kind !== 'segment' && { 'marker-end': arrow }),
    });
    line.classList.add('board__line');
    // What the pupil draws has its own colour (ADR 0160)
    if (kind === 'line') line.classList.add('board__line--yours');
    this.querySelector('.board__lines').append(line);
    if (name) this.drawLineName(name, start, end);
  }

  /**
   * A way made of straight pieces, like a line of the board, and its length
   * written by its middle.
   * @param {BalamBoard['paths'][number]} path - What to draw.
   */
  drawPath({ kind, points, label, labelAt }) {
    const way = svgElement('polyline', {
      points: points.map(({ x, y }) => `${x},${y}`).join(' '),
    });
    way.classList.add('board__line', 'board__path');
    if (kind) way.classList.add(`board__path--${kind}`);
    // The length sits in a pill of the colour of its way
    const pill = svgElement('rect', {});
    pill.classList.add('board__pill');
    if (kind) pill.classList.add(`board__pill--${kind}`);
    const length = svgElement('text', labelAt);
    length.classList.add('board__letter', 'board__letter--line');
    length.textContent = label;
    this.querySelector('.board__lines').append(way, pill, length);
    const box = length.getBBox();
    const around = this.gap / 4;
    pill.setAttribute('x', String(box.x - around));
    pill.setAttribute('y', String(box.y - around / 2));
    pill.setAttribute('width', String(box.width + 2 * around));
    pill.setAttribute('height', String(box.height + around));
    pill.setAttribute('rx', String((box.height + around) / 2));
  }

  /**
   * The lowercase letter of a line, by one of its arrows.
   * @param {string} name - e.g. `'ℓ'`.
   * @param {{ x: number, y: number }} start - One end of the line.
   * @param {{ x: number, y: number }} end - The end the letter goes by.
   */
  drawLineName(name, start, end) {
    // As far as half a touch circle: clear of the arrow and of the line
    const { x, y } = lineNameSpot(start, end, this.touchRadius / 2, this.size);
    const letter = svgElement('text', { x, y });
    letter.classList.add('board__letter', 'board__letter--line');
    letter.textContent = name;
    this.querySelector('.board__lines').append(letter);
  }

  /**
   * A dot and its letter, up and to the right, as in the book. A point with
   * a wrong letter gets a ring: the feedback says to check the marked ones.
   * @param {Point} point - The point.
   * @param {string} [layer] - Where to draw it.
   */
  drawPoint(point, layer = '.board__points') {
    const { name, x, y, mark } = point;
    if (mark === 'wrong') {
      const ring = svgElement('circle', { cx: x, cy: y });
      ring.classList.add('board__ring');
      this.querySelector(layer).append(ring);
    }
    const dot = svgElement('circle', { cx: x, cy: y });
    dot.classList.add('board__point');
    // A point the pupil added can be dragged: a pale halo says so, as on
    // the points that can be tapped
    const yours = !this.given.includes(point);
    if (this.hasAttribute('adjustable') && !this.locked && yours) {
      const halo = svgElement('circle', { cx: x, cy: y });
      halo.classList.add('board__halo');
      this.querySelector(layer).append(halo);
    }
    if (yours) dot.classList.add('board__point--yours');
    const letter = svgElement('text', {
      x,
      y,
      dx: this.pointRadius,
      dy: -this.pointRadius,
    });
    letter.classList.add('board__letter');
    // While naming, the letter shows in its box instead
    letter.textContent = this.namingOnly && this.letters ? '' : (name ?? '');
    this.querySelector(layer).append(dot, letter);
  }

  /**
   * The letters, as chips under the board. One already on a point is greyed
   * and stays: nothing jumps, and it can still be moved.
   */
  drawLetters() {
    const row = this.querySelector('.board__letters');
    if (!row) return;
    const left = numbersLeft(this.letters, this.names());
    const used = this.letters.filter((letter) => !left.includes(letter));
    const chip = (letter) => /* HTML */ `
      <button
        class="drag-chip board__letter-chip${used.includes(letter) ? ' board__letter-chip--used' : ''}"
        type="button"
        data-letter="${letter}"
        aria-pressed="${this.chosenLetter === letter}"
      >
        ${letter}
      </button>
    `;
    row.innerHTML = this.letters.map(chip).join('');
  }

  /**
   * The name of each point, by its index, e.g. `{ 0: 'P', 1: null }`.
   * @returns {Record<string, string | null>}
   */
  names() {
    return Object.fromEntries(this.points.map((point, i) => [i, point.name]));
  }

  /**
   * Gives a point a letter. If another point had it, that one loses it.
   * @param {number} index - The point, by its place in `points`.
   * @param {string} letter - e.g. `'Q'`.
   */
  nameAt(index, letter) {
    const names = placeLabel(this.names(), String(index), letter);
    this.points.forEach((point, i) => {
      point.name = names[i];
    });
    this.chosenLetter = null;
    this.redraw();
    this.drawLetters();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  /** The chips of the letters: a drag, or a tap and then a tap on a point. */
  listenLetters() {
    const row = this.querySelector('.board__letters');
    if (!row) return;
    this.drawLetters();
    row.addEventListener('pointerdown', (event) => {
      const chip = /** @type {HTMLElement} */ (event.target).closest(
        '[data-letter]',
      );
      if (!chip) return;
      // Every move goes to the chip, even when the finger leaves it
      chip.setPointerCapture(event.pointerId);
      this.letterDrag = {
        chip,
        x: event.clientX,
        y: event.clientY,
        moving: false,
      };
    });
    row.addEventListener('pointermove', (event) => {
      const drag = this.letterDrag;
      if (!drag) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moving && !isDrag(dx, dy)) return;
      drag.moving = true;
      drag.chip.classList.add('drag-chip--dragging');
      drag.chip.style.translate = `${dx}px ${dy}px`;
      // The point it would fall on, marked as when it is chosen
      this.chosen = this.pointToName(this.fingerAt(event));
      this.markChosen();
    });
    row.addEventListener('pointerup', (event) => {
      const drag = this.letterDrag;
      this.letterDrag = undefined;
      if (!drag?.moving) return;
      this.dropped = true;
      this.chosen = undefined;
      this.markChosen();
      const point = this.pointToName(this.fingerAt(event));
      // Off every point the chip goes back to the row
      if (point)
        this.nameAt(this.points.indexOf(point), drag.chip.dataset.letter);
      else this.drawLetters();
    });
    row.addEventListener('pointercancel', () => {
      this.letterDrag = undefined;
      this.chosen = undefined;
      this.markChosen();
      this.drawLetters();
    });
    row.addEventListener('click', (event) => {
      // A drop also ends in a click on the chip: it is not a tap
      if (this.dropped) {
        this.dropped = false;
        return;
      }
      const chip = /** @type {HTMLElement} */ (event.target).closest(
        '[data-letter]',
      );
      if (!chip) return;
      const { letter } = chip.dataset;
      this.chosenLetter = this.chosenLetter === letter ? null : letter;
      this.drawLetters();
    });
  }
}

/**
 * What goes inside the main button of a card: its icon, if it has one, and
 * its text.
 * @param {string | undefined} iconName - Icon of `icons.js`, or empty.
 * @param {string} text - Text already from the catalog.
 * @returns {string} HTML.
 */
function mainBody(iconName, text) {
  const mainIcon = iconName
    ? icon(iconName, { className: 'button__icon' })
    : '';
  return `${mainIcon}<span class="button__label">${text}</span>`;
}

/**
 * One button for each tool, side by side. They are radio buttons: the browser
 * keeps exactly one of them selected.
 * @param {Tool[]} tools - The tools, the first one selected.
 * @returns {string} HTML.
 */
function toolButtons(tools) {
  boardCount += 1;
  const group = `board-tool-${boardCount}`;
  const buttons = tools.map(
    (tool, index) => /* HTML */ `
      <label class="board-tools__option">
        <input
          class="board-tools__input"
          type="radio"
          name="${group}"
          value="${tool}"
          ${index === 0 ? 'checked' : ''}
        />
        <span class="board-tools__text">${t(toolTexts[tool].button)}</span>
      </label>
    `,
  );
  return /* HTML */ `
    <fieldset
      class="board-tools ${tools.length > 2 ? 'board-tools--grid' : ''}"
      aria-label="${t('board.tools')}"
    >
      ${buttons.join('')}
    </fieldset>
  `;
}

/**
 * The text for one length: «AB = 4 cuadritos», or «AB = 4 cm» next to a
 * ruler, where a square counts as 1 cm. A length that is not a whole number
 * says so, and never shows a decimal.
 * @param {string} name - The segment, e.g. `'AB'`.
 * @param {number} squares - Its length in squares.
 * @param {boolean} [isCm] - True on a board with a ruler.
 * @returns {string} e.g. `'AB = 4 cuadritos'`.
 */
function lengthText(name, squares, isCm = false) {
  let key = squares === 1 ? 'board.length-one' : 'board.length';
  if (isCm) key = 'board.length-cm';
  if (!Number.isInteger(squares)) {
    key = isCm ? 'board.length-not-whole-cm' : 'board.length-not-whole';
  }
  return t(key).replace('{name}', name).replace('{squares}', String(squares));
}

/**
 * Makes an SVG element, e.g. `svgElement('circle', { cx: 32, cy: 64 })`.
 * SVG needs its own namespace: `document.createElement` would not draw it.
 * @param {string} tag - Element name.
 * @param {Record<string, number | string>} attributes - Its attributes.
 * @returns {SVGElement}
 */
function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

customElements.define('balam-board', BalamBoard);
