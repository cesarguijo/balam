/**
 * @file Playground screen for the geometry board: an empty board for the
 * Point tool, a class 70 board (Point and Line) and a class 71 board (also
 * Segment and Ray) that start with points, and a class 72 board (Move).
 */

import { drawCode } from '../js/catalog.js';
import '../../components/board/board.js';

/** Code to copy, written exactly as it goes in a screen's template. */
const code = `import '../../../components/board/board.js';

<balam-board></balam-board>
<balam-board tools="point line"></balam-board>
<balam-board tools="point line segment ray"></balam-board>
<balam-board tools="point segment move"></balam-board>
<balam-board tools="point segment" ruler></balam-board>
<balam-board protractor></balam-board>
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
      <div class="playground__sample">
        <h3>
          Class 75, protractor (ADR 0165): given side on the right, with help
        </h3>
        <balam-board protractor="help"></balam-board>
      </div>
      <div class="playground__sample">
        <h3>Same, no help: both bands show their numbers</h3>
        <balam-board protractor></balam-board>
      </div>
      <div class="playground__sample">
        <h3>Turned over (given side on the left), with help</h3>
        <balam-board protractor="help" flipped></balam-board>
      </div>
      ${drawCode(code)}
    </section>
  `;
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
