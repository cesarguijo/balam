/**
 * @file Questions with the geometry board (ADR 0149): drag P (class 72), draw
 * a line or only look at a figure (class 70), draw a segment with the ruler
 * (class 71), draw a figure and name its points (class 71, ADR 0151), draw
 * bisectors (class 72, ADR 0155), join collinear points with a ruler that
 * rests on two of them (class 73, ADRs 0156 and 0157).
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
import {
  bisectorPill,
  figurePill,
  movePill,
  rayPill,
  segmentPill,
} from '../../../progress/js/rays.js';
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
  const draws = [
    'line',
    'segment',
    'ray',
    'figure',
    'bisector',
    'bisectors',
  ].includes(question.boardPlay.goal);
  const waits = draws ? 'disabled' : '';
  // A ray, a figure, or a segment with a ruler, is one card: the board draws
  // its pill and «Comprobar» (ADR 0159)
  const { goal, ruler } = question.boardPlay;
  const isCard =
    goal === 'ray' ||
    goal === 'figure' ||
    goal === 'place' ||
    goal === 'midpoint' ||
    goal === 'bisector' ||
    goal === 'bisectors' ||
    goal === 'collinear' ||
    (goal === 'segment' && Boolean(ruler));
  return /* HTML */ `
    <div class="practice__board"></div>
    ${
      goal === 'figure' && chosen === ''
        ? '<p class="practice__step-mistake" role="status"></p>'
        : ''
    }
    ${
      chosen === '' && !isCard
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
  } else if (goal === 'line' || goal === 'segment' || goal === 'ray') {
    listenDraw(app, question, chosen, onCheck);
  } else if (goal === 'figure') {
    listenFigure(app, question, chosen, onCheck);
  } else if (goal === 'bisector' || goal === 'bisectors') {
    listenBisectors(app, question, chosen, onCheck);
  } else if (goal === 'collinear') {
    listenCollinear(app, question, chosen, onCheck);
  } else listenDrag(app, question, chosen, onCheck);
}

/**
 * Puts on the screen a board only to look at: points and a line or a ray, or
 * a segment with a ruler, or with a third point M, or several ways from one
 * point to another with their lengths (ADR 0158).
 * @param {HTMLElement} app - Container of the screen.
 * @param {PracticeQuestion} question - With `boardFigure`.
 * @param {boolean} isSolved - True once answered right: the parts that M makes
 *   on the segment show their number.
 * @param {boolean} isAnswered - True once answered: a board to draw on shows
 *   the line that checks it.
 */
export function showBoardFigure(app, question, isSolved, isAnswered) {
  const { points, line, segment, ray, paths, ruler, moving, crossing, check } =
    question.boardFigure;
  if (check) {
    showCheckBoard(app, question.boardFigure, isAnswered);
    return;
  }
  if (paths) {
    showPaths(app, points, paths);
    return;
  }
  let kind = /** @type {'line' | 'segment' | 'ray'} */ ('line');
  if (segment) kind = 'segment';
  if (ray) kind = 'ray';
  const { board, inPixels } = newBoard(app, moving ? 'move' : kind);
  const drawn = segment ?? ray ?? line;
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
  // Only points (how many lines go through pairs of them): nothing is drawn
  board.lines = drawn
    ? [
        {
          kind,
          points: drawn.map((index) => board.points[index]),
          ...(kind === 'line' && { name: 'ℓ' }),
        },
      ]
    : [];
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

/**
 * Three points and a ruler only to look with, to check if they are collinear
 * (ADR 0157). The pupil rests it on two points, looks at the third one and
 * then chooses «Sí» or «No». Once answered, the line that checks it is drawn.
 */
function showCheckBoard(app, { points, check }, isAnswered) {
  const { board, inPixels } = newBoard(app, 'straightedge');
  board.setAttribute('collinear', '');
  board.setAttribute('look', '');
  board.points = points.map(inPixels);
  if (isAnswered) {
    board.lines = [{ kind: 'line', points: check.map(inPixels), name: 'ℓ' }];
    board.locked = true;
    board.showsLength = true;
  }
  app.querySelector('.practice__board').append(board);
}

/**
 * Draw the line that holds three of the points (class 73, ADR 0156). The
 * ruler rests on two points and «Trazar recta» draws along it (ADR 0157).
 * «No sé» shows it, as a solved step. The card has one main button: it
 * draws the line, then checks.
 */
function listenCollinear(app, question, chosen, onCheck) {
  const { points } = question.boardPlay;
  const { board, gap, inPixels } = newBoard(app, 'straightedge');
  board.setAttribute('collinear', '');
  board.points = points.map(inPixels);
  if (chosen !== '') {
    const answer = chosen === 'dont-know' ? question.answer : chosen;
    const names = [];
    for (const line of linesFromAnswer(String(answer))) {
      const name = nextLineName(names);
      names.push(name);
      board.lines.push({ kind: 'line', points: line.map(inPixels), name });
    }
    board.locked = true;
    board.showsLength = true;
  }
  app.querySelector('.practice__board').append(board);

  // The card's one main button draws, then checks (ADR 0159)
  board.addEventListener('board-check', () => {
    const lines = board.lines.map(({ points: ends }) =>
      ends.map(({ x, y }) => ({ x: x / gap, y: y / gap })),
    );
    onCheck(answerFromLines(lines));
  });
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
  // A card: the board draws the pill and «Comprobar», full width (ADR 0159)
  board.setAttribute('card', '');
  app.querySelector('.practice__board').append(board);
  // The pill only says that P can be moved, never where it should go
  let moved = false;
  const sayMove = () => {
    const { state, icon, key } = movePill({ moved });
    board.say(state, icon, t(key));
  };
  board.addEventListener('board-change', () => {
    moved = true;
    sayMove();
  });
  sayMove();
  const check = board.querySelector('.board__check');
  // P already stands somewhere: it can be checked from the start
  check?.removeAttribute('disabled');

  check?.addEventListener('click', () => {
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
  // A card: the board draws the pill, «Girar regla» and «Comprobar» (ADR 0159)
  board.setAttribute('card', '');
  app.querySelector('.practice__board').append(board);
  board.say('idle', 'hand-finger', t('board.place-ruler'));
  const check = board.querySelector('.board__check');
  // The ruler can be checked from the start: it already stands somewhere
  check?.removeAttribute('disabled');

  check?.addEventListener('click', () => {
    const { x, y, vertical } = board.ruler;
    onCheck(`${x / gap},${y / gap},${vertical ? 1 : 0}`);
  });
}

/**
 * Draw a line (class 70), a ray or a segment with the ruler (class 71) and
 * check: the last one drawn is the answer. A ray keeps the order of its
 * taps: where it starts first.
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
  if (chosen === '' && (goal === 'line' || goal === 'ray')) {
    board.guide = board.points.slice(0, 2);
  }
  // A ray, or a segment with a ruler, is a card: the board draws the pill and
  // «Comprobar» (ADR 0159)
  const isCard = goal === 'ray' || (goal === 'segment' && Boolean(ruler));
  if (isCard) board.setAttribute('card', '');
  const sayFigure = () => {
    if (!isCard) return;
    const drawn = board.lines.at(-1);
    const { state, icon, key, name } = (goal === 'ray' ? rayPill : segmentPill)(
      {
        touched: board.chosen?.name ?? '',
        drawn: drawn ? drawn.points.map((p) => p.name).join('') : '',
      },
    );
    board.say(state, icon, t(key).replace('{name}', name));
  };
  // The board draws its own «Comprobar» in a card, so the one on the page waits
  const pageCheck = app.querySelector('.practice__check');
  board.addEventListener('board-change', () => {
    const enabled = board.lines.length > 0;
    pageCheck?.toggleAttribute('disabled', !enabled);
    board.querySelector('.board__check')?.toggleAttribute('disabled', !enabled);
    sayFigure();
  });
  board.addEventListener('board-choose', sayFigure);
  app.querySelector('.practice__board').append(board);
  sayFigure();
  const check = pageCheck ?? board.querySelector('.board__check');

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
  // The board draws its pill, «Deshacer» and «Comprobar» (ADR 0159)
  board.setAttribute('card', '');
  // The pupil can drag the points of their lines to correct them
  board.setAttribute('adjustable', '');
  const sayLines = () => {
    const { state, icon, key, name } = bisectorPill({
      touched: Boolean(board.chosen),
      drawn: drawn().length,
      needed,
    });
    board.say(state, icon, t(key).replace('{name}', name));
  };
  board.addEventListener('board-change', () => {
    board
      .querySelector('.board__check')
      ?.toggleAttribute('disabled', drawn().length < needed);
    sayLines();
  });
  board.addEventListener('board-choose', sayLines);
  app.querySelector('.practice__board').append(board);
  sayLines();
  const check = board.querySelector('.board__check');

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
  // A card: the board draws the pill and «Comprobar» (ADR 0159)
  board.setAttribute('card', '');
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

  board.querySelector('.board__check').addEventListener('click', () => {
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
  const check = board.querySelector('.board__check');
  const actions = board.querySelector('.board__actions');
  const mistake = app.querySelector('.practice__step-mistake');
  const read = () => drawingFromBoard(board.points, board.lines, gap);
  let stage = 'segment';
  const named = () => read().points.every(({ name }) => name !== null);
  const sayStage = () => {
    const { state, icon, key } = figurePill({
      stage,
      named: stage === 'letters' && named(),
    });
    board.say(state, icon, t(key));
  };

  const show = () => {
    const isNaming = stage === 'letters';
    sayStage();
    board.querySelector('.board__letters').hidden = !isNaming;
    // Nothing to undo while naming: «Comprobar» alone, full width
    board.querySelector('.board__undo').hidden = isNaming;
    actions.classList.toggle('board__actions--single', isNaming);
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
    check.toggleAttribute('disabled', !(stage === 'letters' && named()));
    sayStage();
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
 * Ways from one point to another, each with its length, only to look at
 * (class 71, ADR 0158). Each way has its own colour and line, with a key
 * below, so the options can be matched to them; none is marked as the answer.
 * @param {HTMLElement} app - Container of the screen.
 * @param {import('../../../progress/js/practice.js').NamedPoint[]} points
 * @param {{ points: { x: number, y: number }[], label: string, labelAt: { x: number, y: number } }[]} paths
 *   In squares of the grid.
 */
function showPaths(app, points, paths) {
  const { board, gap, inPixels } = newBoard(app, 'segment');
  const toPixels = ({ x, y }) => ({ x: x * gap, y: y * gap });
  board.points = points.map(inPixels);
  const [first, last] = points;
  const names = {
    segment: t('board.path-segment').replace(
      '{name}',
      `${first?.name}${last?.name}`,
    ),
    above: t('board.path-above'),
    below: t('board.path-below'),
  };
  board.paths = paths.map(({ kind, points: way, label, labelAt }) => ({
    kind,
    name: kind ? names[kind] : '',
    points: way.map(toPixels),
    label,
    labelAt: toPixels(labelAt),
  }));
  // One card: the grid and its key (ADR 0159, look only)
  board.setAttribute('card', '');
  board.locked = true;
  app.querySelector('.practice__board').append(board);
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
