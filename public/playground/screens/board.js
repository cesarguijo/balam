/**
 * @file Playground screen for the geometry board: an empty board for the
 * Point tool, a class 70 board (Point and Line) and a class 71 board (also
 * Segment and Ray) that start with points, and a class 72 board (Move).
 */

import { drawCode } from '../js/catalog.js';
import '../../components/board/board.js';
import { angleMistake } from '../../progress/js/angles.js';

/** Code to copy, written exactly as it goes in a screen's template. */
const code = `import '../../../components/board/board.js';

<balam-board></balam-board>
<balam-board tools="point line"></balam-board>
<balam-board tools="point line segment ray"></balam-board>
<balam-board tools="point segment move"></balam-board>
<balam-board tools="point segment" ruler></balam-board>
<balam-board protractor></balam-board>
<balam-board compass></balam-board> // same board.angle, no target
// board.angle = { vertex: { name: 'Q', x: 136, y: 220 }, sides: [P, R], help: true };
// add target: 65 to draw instead of measure
// A and B are the first two points; P is the point the pupil drags:
// board.points = [{ name: 'A', x: 64, y: 128 }, { name: 'B', x: 160, y: 128 }];
// board.movable = { name: 'P', x: 96, y: 64 };`;

/** Points the Line board starts with: three on a slant, one apart. */
const startingPoints = [
  { name: 'A', x: 64, y: 192 },
  { name: 'B', x: 128, y: 128 },
  { name: 'C', x: 192, y: 64 },
  { name: 'D', x: 192, y: 192 },
  { name: 'E', x: 64, y: 64 },
  { name: 'F', x: 160, y: 64 },
];

/**
 * Shows the geometry board inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showBoard(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Board</h2>
      <div class="playground__sample">
        <h3>
          Point tool: tap to put a point, tap it again and nothing happens
        </h3>
        <balam-board></balam-board>
      </div>
      <div class="playground__sample" id="line-sample">
        <h3>
          Class 70, Point and Line: tap two points with Line; the same point
          twice lets it go
        </h3>
      </div>
      <div class="playground__sample" id="ray-sample">
        <h3>
          Class 71, Point, Line, Segment and Ray: the ray starts at the first
          point tapped. Try Segment on E and F (3 squares), on A and D (4), on A
          and B (slanted: not a whole number) and on A and C
        </h3>
      </div>
      <div class="playground__sample" id="move-sample">
        <h3>
          Class 72, Point, Segment and Move: drag P. the middle of AB, PA and PB
          match and each gets a tick. Drag P far from AB keeping PA = PB: that
          is the bisector. P never lands on A or B
        </h3>
      </div>
      <div class="playground__sample" id="ruler-sample">
        <h3>
          Class 71, ruler: slide it until the 0 is on A. Tap next to its edge to
          put a point
        </h3>
      </div>
      <div class="playground__sample" id="measure-sample">
        <h3>
          Class 75, protractor (ADR 0165): tap Q, then a side. Type what you
          read; 115 gives the hint of the wrong scale
        </h3>
      </div>
      <div class="playground__sample" id="turned-sample">
        <h3>
          Same, no help, the other side hangs below: the protractor turns over
          (try tapping the other side too)
        </h3>
      </div>
      <div class="playground__sample" id="draw-sample">
        <h3>Class 76, draw: drag the end of QR until it reads 65°</h3>
      </div>
      <div class="playground__sample" id="compass-sample">
        <h3>
          Class 77, compass (ADR 0165): «Mover», tap Q; «Abrir», slide to choose
          the opening; «Trazar arco». Then tap A or B and draw again
        </h3>
      </div>
      ${drawCode(code)}
    </section>
  `;
  addAngleBoards(app);
  // The points must be set before the board is on the page
  const lineBoard = document.createElement('balam-board');
  lineBoard.setAttribute('tools', 'point line');
  lineBoard.points = startingPoints.map((point) => ({ ...point }));
  app.querySelector('#line-sample').append(lineBoard);
  const rayBoard = document.createElement('balam-board');
  rayBoard.setAttribute('tools', 'point line segment ray');
  rayBoard.points = startingPoints.map((point) => ({ ...point }));
  app.querySelector('#ray-sample').append(rayBoard);
  // Class 72: A and B stay (6 squares apart, so the midpoint is on a
  // crossing); the pupil drags P
  const moveBoard = document.createElement('balam-board');
  moveBoard.setAttribute('tools', 'point segment move');
  moveBoard.points = [
    { name: 'A', x: 64, y: 128 },
    { name: 'B', x: 192, y: 128 },
  ];
  moveBoard.movable = { name: 'P', x: 96, y: 64 };
  app.querySelector('#move-sample').append(moveBoard);
  const rulerBoard = document.createElement('balam-board');
  rulerBoard.setAttribute('tools', 'point segment');
  rulerBoard.setAttribute('ruler', '');
  rulerBoard.points = [{ name: 'A', x: 64, y: 96 }];
  app.querySelector('#ruler-sample').append(rulerBoard);
}

/**
 * A point `length` from `vertex` at `degrees` counterclockwise from the right.
 * @param {{ x: number, y: number }} vertex
 * @param {number} degrees
 * @param {number} length
 * @param {string} name
 */
