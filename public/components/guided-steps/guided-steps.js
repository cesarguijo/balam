/**
 * @file <guided-steps>: a problem solved step by step, like in the notebook
 * (ADR 0151). Each finished step stays on the screen, numbered; only the
 * current one can be changed, and its feedback goes right under it. The solved
 * step is earned by trying.
 *
 * The whole problem has three levels of help: 1 shows every question, 2 only
 * the label of each step, 3 only the answer, with «Ver los pasos» to go back
 * to 2.
 *
 * For now: the `label` input on the figure
 * of a segment with a point on it (exercise 2.2), the `tiles` input of step 2
 * (the relation) and the `number` input of steps 3 (its lengths) and 5 (the
 * result). With one step it is a step alone (ADR 0152): no numbered list, and
 * the figure may start with numbers on it. The whole problem starts with a
 * `figure` input: the screen puts a board there (`draw`) and the drawing becomes
 * the figure.
 *
 * A problem with more points (exercise 4 of class 72, ADR 0154) gives its own
 * `illustration` instead of the figure, and its steps bring their own tiles
 * (`keys`) and line of boxes (`line`). Its `choice` input is a list of
 * options, as in a practice question: tapping one checks it.
 *
 * The screen gives `steps` (the filled `guidedSteps` of the question) and
 * `check(step, answer)`, which says how a step went: 'right' or the name of a
 * mistake. With `figure` (from `figureFromDrawing`) the segment is the pupil's
 * own drawing; without it, the two parts are equal. When the last step is right, it sends `steps-done` with the result
 * of each step (see `stepResult`) and the level used.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';
import { answerOption } from '../answer-option/answer-option.js';
import { columnPanel, illustration } from '../illustration/illustration.js';
import {
  isDrag,
  numbersLeft,
  piecesLeft,
  placeLabel,
  solutionOpen,
  stepResult,
  stepsForLevel,
  writeLabel,
} from '../../progress/js/guided-steps.js';
import {
  writeGroups,
  writeOpened,
  writeSolvedOpened,
  writeSolvedGroups,
  writeTyped,
} from '../../progress/js/like-terms-steps.js';
import { writeProduct } from '../../progress/js/degree-steps.js';
import { DOWN, writeFraction } from '../../progress/js/polynomial-fractions.js';
import { figureFromDrawing } from '../../progress/js/segment-steps.js';

/** The places of the segment figure, as they are drawn: two parts on top,
 * the whole below. */
const PLACES = ['unknown', 'known', 'whole'];

/** The keys of each step with a `tiles` input, by rows: what is measured,
 * then the signs. `whole` and `known` are roles; see `tileValue`. */
const TILES = {
  relation: [['unknown', 'known', 'whole', '+', '=']],
  isolate: [
    ['unknown', 'whole', 'known'],
    ['+', '−', '='],
  ],
};

/** The equation already written on top of a `tiles` step: the one the step
 * before gives (ADR 0152). */
const WRITTEN = { isolate: ['unknown', '+', 'known', '=', 'whole'] };

/** Steps where a length is its number, not the name of its segment. */
const WITH_NUMBERS = ['isolate', 'answer'];

/** The `number` input of each step: the equation with its boxes and which
 * terms they are. `written` is the line on top, when it is another equation;
 * `says` is the segment a box measures, when its term is not a segment. */
const BOXES = {
  values: {
    equation: ['unknown', '+', 'known', '=', 'whole'],
    boxes: ['known', 'whole'],
  },
  // The midpoint: AC = □ + □, under the relation of the step before
  substitute: {
    written: ['whole', '=', 'known', '+', 'unknown'],
    equation: ['whole', '=', 'known', '+', 'unknown'],
    boxes: ['known', 'unknown'],
  },
  // The midpoint's result, under the sum with its numbers: AC = 4 + 4
  total: {
    written: ['whole', '=', 'known', '+', 'unknown'],
    numbered: ['known', 'unknown'],
    equation: ['whole', '=', 'result'],
    boxes: ['result'],
    says: 'whole',
  },
  answer: {
    written: ['unknown', '=', 'whole', '−', 'known'],
    equation: ['unknown', '=', 'result'],
    boxes: ['result'],
    says: 'unknown',
  },
};

/** The same tick mark on each half of a segment cut at its midpoint. */
const HALF_TICKS = ['start', 'end']
  .map(
    (half) =>
      `<span class="guided-steps__tick guided-steps__tick--${half}" aria-hidden="true"></span>`,
  )
  .join('');

export class GuidedSteps extends HTMLElement {
  /** @type {GuidedStepsData | undefined} */
  steps = undefined;

  /** How much help the whole problem gives: 1 (most), 2 or 3. */
  level = 1;

  /** Every step of the problem; `steps` keeps the ones this level shows. */
  allSteps = [];

  /** @type {(step: string, answer: unknown) => string} */
  check = () => 'wrong';

  /**
   * The pupil's own drawing as the figure (ADR 0151): its letters, the order
   * of the parts and the place of the middle point.
   * @type {import('../../progress/js/segment-steps.js').Figure | undefined}
   */
  figure = undefined;

  /**
   * A board to look at and use as the figure, such as the protractor of
   * class 75 (ADR 0165). It is made once by the screen: the steps draw
   * themselves again on each try, and the same board is put back so the
   * protractor stays where the pupil left it.
   * @type {HTMLElement | undefined}
   */
  boardElement = undefined;

