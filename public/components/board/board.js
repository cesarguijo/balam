/**
 * @file Geometry board (ADR 0149): a grid where the pupil taps to put points
 * and draw lines. Drawn with SVG. Each class adds one tool.
 */

import { t } from '../../js/i18n/es.js';
import {
  lineAcrossBoard,
  nextLetter,
  pointNear,
  snapToGrid,
  tapForLine,
  undoLast,
} from '../../progress/js/geometry.js';

const svgNamespace = 'http://www.w3.org/2000/svg';

/** Catalog key of each tool's button and of what the board says it does. */
const toolTexts = {
  point: { button: 'board.tool-point', label: 'board.label' },
  line: { button: 'board.tool-line', label: 'board.label-line' },
};

/** Counts the boards, so each group of buttons gets its own name. */
let boardCount = 0;

/**
 * A board with a grid and one tool at a time:
 * - `point` (default): tapping puts a point on the nearest crossing, named
 *   with the next letter (A, B, C…). Tapping a point that is already there
 *   does not add another one on top.
 * - `line`: tapping two points draws the line through them, edge to edge,
 *   with an arrow at each end. The first point stays marked until the second.
 *
 * Attribute:
 * - `tools`: the tools the class uses, e.g. `"point line"` (default
 *   `"point"`). With two or more, one button for each sits above the board;
 *   the first one starts selected.
 *
 * A button under the board takes away the last point or line drawn. The
 * points the board starts with stay.
 *
 * Property:
 * - `points`: the points drawn, e.g. `[{ name: 'A', x: 32, y: 64 }]`, in px.
 *   Set it before the board is on the page to start with points.
 *
 * @example
 * <balam-board tools="point line"></balam-board>
 */
export class BalamBoard extends HTMLElement {
  /** @type {{ name: string, x: number, y: number }[]} */
  points = [];

  /** @type {[{ name: string, x: number, y: number }, { name: string, x: number, y: number }][]} */
  lines = [];

  /**
   * What the pupil drew, in order, so Undo knows what was last.
   * @type {('point' | 'line')[]}
   */
  history = [];

  /** @type {{ name: string, x: number, y: number } | undefined} */
  chosen = undefined;

  connectedCallback() {
    const tools = this.tools();
    /** @type {'point' | 'line'} The tool in use. */
    this.tool = tools[0];
    this.innerHTML = /* HTML */ `
      ${tools.length > 1 ? toolButtons(tools) : ''}
      <svg
        class="board"
        role="img"
        aria-label="${t(toolTexts[this.tool].label)}"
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
        <circle class="board__chosen" hidden />
        <g class="board__lines"></g>
        <g class="board__points"></g>
      </svg>
      <button
        class="button button--tertiary board__undo"
        type="button"
        disabled
      >
        <span class="button__body">${t('board.undo')}</span>
      </button>
    `;
    this.svg = this.querySelector('svg');
    // Sizes come from tokens.css, so the board and Figma agree
    this.gap = this.tokenInPixels('--board-grid-gap');
    this.touchRadius = this.tokenInPixels('--board-touch-size') / 2;
    this.pointRadius = this.tokenInPixels('--board-point-radius');
    // A marker cannot take a CSS variable as its size, so it is set here
    const arrow = this.tokenInPixels('--board-arrow-size');
    const marker = this.querySelector('marker');
    marker.setAttribute('markerWidth', String(arrow));
    marker.setAttribute('markerHeight', String(arrow));
    const { width, height } = this.svg.getBoundingClientRect();
    this.size = { width, height };
    this.drawGrid();
    this.points.forEach((point) => this.drawPoint(point));
    this.svg.addEventListener('click', (event) => this.touch(event));
    this.querySelector('.board__undo').addEventListener('click', () =>
      this.undo(),
    );
    // A tool button was pressed
    this.addEventListener('change', (event) => {
      const input = /** @type {HTMLInputElement} */ (event.target);
      this.changeTool(/** @type {'point' | 'line'} */ (input.value));
    });
  }

  /**
   * The tools the class uses, from the `tools` attribute.
   * @returns {('point' | 'line')[]} e.g. `['point', 'line']`.
   */
  tools() {
    const names = (this.getAttribute('tools') ?? 'point').split(' ');
    return /** @type {('point' | 'line')[]} */ (
      names.filter((name) => name in toolTexts)
    );
  }

