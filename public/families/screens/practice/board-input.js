/**
 * @file Questions with the geometry board (ADR 0149): drag P (class 72), draw
 * a line or only look at a figure (class 70), draw a segment with the ruler
 * (class 71).
 */

import { t } from '../../../js/i18n/es.js';
import { nextLetter } from '../../../progress/js/geometry.js';
import '../../../components/board/board.js';

/** @typedef {import('../../../progress/js/practice.js').PracticeQuestion} PracticeQuestion */
/** @typedef {import('../../../components/board/board.js').BalamBoard} BalamBoard */

/**
 * Draws the place of the board and, before answering, «Comprobar». When a
 * line has to be drawn, the button waits for one.
 * @param {PracticeQuestion} question
 * @param {string | number} chosen - The answer, or empty before answering.
 * @returns {string} HTML.
 */
export function drawBoard(question, chosen) {
  // Drawing: nothing to check until something is drawn
  const draws = ['line', 'segment'].includes(question.boardPlay.goal);
  const waits = draws ? 'disabled' : '';
  return /* HTML */ `
    <div class="practice__board"></div>
    ${
      chosen === ''
        ? `<button class="flat-button practice__check" type="button" ${waits}>${t('practice.check')}</button>`
        : ''
    }
  `;
}

/**
 * Puts on the screen the board the child answers on. Once answered, it shows
 * what was done and cannot be changed.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question
 * @param {string | number} chosen - The answer, or empty before answering.
 * @param {(choice: string) => void} onCheck - Gets the answer, see `boardPlay`.
 */
export function listenBoard(app, question, chosen, onCheck) {
  const { goal } = question.boardPlay;
  if (goal === 'place') {
    listenPlace(app, question, chosen, onCheck);
  } else if (goal === 'line' || goal === 'segment') {
    listenDraw(app, question, chosen, onCheck);
  } else listenDrag(app, question, chosen, onCheck);
}

/**
 * Puts on the screen a board only to look at: points and a line, or a segment
 * with a ruler.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - With `boardFigure`.
 */
export function showBoardFigure(app, question) {
  const { points, line, segment, ruler } = question.boardFigure;
  const kind = segment ? 'segment' : 'line';
  const { board, inPixels } = newBoard(app, kind);
  if (ruler) addRuler(board, ruler, inPixels);
  board.points = points.map(inPixels);
  board.lines = [
    {
      kind,
      points: (segment ?? line).map((index) => board.points[index]),
      ...(kind === 'line' && { name: 'ℓ' }),
    },
  ];
  board.locked = true;
  app.querySelector('.practice__board').append(board);
}

/** Drag P and check (class 72). */
function listenDrag(app, question, chosen, onCheck) {
  const { a, b, start, ends } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'move');
  let left = start;
  if (chosen !== '') {
    const [x, y] = String(chosen).split(',').map(Number);
    left = { x, y };
  }
  board.points = [
    inPixels({ name: ends[0], ...a }),
    inPixels({ name: ends[1], ...b }),
  ];
  // AB is drawn: the questions name it
  board.lines = [{ kind: 'segment', points: [...board.points] }];
  board.movable = inPixels({ name: 'P', ...left });
  board.locked = chosen !== '';
  app.querySelector('.practice__board').append(board);

  app.querySelector('.practice__check')?.addEventListener('click', () => {
    onCheck(`${board.movable.x / gap},${board.movable.y / gap}`);
  });
}

/**
 * Only move the ruler and check (class 71): the answer is where its 0 was
 * left, and 1 if it is turned.
 */
function listenPlace(app, question, chosen, onCheck) {
  const { ruler, points } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'ruler');
  let left = ruler;
  if (chosen !== '') {
    const [x, y, turned] = String(chosen).split(',').map(Number);
    left = { x, y, vertical: turned === 1 };
    board.locked = true;
  }
  addRuler(board, left, inPixels);
  board.points = points.map(inPixels);
  app.querySelector('.practice__board').append(board);

  app.querySelector('.practice__check')?.addEventListener('click', () => {
    const { x, y, vertical } = board.ruler;
    onCheck(`${x / gap},${y / gap},${vertical ? 1 : 0}`);
  });
}

/**
 * Draw a line (class 70) or a segment with the ruler (class 71) and check: the
 * last one drawn is the answer.
 */
function listenDraw(app, question, chosen, onCheck) {
  const { goal, ruler, points: given } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, goal);
  if (ruler) addRuler(board, ruler, inPixels);
  board.points = given.map(inPixels);
  if (chosen !== '') {
    // The figure as it was drawn, also through points the child added
    const [x1, y1, x2, y2] = String(chosen).split(',').map(Number);
    const points = [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ].map(({ x, y }) => {
      const at = { x: x * gap, y: y * gap };
      let point = board.points.find((p) => p.x === at.x && p.y === at.y);
      if (!point) {
        point = {
          name: nextLetter(board.points.map((p) => p.name)),
          ...at,
        };
        board.points.push(point);
      }
      return point;
    });
    board.lines = [
      { kind: goal, points, ...(goal === 'line' && { name: 'ℓ' }) },
    ];
    board.locked = true;
    // With a ruler, the board says the length only once checked
    board.showsLength = true;
  }
  // Before answering, show where to tap: A, then B
  if (chosen === '' && goal === 'line') board.guide = board.points.slice(0, 2);
  const check = app.querySelector('.practice__check');
  board.addEventListener('board-change', () => {
    check?.toggleAttribute('disabled', board.lines.length === 0);
  });
  app.querySelector('.practice__board').append(board);

  check?.addEventListener('click', () => {
    const [a, b] = board.lines.at(-1).points;
    onCheck([a.x, a.y, b.x, b.y].map((value) => value / gap).join(','));
  });
}

/**
 * Shows the ruler of a question, with its 0 where the question says.
 * @param {BalamBoard} board - Not on the screen yet.
 * @param {{ x: number, y: number, vertical?: boolean }} ruler - In squares.
 * @param {(point: any) => { x: number, y: number }} inPixels
 */
function addRuler(board, ruler, inPixels) {
  board.setAttribute('ruler', '');
  const { x, y } = inPixels(ruler);
  board.ruler = { x, y, vertical: ruler.vertical };
}

/**
 * A board with one tool, not on the screen yet, so its points can be set.
 * @param {HTMLElement} app - Where the size of a square is read.
 * @param {'line' | 'segment' | 'move' | 'ruler'} tool
 * @returns {{ board: BalamBoard, gap: number,
 *   inPixels: (point: { name: string, x: number, y: number }) =>
 *     { name: string, x: number, y: number } }} `inPixels` turns squares of
 *   the grid into px.
 */
function newBoard(app, tool) {
  const gap = parseFloat(
    getComputedStyle(app).getPropertyValue('--board-grid-gap'),
  );
  const board = /** @type {BalamBoard} */ (
    document.createElement('balam-board')
  );
  board.setAttribute('tools', tool);
  const inPixels = ({ name, x, y }) => ({ name, x: x * gap, y: y * gap });
  return { board, gap, inPixels };
}