  /**
   * Puts the drawing board of the `figure` input in `slot`. Each time the
   * pupil checks, it calls `send` with the drawing, as JSON, which says how it
   * went. The board marks its own mistakes.
   * @type {(slot: HTMLElement, send: (answer: string) => string) => void}
   */
  draw = () => {};

  /**
   * After checking, what to mark: on each place of the figure (`label`
   * input) or on each tile of the equation (`tiles` input).
   * @type {(step: string, answer: unknown) => Record<string, 'right' | 'wrong' | null> | ('wrong' | null)[]}
   */
  marks = () => ({});

  /** The ✓ or ✗ on each place since the last check, or null. */
  placeMarks = {};

  /** Index of the step being solved. */
  current = 0;

  /** How each step went so far: answers sent, tries, whether the solution was seen. */
  tries = [];

  /** The number on each place of the figure. */
  labels = { unknown: null, known: null, whole: null };

  /** The tiles of the equation being written, in order. */
  tiles = [];

  /** The ✗ on each tile of the equation since the last check, or null. */
  tileMarks = [];

  /** What is written in each box of the `number` input. */
  values = {};

  /** The key of the option tapped on a `choice` step, or null. */
  choice = null;

  /** The options of the `choice` input already tried, marked wrong. */
  choiceMarks = {};

  /** The ✗ on each box since the last check, or null. */
  valueMarks = {};

  /** The equations each solved step leaves, by its index. */
  solved = [];

  /** The number tapped, waiting for its place, or null. */
  chosen = null;

  /** What the line under the current step says after «No sé», or ''. */
  feedback = '';

  /** Why the last answer is wrong, shown in the bottom panel, or ''. */
  mistake = '';

  /** The number being dragged: its button and where the finger touched. */
  drag = undefined;

  /** True right after a drop, so the tap that follows it is ignored. */
  dropped = false;

  constructor() {
    super();
    this.addEventListener('click', (event) => this.onTap(event));
    this.addEventListener('pointerdown', (event) => this.onGrab(event));
    this.addEventListener('pointermove', (event) => this.onDrag(event));
    this.addEventListener('pointerup', (event) => this.onDrop(event));
    this.addEventListener('pointercancel', () => {
      // Not the board's: drawing everything again would erase it
      if (this.drag) this.cancelDrag();
    });
    this.addEventListener('input', (event) => this.onType(event));
    this.addEventListener('keydown', (event) => this.onEnter(event));
  }

  /**
   * Starts the first time it is on the screen. Put back once finished, it
   * keeps what the pupil did: the figure and the equations stay.
   */
  connectedCallback() {
    if (this.tries.length === 0) {
      // A step alone may start with numbers already on the figure (ADR 0152)
      if (this.steps.labels) this.labels = { ...this.steps.labels };
      this.allSteps = this.steps.steps;
      this.start(this.level);
    }
    this.render();
  }

  /** Starts the problem from its first step, with the help of `level`. */
  start(level) {
    this.level = level;
    this.steps = {
      ...this.steps,
      steps: stepsForLevel(this.allSteps, level),
    };
    this.current = 0;
    this.values = {};
    this.valueMarks = {};
    this.feedback = '';
    this.mistake = '';
    this.tries = this.steps.steps.map(() => ({
      attempts: 0,
      wrongTries: 0,
      gaveUp: false,
      shown: false,
    }));
  }

  /**
   * Draws everything again, then gives the focus back to the button that had
   * it, so a keyboard or screen reader does not lose its place.
   */
  render() {
    const focused = document.activeElement?.closest('[data-key]')?.dataset.key;
    const { steps } = this.steps;
    // A step alone is the whole task: no numbered list (ADR 0152)
    const list =
      steps.length === 1
        ? this.drawStep(steps[0], 0, 'div')
        : /* HTML */ `<ol class="guided-steps__list">
            ${steps.map((step, index) => this.drawStep(step, index)).join('')}
          </ol>`;
    // While drawing there is no figure yet: it would give the drawing away
    const isDrawing = steps[this.current]?.input === 'figure';
    const isAnswerOnly = this.level === 3;
    const seeSteps =
      isAnswerOnly && this.current === 0
        ? /* HTML */ `<button
            class="guided-steps__text-button"
            type="button"
            data-key="see-steps"
            data-action="see-steps"
          >
            ${t('steps.see-steps')}
          </button>`
        : '';
    // A drawing of its own stays at every level: the problem is in it. Then
    // the segment figure is not built, since it needs the names of the points
    let figure = '';
    if (this.boardElement) {
      figure = '<div class="guided-steps__picture"></div>';
    } else if (this.steps.columns) {
      // Once all is answered, the finished sum stays on top
      figure = this.current < steps.length ? '' : this.drawColumns();
    } else if (this.steps.illustration) {
      figure = `<div class="guided-steps__picture">${illustration(this.steps.illustration)}</div>`;
    } else if (!isDrawing && !isAnswerOnly) {
      figure = this.drawFigure();
    }
    this.classList?.toggle('guided-steps--cards', Boolean(this.steps.isCards));
    this.innerHTML = /* HTML */ `
      ${figure} ${list} ${seeSteps} ${this.mistake ? this.drawMistake() : ''}
    `;
    // The same board each time: its protractor must not go back to the start
    if (this.boardElement) {
      this.querySelector('.guided-steps__picture').append(this.boardElement);
      if (['trace', 'bisect'].includes(steps[this.current]?.input)) {
        this.boardElement.addEventListener(
          'board-change',
          this.openCheckOnTrace,
        );
      }
    }
    if (isDrawing) {
      const slot = this.querySelector('.guided-steps__draw');
      this.draw(slot, (answer) => this.checkFigure(answer));
    } else if (this.figure) this.placeFigure();
    if (focused) this.querySelector(`[data-key="${focused}"]`)?.focus();
  }

