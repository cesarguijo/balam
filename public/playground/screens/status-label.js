/**
 * @file Playground screen for the status label component: one sample per
 * class state and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/status-label/status-label.js';

/** Every class state, in the order of the Figma variants. */
const states = [
  'mastered',
  'reviewed',
  'needs-fixing',
  'not-reviewed',
  'pending',
  'current',
  'future',
];

/**
 * Code to copy, written exactly as it goes in a screen's template.
 */
const code = `import '../../../components/status-label/status-label.js';

<balam-status-label state="pending"></balam-status-label>`;

/**
 * Shows the status label samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showStatusLabel(app) {
  const samples = states
    .map(
      (state) => /* HTML */ `
        <p>
          <code>${state}</code>:
          <balam-status-label state="${state}"></balam-status-label>
        </p>
      `,
    )
    .join('');

  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Status label</h2>
      <div class="playground__sample">
        <h3>One per class state</h3>
        ${samples}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
