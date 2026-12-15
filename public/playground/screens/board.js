/**
 * @file Playground screen for the geometry board: an empty board for the
 * Point tool and a class 70 board (Point and Line) that starts with points.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/board/board.js';

/** Code to copy, written exactly as it goes in a screen's template. */
const code = `import '../../../components/board/board.js';

<balam-board></balam-board>
<balam-board tools="point line"></balam-board>`;

/** Points the Line board starts with: three on a slant, one apart. */
const startingPoints = [
  { name: 'A', x: 64, y: 192 },
  { name: 'B', x: 128, y: 128 },
  { name: 'C', x: 192, y: 64 },
  { name: 'D', x: 192, y: 192 },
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
      ${drawCode(code)}
    </section>
  `;
  // The points must be set before the board is on the page
  const lineBoard = document.createElement('balam-board');
  lineBoard.setAttribute('tools', 'point line');
  lineBoard.points = startingPoints.map((point) => ({ ...point }));
  app.querySelector('#line-sample').append(lineBoard);
}