  /**
   * Gives each part its share of the width and puts the middle point where
   * they meet. Set from JS: the numbers come from the pupil's drawing.
   */
  placeFigure() {
    const { middle } = this.figure;
    const { style } = this.querySelector('.guided-steps__figure');
    style.setProperty(
      '--_columns',
      `minmax(0, ${middle}fr) minmax(0, ${1 - middle}fr)`,
    );
    style.setProperty('--_middle', middle);
  }

  /** The segment with its three points and a brace on each part. */
  drawFigure() {
    const { names } = this.steps;
    const points = this.figure?.points ?? this.steps.points;
    const [left, right] = this.figure?.parts ?? this.steps.parts ?? PLACES;
    const isLabeling = this.steps.steps[this.current]?.input === 'label';
    const brace = (place) => {
      const number = this.labels[place];
      const name = `${t('steps.segment')} ${names[place]}`;
      const value = number ?? t('steps.empty');
      const mark = this.placeMarks[place];
      const said = mark ? `, ${t(`steps.mark-${mark}`)}` : '';
      // Once the data are on the figure, «?» shows what is to be found. Not
      // before: it would say where no number goes
      const asked = this.steps.asked ?? 'unknown';
      const isAsked = !isLabeling && place === asked && number === null;
      // Once solved, the result takes the place of the «?»
      const found = place === asked ? this.foundLength() : null;
      return /* HTML */ `
        <button
          class="guided-steps__brace guided-steps__brace--${place}"
          type="button"
          data-key="place-${place}"
          data-place="${place}"
          aria-label="${name}: ${found === null ? value : found}${said}"
          ${isLabeling ? '' : 'disabled'}
        >
          <span
            class="guided-steps__slot${isAsked && found === null ? ' guided-steps__slot--asked' : ''}"
            >${
              found === null
                ? isAsked
                  ? '?'
                  : this.drawPlaced(place)
                : `<span class="drag-chip guided-steps__chip">${found}${this.drawMark('right')}</span>`
            }</span
          >
        </button>
      `;
    };
    return /* HTML */ `
      <div
        class="guided-steps__figure"
        role="group"
        aria-label="${t('steps.figure')}"
      >
        ${brace(left)} ${brace(right)}
        <div class="guided-steps__segment">
          ${points.map((point) => `<span class="guided-steps__point">${point}</span>`).join('')}
          ${this.steps.isHalved ? HALF_TICKS : ''}
        </div>
        ${brace('whole')}
      </div>
    `;
  }

  /**
   * The length the problem asked for, once its result step is right; before
   * that, null.
   */
  foundLength() {
    const { steps, numbers, asked } = this.steps;
    const isSolved =
      this.current === steps.length &&
      ['total', 'answer'].includes(steps.at(-1).step);
    if (!isSolved) return null;
    return asked === 'whole' ? numbers.whole : numbers.whole - numbers.known;
  }

  /**
   * A finished step, with what it gave. A step alone is a card with its
   * question; in the list the short label is enough.
   */
  drawDone(step, index, tag) {
    const isAlone = tag === 'div';
    const title = this.level === 2 ? step.label : step.question;
    const isLast = index === this.steps.steps.length - 1;
    // An option chosen is a sentence: it may break like any text
    const equations = (this.solved[index] ?? [])
      .map((tiles) =>
        typeof tiles === 'string' ? tiles : this.drawEquation(tiles),
      )
      .join(', ');
    const done = /* HTML */ `<span
      class="guided-steps__done"
      role="img"
      aria-label="${t('steps.done')}"
    >
      ${icon(isAlone ? 'circle-check' : 'checkmark')}
    </span>`;
    const heading = isAlone
      ? `${done} ${title}`
      : `${done} <span>${index + 1}. ${step.label}</span>`;
    return /* HTML */ `
      <${tag}
        class="guided-steps__step guided-steps__step--done${!isAlone && isLast ? ' guided-steps__step--result' : ''}"
      >
        <p class="guided-steps__question">${heading}</p>
        ${equations ? `<p class="guided-steps__solved"><span>${equations}</span></p>` : ''}
      </${tag}>
    `;
  }