  /**
   * Starts using another tool. A point chosen for a line is let go, so a
   * half-made line never waits behind another tool.
   * @param {'point' | 'line'} tool - The new tool.
   */
  changeTool(tool) {
    this.tool = tool;
    this.chosen = undefined;
    this.markChosen();
    this.svg.setAttribute('aria-label', t(toolTexts[tool].label));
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
   * A tap: what it does depends on the tool.
   * @param {MouseEvent} event - The tap.
   */
  touch(event) {
    // Where the finger touched, measured from the corner of the board
    const corner = this.svg.getBoundingClientRect();
    const finger = {
      x: event.clientX - corner.left,
      y: event.clientY - corner.top,
    };
    const touched = pointNear(this.points, finger, this.touchRadius);
    if (this.tool === 'line') this.touchForLine(touched);
    else if (!touched) this.addPoint(finger);
  }

  /**
   * Line tool: the first point is chosen, the second one draws the line.
   * @param {{ name: string, x: number, y: number } | undefined} touched -
   *   The point tapped, if any.
   */
  touchForLine(touched) {
    const { chosen, line } = tapForLine(this.chosen, touched);
    this.chosen = chosen;
    this.markChosen();
    if (line) {
      this.lines.push(line);
      this.history.push('line');
      this.drawLine(line);
      this.enableUndo();
    }
  }

  /** Takes away the last point or line, and lets go of a chosen point. */
  undo() {
    Object.assign(this, undoLast(this));
    this.chosen = undefined;
    this.markChosen();
    this.querySelector('.board__points').replaceChildren();
    this.querySelector('.board__lines').replaceChildren();
    this.points.forEach((point) => this.drawPoint(point));
    this.lines.forEach((line) => this.drawLine(line));
    this.enableUndo();
  }

  /** The Undo button works only when there is something to take away. */
  enableUndo() {
    this.querySelector('.board__undo').disabled = this.history.length === 0;
  }

  /**
   * Puts a new point on the crossing nearest to the finger.
   * @param {{ x: number, y: number }} finger - Where the finger touched.
   */
  addPoint(finger) {
    const point = {
      name: nextLetter(this.points.map((one) => one.name)),
      ...snapToGrid(finger, this.gap, this.size),
    };
    this.points.push(point);
    this.history.push('point');
    this.drawPoint(point);
    this.enableUndo();
  }

  /** Shows a light circle behind the chosen point, or hides it. */
  markChosen() {
    const halo = this.querySelector('.board__chosen');
    halo.toggleAttribute('hidden', !this.chosen);
    if (!this.chosen) return;
    halo.setAttribute('cx', String(this.chosen.x));
    halo.setAttribute('cy', String(this.chosen.y));
  }

  /**
   * The line through two points, from edge to edge, with an arrow at each end.
   * @param {[{ x: number, y: number }, { x: number, y: number }]} points -
   *   Two different points of the line.
   */
  drawLine([a, b]) {
    const { start, end } = lineAcrossBoard(a, b, this.size);
    const line = svgElement('line', {
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      'marker-start': 'url(#board-arrow)',
      'marker-end': 'url(#board-arrow)',
    });
    line.classList.add('board__line');
    this.querySelector('.board__lines').append(line);
  }

  /**
   * A dot and its letter, up and to the right, as in the book.
   * @param {{ name: string, x: number, y: number }} point - The point.
   */
  drawPoint({ name, x, y }) {
    const dot = svgElement('circle', { cx: x, cy: y });
    dot.classList.add('board__point');
    const letter = svgElement('text', {
      x,
      y,
      dx: this.pointRadius,
      dy: -this.pointRadius,
    });
    letter.classList.add('board__letter');
    letter.textContent = name;
    this.querySelector('.board__points').append(dot, letter);
  }
}

/**
 * One button for each tool, side by side. They are radio buttons: the browser
 * keeps exactly one of them selected.
 * @param {('point' | 'line')[]} tools - The tools, the first one selected.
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
    <fieldset class="board-tools" aria-label="${t('board.tools')}">
      ${buttons.join('')}
    </fieldset>
  `;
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