function sideEnd(vertex, degrees, length, name) {
  const radians = (degrees * Math.PI) / 180;
  return {
    name,
    x: Math.round(vertex.x + length * Math.cos(radians)),
    y: Math.round(vertex.y - length * Math.sin(radians)),
  };
}

/**
 * The three protractor boards: measure with help, measure turned over with no
 * help, and draw. Positions come from the width of the sample, as a screen
 * would: the angle must be set before the board is on the page.
 * @param {HTMLElement} app
 */
function addAngleBoards(app) {
  // The positions come from the real size of the board
  // Only the centre leaves room for the half circle on either side of the
  // angle (radius 128 on a 272 px board), so the vertex goes there
  const vertexFor = ({ width, height }) => ({
    name: 'Q',
    x: Math.round(width / 2),
    y: Math.round(height / 2),
  });

  const measure = document.createElement('balam-board');
  measure.setAttribute('protractor', '');
  measure.angle = (size) => {
    const vertex = vertexFor(size);
    return {
      vertex,
      sides: [sideEnd(vertex, 0, 100, 'P'), sideEnd(vertex, 65, 100, 'R')],
      help: true,
    };
  };
  app.querySelector('#measure-sample').append(measure, checkForm(measure, 65));

  const turned = document.createElement('balam-board');
  turned.setAttribute('protractor', '');
  turned.angle = (size) => {
    const vertex = vertexFor(size);
    return {
      vertex,
      sides: [sideEnd(vertex, 180, 100, 'P'), sideEnd(vertex, 230, 100, 'R')],
    };
  };
  app.querySelector('#turned-sample').append(turned, checkForm(turned, 50));

  const draw = document.createElement('balam-board');
  draw.setAttribute('protractor', '');
  draw.angle = (size) => {
    const vertex = vertexFor(size);
    return {
      vertex,
      sides: [sideEnd(vertex, 0, 100, 'P'), sideEnd(vertex, 20, 100, 'R')],
      help: true,
      target: 65,
    };
  };
  const result = document.createElement('p');
  result.textContent = 'Drag the point';
  draw.addEventListener('board-change', () => {
    result.textContent =
      draw.tracedDegrees === 65 ? '65°: right' : `${draw.tracedDegrees}°`;
  });
  app.querySelector('#draw-sample').append(draw, result);

  const compass = document.createElement('balam-board');
  compass.setAttribute('compass', '');
  compass.angle = ({ width, height }) => {
    const vertex = {
      name: 'Q',
      x: Math.round(width / 4),
      y: Math.round(height * 0.7),
    };
    return {
      vertex,
      sides: [sideEnd(vertex, 0, 190, 'P'), sideEnd(vertex, 50, 190, 'R')],
    };
  };
  app.querySelector('#compass-sample').append(compass);
}

/**
 * A number and a button to try the feedback: what a practice screen does with
 * the pupil's answer.
 * @param {HTMLElement & { showScaleHint: () => void }} board
 * @param {number} degrees - The right answer.
 */
function checkForm(board, degrees) {
  const form = document.createElement('p');
  form.innerHTML =
    '<input type="number" inputmode="numeric" aria-label="Degrees"> <button type="button">Check</button> <span></span>';
  form.querySelector('button').addEventListener('click', () => {
    const answer = Number(form.querySelector('input').value);
    const out = form.querySelector('span');
    if (answer === degrees) out.textContent = 'Right';
    else if (angleMistake('measure', degrees, answer) === 'wrong-scale') {
      out.textContent = 'wrong-scale: the board gives the hint';
      board.showScaleHint();
    } else out.textContent = 'Wrong';
  });
  return form;
}