  /**
   * One step: done, current, or still to come. In the list it is an `li`;
   * a step alone goes in a `div`.
   */
  drawStep(step, index, tag = 'li') {
    const title = this.level === 2 ? step.label : step.question;
    if (index < this.current) return this.drawDone(step, index, tag);
    const numbered = tag === 'li' ? `${index + 1}. ${title}` : title;
    if (index > this.current) {
      if (this.steps.isCards) {
        return /* HTML */ `
          <${tag} class="guided-steps__step guided-steps__step--next">
            <span class="guided-steps__number">${index + 1}</span>
            <p class="guided-steps__question">${title}</p>
          </${tag}>
        `;
      }
      return /* HTML */ `
        <${tag} class="guided-steps__step">
          <p class="guided-steps__question">${numbered}</p>
        </${tag}>
      `;
    }
    // The board has its own «Comprobar»; no solution and no «No sé»
    if (step.input === 'figure') {
      return /* HTML */ `
        <${tag} class="guided-steps__step guided-steps__step--current">
          <p class="guided-steps__question">${numbered}</p>
          <div class="guided-steps__draw"></div>
        </${tag}>
      `;
    }
    // An exam drawing already answered: the board says it all
    if (this.isDone && step.input === 'trace') return '';
    const tries = this.tries[index];
    const canSee = !this.mistake && this.canSeeSolution();
    return /* HTML */ `
      <${tag} class="guided-steps__step guided-steps__step--current">
        ${
          this.steps.columns
            ? `<p class="guided-steps__question">${step.question}</p>${this.drawColumns(step)}`
            : this.drawHead(step, index, numbered)
        }
        ${step.input === 'label' ? this.drawNumbers(step) : ''}
        ${step.input === 'tiles' ? this.drawTiles(step) : ''}
        ${step.input === 'number' ? this.drawBoxes(step) : ''}
        ${step.input === 'choice' ? this.drawChoices(step) : ''}
        ${this.isDone ? '' : this.drawActions(step, canSee)}
        <div class="guided-steps__feedback" role="status">
          ${this.feedback ? `<p>${this.feedback}</p>` : ''}
          ${tries.shown ? `<p class="guided-steps__solution">${step.solution}</p>` : ''}
        </div>
      </${tag}>
    `;
  }

  /**
   * What goes on top of the current step: its tag and question. A card has its
   * number there.
   */
  drawHead(step, index, numbered) {
    const tag =
      this.level === 2 || !step.label
        ? ''
        : `<span class="guided-steps__tag">${step.label}</span>`;
    if (!this.steps.isCards) {
      return `${tag} ${numbered ? `<p class="guided-steps__question">${numbered}</p>` : ''}`;
    }
    return /* HTML */ `
      <div class="guided-steps__head">
        <span class="guided-steps__number">${index + 1}</span>
        ${tag}
      </div>
      <p class="guided-steps__question">${step.question}</p>
    `;
  }

  /**
   * The sum in columns of a problem that has one. The first two steps answer a
   * column each, in its own box.
   * @param {object} [step] - The step in turn; none once all is answered.
   * @returns {string} HTML of the panel.
   */
  drawColumns(step) {
    const { letters, rows } = this.steps.columns;
    const active = step ? ['first', 'second'].indexOf(step.step) : -1;
    const results = letters.map((_, col) => {
      if (col < this.current) return this.solved[col][0];
      if (col !== active) return '?';
      return this.tiles.length
        ? this.drawWritten(step, this.tiles)
        : t('steps.type-here');
    });
    const headers = letters.map(
      (letter) => `${t('steps.column-with')} <i>${letter}</i>`,
    );
    return columnPanel({ headers, rows, results, active });
  }

  /** ⌫: takes back the last tile. */
  drawErase() {
    return /* HTML */ `
      <button
        class="guided-steps__erase"
        type="button"
        data-key="erase"
        data-action="erase"
        aria-label="${t('steps.erase')}"
        ${this.tiles.length ? '' : 'disabled'}
      >
        ${icon('backspace')}
      </button>
    `;
  }

  /** The buttons under the current step: check, «no sé» and the solution. */
  drawActions(step, canSee) {
    return /* HTML */ `
      <div class="guided-steps__actions">
        ${
          // An option is checked when tapped, as in any practice question
          step.input === 'choice'
            ? ''
            : /* HTML */ `<button
                class="flat-button guided-steps__check"
                type="button"
                data-key="check"
                data-action="check"
                ${this.hasAnswer(step) ? '' : 'disabled'}
              >
                ${t('practice.check')}
              </button>`
        }
        ${
          // An exam gives no help (ADR 0129)
          this.steps.oneTry
            ? ''
            : /* HTML */ `<button
                class="guided-steps__text-button guided-steps__dont-know"
                type="button"
                data-key="dont-know"
                data-action="dont-know"
              >
                ${t('steps.dont-know')}
              </button>`
        }
        ${
          canSee
            ? /* HTML */ `<button
                class="guided-steps__text-button"
                type="button"
                data-key="solution"
                data-action="solution"
              >
                ${t('steps.see-solution')}
              </button>`
            : ''
        }
      </div>
    `;
  }

  /** Whether the pupil has earned the solved step and not opened it yet. */
  canSeeSolution() {
    const tries = this.tries[this.current];
    return !tries.shown && solutionOpen(tries.wrongTries, tries.gaveUp);
  }

  /**
   * A wrong answer, in a panel at the bottom as big as the one for a right
   * one, so it is not missed. It goes away when the answer changes.
   */
  drawMistake() {
    const solution = this.canSeeSolution()
      ? /* HTML */ `<button
          class="flat-button guided-steps__panel-solution"
          type="button"
          data-key="solution"
          data-action="solution"
        >
          ${t('steps.see-solution')}
        </button>`
      : '';
    return /* HTML */ `
      <div class="guided-steps__panel" role="alert">
        <p class="guided-steps__verdict">${icon('x')} ${t('steps.not-yet')}</p>
        <p>${this.mistake}</p>
        <div class="guided-steps__panel-actions">
          ${solution}
          <button
            class="flat-button guided-steps__retry"
            type="button"
            data-key="retry"
            data-action="retry"
          >
            ${t('steps.retry')}
          </button>
        </div>
      </div>
    `;
  }

