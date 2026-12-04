/**
 * @file Playground screen for the path row component: one row per class
 * state, as they stack on the path, and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/path-row/path-row.js';

/** Every class state, in the order of the Figma variants. */
const states = [
  'mastered',
  'reviewed',
  'needs-fixing',
  'not-reviewed',
  'current',
  'pending',
  'future',
];

/**
 * Code to copy, written exactly as it goes in a screen's template.
 */
const code = `import '../../../components/path-row/path-row.js';

<balam-path-row
  state="pending"
  number="1"
  name="Temperatura con signos"
  href="#/class/1"
></balam-path-row>

<!-- The current class also takes the student's name -->
<balam-path-row
  state="current"
  number="2"
  name="Temperatura con signos"
  href="#/class/2"
  student="Ana"
></balam-path-row>`;

/**
 * Shows the path row samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showPathRow(app) {
  const rows = states
    .map(
      (state, index) => /* HTML */ `
        <balam-path-row
          state="${state}"
          number="${index + 1}"
          name="Temperatura con signos"
          href="${state === 'future' ? '' : '#/path-row'}"
          student="Ana"
        ></balam-path-row>
      `,
    )
    .join('');

  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Path row</h2>
      <div class="playground__compare">
        <div class="playground__sample">
          <h3>One row per class state</h3>
          ${rows}
        </div>
        <div class="playground__sample playground__sample--figma">
          <h3>Figma design</h3>
          <img
            class="playground__figma"
            src="figma/path-row.png"
            width="264"
            height="793"
            alt="Path rows as designed in Figma"
          />
        </div>
      </div>
      ${drawCode(code)}
    </section>
  `;
}
