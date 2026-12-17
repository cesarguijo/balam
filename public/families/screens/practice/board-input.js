/**
 * @file Questions with the geometry board (ADR 0149): drag P (class 72), draw
 * a line or only look at a figure (class 70), draw a segment with the ruler
 * (class 71), draw a figure and name its points (class 71, ADR 0151), draw
 * bisectors (class 72, ADR 0155).
 */

import { t } from '../../../js/i18n/es.js';
import { nextLetter, nextLineName } from '../../../progress/js/geometry.js';
import {
  answerFromLines,
  linesFromAnswer,
} from '../../../progress/js/bisectors.js';
import {
  checkDrawing,
  drawingFromBoard,
  figureStage,
  letterMarks,
  pointsToKeep,
  stageMistake,
} from '../../../progress/js/segment-steps.js';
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
  const draws = ['line', 'segment', 'figure', 'bisector', 'bisectors'].includes(
    question.boardPlay.goal,
  );
  const waits = draws ? 'disabled' : '';
  // A figure is drawn in small steps: each says what to do now (ADR 0151)
  const steps = question.boardPlay.goal === 'figure' && chosen === '';
  return /* HTML */ `
    ${steps ? '<p class="practice__step" aria-live="polite"></p>' : ''}
    <div class="practice__board"></div>
    ${steps ? '<p class="practice__step-mistake" role="status"></p>' : ''}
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
  } else if (goal === 'figure') {
    listenFigure(app, question, chosen, onCheck);
  } else if (goal === 'bisector' || goal === 'bisectors') {
    listenBisectors(app, question, chosen, onCheck);
  } else listenDrag(app, question, chosen, onCheck);
}

/**
 * Puts on the screen a board only to look at: points and a line, or a segment
 * with a ruler, or with a third point M.
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - With `boardFigure`.
 * @param {boolean} isSolved - True once answered right: the parts that M makes
 *   on the segment show their number.
 */
export function showBoardFigure(app, question, isSolved) {
  const { points, line, segment, ruler, moving, crossing } =
    question.boardFigure;
  const kind = segment ? 'segment' : 'line';
  const { board, inPixels } = newBoard(app, moving ? 'move' : kind);
  if (moving) {
    board.movable = inPixels(moving);
    // A part off the segment is slanted: it may not be a whole number
    const [a, b] = points;
    const isOn =
      (a.x === b.x && moving.x === a.x) || (a.y === b.y && moving.y === a.y);
    if (isSolved && isOn) board.setAttribute('numbers', '');
  }
  if (ruler) addRuler(board, ruler, inPixels);
  board.points = points.map(inPixels);
  board.lines = [
    {
      kind,
      points: (segment ?? line).map((index) => board.points[index]),
      ...(kind === 'line' && { name: 'ℓ' }),
    },
  ];
  // A line ℓ across the segment, through crossings that show no point
  if (crossing) {
    board.lines.push({
      kind: 'line',
      points: crossing.map(inPixels),
      name: 'ℓ',
    });
  }
  board.locked = true;
  app.querySelector('.practice__board').append(board);
}

/** Drag P and check (class 72). */
function listenDrag(app, question, chosen, onCheck) {
  const { goal, a, b, start, ends } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'move');
  // Nothing is measured until the answer is right
  board.setAttribute('goal', goal);
  let left = start;
  // «No sé» is an answer with no place: P stays where it started
  if (chosen !== '' && chosen !== 'dont-know') {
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
 * Draw lines through the midpoint of a segment (class 72, ADR 0155): one or
 * three, `needed`. The segment and its three points are given; the answer is
 * every line drawn. «No sé» shows the lines of the answer, as a solved step.
 */
function listenBisectors(app, question, chosen, onCheck) {
  const { points, needed } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'line');
  board.points = points.map(inPixels);
  const [first, , last] = board.points;
  const segment = { kind: 'segment', points: [first, last] };
  board.lines = [segment];
  if (chosen !== '') {
    const answer = chosen === 'dont-know' ? question.answer : chosen;
    const names = [];
    for (const line of linesFromAnswer(String(answer))) {
      const name = nextLineName(names);
      names.push(name);
      board.lines.push({ kind: 'line', points: line.map(inPixels), name });
    }
    board.locked = true;
  }
  const drawn = () => board.lines.filter(({ kind }) => kind === 'line');
  const check = app.querySelector('.practice__check');
  board.addEventListener('board-change', () => {
    check?.toggleAttribute('disabled', drawn().length < needed);
  });
  app.querySelector('.practice__board').append(board);

  check?.addEventListener('click', () => {
    const lines = drawn().map(({ points: ends }) =>
      ends.map(({ x, y }) => ({ x: x / gap, y: y / gap })),
    );
    onCheck(answerFromLines(lines));
  });
}

/**
 * Draw a segment, put a point on it and name the three points by dragging
 * their letters (ADR 0151). Three small steps, one tool each. The answer is
 * the whole drawing, as JSON. Once answered, the board shows it; with the
 * letters in the wrong places, it rings those points.
 */
function listenFigure(app, question, chosen, onCheck) {
  const { letters } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'segment');
  board.setAttribute('wide', '');
  board.letters = letters;
  if (chosen !== '') {
    const drawing = JSON.parse(String(chosen));
    const swapped = checkDrawing(drawing, letters) === 'letters-swapped';
    const marks = swapped ? letterMarks(drawing, letters) : {};
    board.points = drawing.points.map((point, index) => ({
      ...inPixels(point),
      mark: marks[index],
    }));
    board.lines = drawing.segments.map((ends) => ({
      kind: 'segment',
      points: ends.map((index) => board.points[index]),
    }));
    board.locked = true;
    app.querySelector('.practice__board').append(board);
    return;
  }
  app.querySelector('.practice__board').append(board);
  followSteps(app, question, board, gap);

  app.querySelector('.practice__check').addEventListener('click', () => {
    const drawing = drawingFromBoard(board.points, board.lines, gap);
    onCheck(JSON.stringify(drawing));
  });
}

/**
 * Moves the board from one step to the next as the pupil draws: segment,
 * point, letters.
 */
function followSteps(app, question, board, gap) {
  const { half } = question.boardPlay;
  const check = app.querySelector('.practice__check');
  const step = app.querySelector('.practice__step');
  const mistake = app.querySelector('.practice__step-mistake');
  const read = () => drawingFromBoard(board.points, board.lines, gap);
  let stage = 'segment';

  const show = () => {
    const isNaming = stage === 'letters';
    step.textContent = t(
      isNaming ? 'board.letters-how' : `board.step-${stage}`,
    );
    board.querySelector('.board__how').hidden = true;
    board.querySelector('.board__letters').hidden = !isNaming;
    board.querySelector('.board__undo').hidden = isNaming;
    // The boxes for the letters appear
    if (isNaming) board.redraw();
  };

  board.addEventListener('board-change', () => {
    if (stage !== 'letters') {
      const added = stage === 'segment' ? 'line' : 'point';
      if (board.history.at(-1) === added) {
        board.keepPoints(
          pointsToKeep(read(), stage),
          stage === 'segment' ? ['point', 'point', 'line'] : ['point'],
        );
      }
      const drawing = read();
      mistake.textContent =
        question.ifMistake[stageMistake(drawing, { half })] ?? '';
      const next = figureStage(drawing, { half });
      // Undo may take the segment away while looking for the point
      if (next !== stage) {
        if (next !== 'segment') board.forgetHistory();
        board.changeTool(next === 'segment' ? 'segment' : 'point');
        board.namingOnly = next === 'letters';
        stage = next;
        show();
      }
    }
    // Nothing to check until every point of the figure has its letter
    const named = read().points.every(({ name }) => name !== null);
    check.toggleAttribute('disabled', !(stage === 'letters' && named));
  });
  show();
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
 * @param {string} tool - One tool, e.g. `'line'`, or several: `'point segment'`.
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