  /**
   * The number on a place, as a piece that can be dragged again to another
   * place, or out of the figure to send it back to the row. After checking,
   * its ✓ or ✗ goes inside it, right after the number.
   */
  drawPlaced(place) {
    const number = this.labels[place];
    if (number === null) return '';
    const isLabeling = this.steps.steps[this.current]?.input === 'label';
    // Once the step is done it stays, but it can no longer be dragged
    const drags = isLabeling
      ? `data-number="${number}" data-from="${place}"`
      : '';
    return /* HTML */ `<span
      class="drag-chip guided-steps__chip guided-steps__chip--placed"
      ${drags}
      >${number}${this.drawMark(this.placeMarks[place])}</span
    >`;
  }

  /** The ✓ or ✗ of a checked piece; the icon says it too, not only the color. */
  drawMark(mark) {
    if (!mark) return '';
    const name = mark === 'right' ? 'checkmark' : 'x';
    return `<span class="guided-steps__mark guided-steps__mark--${mark}">${icon(name)}</span>`;
  }

  /** How a tile reads: a segment by its letters, a sign as it is. */
  tileText(tile) {
    if (tile === DOWN) return t('steps.down');
    return this.steps.names[tile] ?? tile;
  }

  /**
   * The tile a role stands for on a step: once the lengths are in the
   * equation, `known` is its number.
   */
  tileValue(step, tile) {
    if (!WITH_NUMBERS.includes(step.step)) return tile;
    return this.steps.numbers[tile] ?? tile;
  }

  /**
   * An equation as one piece of text: the spaces are hard ones, so it never
   * breaks in two lines. A wrong tile gets its own class.
   */
  drawEquation(tiles, marks = []) {
    const terms = tiles
      .map((tile, index) => {
        const mark = marks[index];
        const marked = mark ? ` guided-steps__term--${mark}` : '';
        return `<span class="guided-steps__term${marked}">${this.tileText(tile)}</span>`;
      })
      .join('\u00a0');
    return `<span class="guided-steps__math">${terms}</span>`;
  }

  /** The line a right step of tiles leaves under its name. */
  solvedLine(step) {
    const written = this.tiles.map((tile) => this.tileText(tile));
    if (step.groups) return writeSolvedGroups(written);
    if (step.given) return writeSolvedOpened(step.given, written);
    // Exercise 1.11: what was typed stays in its place of the fraction
    if (step.fraction) return writeFraction(step.fraction, this.tiles, true);
    return step.isTyped ? this.drawWritten(step, this.tiles) : this.tiles;
  }

  /**
   * What the tiles say: two parentheses to fill (`groups`), a result typed
   * key by key (`isTyped`) or an equation, tile by tile.
   */
  drawWritten(step, tiles, marks = []) {
    if (step.groups) {
      return writeGroups(
        tiles.map((tile) => this.tileText(tile)),
        marks,
      );
    }
    if (step.given) {
      return writeOpened(
        step.given,
        tiles.map((tile) => this.tileText(tile)),
        marks,
      );
    }
    // Exercise 1.11: each step writes in its place, above or below the bar
    if (step.fraction) return writeFraction(step.fraction, tiles);
    if (step.isProduct) {
      return `<span class="guided-steps__math">${writeProduct(tiles)}</span>`;
    }
    if (step.isTyped) {
      return `<span class="guided-steps__math">${writeTyped(tiles)}</span>`;
    }
    return this.drawEquation(tiles, marks);
  }

  /**
   * The equation being written, like the screen of a calculator, with ⌫ to
   * erase the last tile; below it, a key for each tile. A tile used once is
   * greyed out: each one goes once in the equation. With `moves`, it leaves
   * its place instead, so it is never seen twice.
   */
  drawTiles(step) {
    const rows = (step.keys ?? TILES[step.step] ?? []).map((row) =>
      row.map((tile) => this.tileValue(step, tile)),
    );
    // In the list, the line before is already written by its step
    const isAlone = this.steps.steps.length === 1;
    const given = isAlone ? WRITTEN[step.step] : undefined;
    const before = given?.map((tile) => this.tileValue(step, tile));
    const said = this.tiles.map((tile) => this.tileText(tile)).join(' ');
    // The empty parentheses already say what to do
    const written =
      this.tiles.length || step.groups || step.given || step.fraction
        ? this.drawWritten(step, this.tiles, this.tileMarks)
        : `<span class="guided-steps__placeholder">${t(step.isTyped ? 'steps.type-how' : 'steps.tiles-how')}</span>`;
    const isGone = (tile) => step.moves && this.tiles.includes(tile);
    // A sum of three parts needs «+» twice: a step with its own keys allows it
    const isUsed = (tile) =>
      !step.isTyped &&
      this.tiles.includes(tile) &&
      !(step.keys && tile === '+');
    const key = (tile) => /* HTML */ `
      <button
        class="drag-chip guided-steps__key${isGone(tile) ? ' guided-steps__key--gone' : ''}"
        type="button"
        data-key="tile-${tile}"
        data-tile="${tile}"
        ${isUsed(tile) ? 'disabled' : ''}
      >
        ${this.tileText(tile)}
      </button>
    `;
    return /* HTML */ `
      ${before ? `<p class="guided-steps__solved">${this.drawEquation(before)}</p>` : ''}
      ${
        // A column is answered in its own box, not on a line apart
        this.steps.columns && step.step !== 'conclusion'
          ? ''
          : /* HTML */ `<div
              class="guided-steps__display${this.mistake ? ' guided-steps__display--wrong' : ''}"
            >
              <p
                class="guided-steps__equation"
                aria-label="${t('steps.equation')}: ${said}"
              >
                ${written}
              </p>
              ${this.steps.isCards ? '' : this.drawErase()}
            </div>`
      }
      <div
        class="guided-steps__keys"
        role="group"
        aria-label="${t('steps.tiles')}"
      >
        ${rows
          .map((row) => {
            const keys = row.map((one) =>
              one === '⌫' ? this.drawErase() : key(one),
            );
            return `<div class="guided-steps__row">${keys.join('')}</div>`;
          })
          .join('')}
      </div>
    `;
  }

  /**
   * The equation written before and, under it, the line with a box to type
   * in where each number goes, like in the notebook.
   */
  drawBoxes(step) {
    const { equation, boxes, written, says, numbered, bare, said } =
      lineOf(step);
    // In the list, a `written` line is already there from the step before
    // At level 3 it would give the method away
    const isRepeated =
      written && (this.steps.steps.length > 1 || this.level === 3);
    const before = (written ?? equation).map((tile) =>
      numbered?.includes(tile)
        ? this.steps.numbers[tile]
        : this.tileValue(step, tile),
    );
    const term = (tile) => {
      if (!boxes.includes(tile)) return this.tileText(tile);
      const mark = this.valueMarks[tile];
      const heard = mark ? `, ${t(`steps.mark-${mark}`)}` : '';
      const name =
        said ?? `${t('steps.segment')} ${this.tileText(says ?? tile)}`;
      return /* HTML */ `<input
          class="guided-steps__box${mark ? ` guided-steps__box--${mark}` : ''}"
          type="text"
          inputmode="numeric"
          maxlength="3"
          autocomplete="off"
          data-key="box-${tile}"
          data-box="${tile}"
          value="${this.values[tile] ?? ''}"
          aria-label="${name}${heard}"
        />${this.drawMark(mark)}`;
    };
    // `bare`: the line with boxes says it all, nothing goes on top
    return /* HTML */ `
      ${isRepeated || bare ? '' : `<p class="guided-steps__solved">${this.drawEquation(before)}</p>`}
      <p class="guided-steps__boxes">
        ${equation.map((tile) => `<span>${term(tile)}</span>`).join('')}
      </p>
    `;
  }

  /**
   * A digit typed in a box. Nothing is drawn again, so the keyboard stays
   * open; only that box loses its ✗ and «Comprobar» is turned on or off.
   */
  onType(event) {
    const box = event.target.closest('[data-box]');
    if (!box) return;
    box.value = box.value.replace(/\D/g, '');
    const place = box.dataset.box;
    this.values[place] = box.value;
    this.valueMarks[place] = null;
    box.classList.remove('guided-steps__box--wrong');
    box.parentElement.querySelector('.guided-steps__mark')?.remove();
    this.mistake = '';
    this.querySelector('.guided-steps__panel')?.remove();
    const step = this.steps.steps[this.current];
    this.querySelector('[data-action="check"]').disabled =
      !this.hasAnswer(step);
  }

  /** The «enter» key of the phone: to the next empty box, or check. */
  onEnter(event) {
    if (event.key !== 'Enter' || !event.target.matches('[data-box]')) return;
    const empty = [...this.querySelectorAll('[data-box]')].find(
      (box) => box.value === '',
    );
    if (empty) empty.focus();
    else this.querySelector('[data-action="check"]').click();
  }

  /**
   * The options of a `choice` step, as in a practice question. One already
   * tried keeps its mark and can no longer be tapped.
   */
  drawChoices(step) {
    const options = step.options
      .map(({ key, text }, index) => {
        const state = this.choiceMarks[key] ? 'wrong' : 'default';
        return answerOption(text, state, 'ABCDEF'[index]);
      })
      .join('');
    return `<div class="guided-steps__options">${options}</div>`;
  }

  /** The numbers still to place, to drag (or tap) onto the figure. */
  drawNumbers(step) {
    const { whole, known } = this.steps.numbers;
    // A number that goes on two places has two pieces
    const left = step.times
      ? piecesLeft(known, step.times, this.labels)
      : numbersLeft([whole, known], this.labels);
    const chip = (number) => /* HTML */ `
      <button
        class="drag-chip guided-steps__chip"
        type="button"
        data-key="number-${number}"
        data-number="${number}"
        aria-pressed="${this.chosen === number}"
      >
        ${number}
      </button>
    `;
    return /* HTML */ `
      <p class="guided-steps__how">${t('steps.label-how')}</p>
      <div
        class="guided-steps__chips"
        role="group"
        aria-label="${t('steps.numbers')}"
      >
        ${left.map(chip).join('')}
      </div>
    `;
  }

  /** Whether there is something to check on the current step. */
  hasAnswer(step) {
    if (step.input === 'label') {
      return PLACES.some((place) => this.labels[place] !== null);
    }
    if (step.input === 'tiles') return this.tiles.length > 0;
    if (step.input === 'number') {
      return lineOf(step).boxes.every((box) => this.values[box]);
    }
    // Drawing: the side has to leave where it started
    if (step.input === 'trace') {
      const traced = this.boardElement?.tracedDegrees;
      return traced !== undefined && traced !== this.steps.traceStart;
    }
    // The compass: the ray has to be drawn
    if (step.input === 'bisect') {
      return this.boardElement?.drawnConstruction !== undefined;
    }
    return false;
  }

  /**
   * Opens «Comprobar» when the pupil moves the side. The board is not drawn
   * again (it would let go of the finger), only the button changes.
   */
  openCheckOnTrace = () => {
    const button = /** @type {HTMLButtonElement | null} */ (
      this.querySelector('[data-action="check"]')
    );
    const step = this.steps.steps[this.current];
    if (button && step) button.disabled = !this.hasAnswer(step);
  };

  /** A finger (or the mouse) touches a number: it may be a tap or a drag. */
  onGrab(event) {
    if (event.target.closest('.guided-steps__draw')) return;
    const chip = event.target.closest('[data-number]');
    if (!chip) return;
    // Every move goes to the number, even when the finger leaves it
    chip.setPointerCapture(event.pointerId);
    this.drag = { chip, x: event.clientX, y: event.clientY, moving: false };
  }

  /** The number follows the finger and the brace under it is marked. */
  onDrag(event) {
    if (!this.drag) return;
    const dx = event.clientX - this.drag.x;
    const dy = event.clientY - this.drag.y;
    if (!this.drag.moving && !isDrag(dx, dy)) return;
    this.drag.moving = true;
    this.drag.chip.classList.add('drag-chip--dragging');
    this.drag.chip.style.translate = `${dx}px ${dy}px`;
    const over = this.braceAt(event);
    for (const brace of this.querySelectorAll('[data-place]')) {
      brace.classList.toggle('guided-steps__brace--over', brace === over);
    }
  }

  /** The finger lets go: on a brace the number stays there, else it goes back. */
  onDrop(event) {
    if (!this.drag?.moving) {
      this.drag = undefined;
      return;
    }
    const brace = this.braceAt(event);
    const { number, from } = this.drag.chip.dataset;
    if (brace) {
      const place = brace.dataset.place;
      // Dragged from another place: it leaves that one
      const labels = from ? writeLabel(this.labels, from, null) : this.labels;
      this.setLabels(this.put(labels, place, Number(number)));
    } else if (from) {
      // Dragged out of the figure: it goes back to the row
      this.setLabels(writeLabel(this.labels, from, null));
    }
    this.chosen = null;
    this.drag = undefined;
    this.dropped = true;
    this.render();
  }

  /** The drag stopped by the phone, such as a call: the number goes back. */
  cancelDrag() {
    this.drag = undefined;
    this.render();
  }

  /** The labels with a number on a place, as the current step allows. */
  put(labels, place, number) {
    const { times } = this.steps.steps[this.current];
    return (times ? writeLabel : placeLabel)(labels, place, number);
  }

  /**
   * Changes the numbers on the figure. A place that changed loses its mark:
   * it has not been checked yet. The others keep theirs.
   */
  setLabels(labels) {
    for (const place of PLACES) {
      if (labels[place] === this.labels[place]) continue;
      this.placeMarks[place] = null;
      this.mistake = '';
    }
    this.labels = labels;
  }

  /** Changes the equation: its tiles move, so their marks go away. */
  setTiles(tiles) {
    this.tiles = tiles;
    this.tileMarks = [];
    this.mistake = '';
  }

  /** The brace under the finger, or null. */
  braceAt(event) {
    const below = document.elementFromPoint(event.clientX, event.clientY);
    const brace = below?.closest('[data-place]');
    return brace && !brace.disabled ? brace : null;
  }

  /** One listener for every button: the data on the button says what it is. */
  onTap(event) {
    // A drop also ends in a click on the number: it is not a tap
    if (this.dropped) {
      this.dropped = false;
      return;
    }
    // The board handles its own taps; drawing again would erase it
    if (event.target.closest('.guided-steps__draw')) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const { number, place, tile, action } = button.dataset;
    if (button.matches('.answer-option')) {
      // The option has its text as value; the check reads its key
      const { options } = this.steps.steps[this.current];
      this.choice = options.find(({ text }) => text === button.value).key;
      this.checkStep();
    } else if (tile !== undefined) {
      // The attribute is text: a number goes back to being a number
      const isNumber = /^\d+$/.test(tile);
      this.setTiles([...this.tiles, isNumber ? Number(tile) : tile]);
    } else if (action === 'erase') {
      this.setTiles(this.tiles.slice(0, -1));
    } else if (number !== undefined) {
      const tapped = Number(number);
      this.chosen = this.chosen === tapped ? null : tapped;
    } else if (place !== undefined) {
      this.setLabels(this.put(this.labels, place, this.chosen));
      this.chosen = null;
    } else if (action === 'see-steps') {
      this.start(2);
    } else if (action === 'check') {
      this.checkStep();
    } else if (action === 'retry') {
      this.mistake = '';
    } else if (action === 'dont-know') {
      this.mistake = '';
      this.tries[this.current].gaveUp = true;
      this.feedback = t('steps.dont-know-help');
    } else if (action === 'solution') {
      this.mistake = '';
      this.feedback = '';
      this.tries[this.current].shown = true;
    }
    this.render();
  }

  /** What the pupil did on the current step, as its check reads it. */
  answerOf(step) {
    if (step.input === 'tiles') return this.tiles;
    if (step.input === 'label') return this.labels;
    if (step.input === 'choice') return this.choice;
    // What was drawn is read from the board, as degrees
    if (step.input === 'trace') {
      return { result: this.boardElement.tracedDegrees };
    }
    // The compass: the angle, the arcs' openings and the ray, as the board saw them
    if (step.input === 'bisect') return this.boardElement.drawnConstruction;
    const { boxes } = lineOf(step);
    return Object.fromEntries(
      boxes.map((box) => [box, Number(this.values[box])]),
    );
  }

  /**
   * Checks the drawing: when right, it becomes the figure and the next step
   * opens.
   * @param {string} answer - The drawing, as JSON.
   * @returns {string} 'right' or the name of the mistake.
   */
  checkFigure(answer) {
    const tries = this.tries[this.current];
    tries.attempts += 1;
    const result = this.check('draw', answer);
    if (result !== 'right') {
      tries.wrongTries += 1;
      return result;
    }
    // The midpoint's drawing says what it means: EM = MF
    if (this.steps.isHalved) {
      this.solved[this.current] = [['known', '=', 'unknown']];
    }
    this.figure = figureFromDrawing(
      JSON.parse(answer),
      this.steps.points,
      this.steps.parts,
    );
    this.current += 1;
    this.render();
    return result;
  }

  /** Checks the current step: right moves on, a mistake says why. */
  checkStep() {
    const step = this.steps.steps[this.current];
    const tries = this.tries[this.current];
    tries.attempts += 1;
    const answer = this.answerOf(step);
    const result = this.check(step.step, answer);
    // Right or wrong, it is over: what was answered stays, but cannot change
    if (this.steps.oneTry) {
      this.isDone = true;
      this.inert = true;
      this.render();
      this.dispatchEvent(new CustomEvent('steps-done', { detail: { result } }));
      return;
    }
    const marks = this.marks(step.step, answer);
    if (step.input === 'tiles') this.tileMarks = marks;
    else if (step.input === 'number') this.valueMarks = marks;
    else if (step.input === 'label') this.placeMarks = marks;
    if (result !== 'right') {
      if (step.input === 'choice') this.choiceMarks[answer] = 'wrong';
      tries.wrongTries += 1;
      // The text of that mistake says why; a mistake with no text, just «not yet»
      this.mistake = step.ifMistake[result] ?? t('steps.wrong');
      this.feedback = '';
      return;
    }
    this.feedback = '';
    this.mistake = '';
    // The equation stays written under its step, like in the notebook
    if (step.input === 'tiles') {
      this.solved[this.current] = [this.solvedLine(step)];
      this.setTiles([]);
    } else if (step.input === 'choice') {
      // The option chosen stays, as a line of the notebook
      const chosen = step.options.find(({ key }) => key === answer);
      this.solved[this.current] = [chosen.text];
      this.choiceMarks = {};
    } else if (
      step.input === 'number' ||
      step.input === 'trace' ||
      step.input === 'bisect'
    ) {
      const { equation } = lineOf(step);
      this.solved[this.current] = [
        equation.map((tile) => answer[tile] ?? tile),
      ];
      this.values = {};
      this.valueMarks = {};
    } else {
      // The data: what each segment measures
      const { whole, known } = this.steps.numbers;
      this.solved[this.current] = step.times
        ? [
            ['known', '=', known],
            ['unknown', '=', known],
          ]
        : [
            ['whole', '=', whole],
            ['known', '=', known],
          ];
    }
    this.current += 1;
    if (this.current === this.steps.steps.length) {
      const results = this.tries.map(stepResult);
      this.dispatchEvent(
        new CustomEvent('steps-done', {
          detail: { level: this.level, results },
        }),
      );
    }
  }
}

customElements.define('guided-steps', GuidedSteps);

/**
 * The line of boxes of a `number` step: its own, or the one of its name.
 * @param {{ step: string, line?: object }} step
 * @returns {{ equation: (string | number)[], boxes: string[],
 *   written?: (string | number)[], numbered?: string[], says?: string,
 *   bare?: boolean, said?: string }} The line.
 */
function lineOf(step) {
  return step.line ?? BOXES[step.step];
}

/**
 * @typedef {object} GuidedStepsData
 * @property {string[]} points - Letters of the points, in order.
 * @property {Record<string, string>} names - Name of each segment by role.
 * @property {{ whole: number, known: number }} numbers - The lengths given.
 * @property {string[]} [parts] - The roles of the two parts, left to right.
 * @property {boolean} [isHalved] - True to put a tick mark on each half.
 * @property {string} [asked] - The role with «?» on the figure; `unknown` if
 *   not given.
 * @property {Record<string, number | null>} [labels] - The numbers already on
 *   the figure when it starts, for a step alone (ADR 0152).
 * @property {{ step: string, input: string, question: string, label: string,
 *   solution?: string, ifMistake: Record<string, string>,
 *   keys?: (string | number)[][], line?: object,
 *   options?: { key: string, text: string }[], isAnswer?: boolean }[]} steps
 *   The filled steps.
 * @property {string | object} [illustration] - A drawing of its own instead
 *   of the figure (ADR 0154).
 */
