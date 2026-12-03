/**
 * @file Playground screen for the class marker component: one stone per
 * class state, next to its status label, and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/class-marker/class-marker.js';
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
const code = `import '../../../components/class-marker/class-marker.js';

<balam-class-marker state="pending"></balam-class-marker>`;

/**
 * Shows the class marker samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showClassMarker(app) {
  const samples = states
    .map(
      (state) => /* HTML */ `
        <div class="playground__row">
          <balam-class-marker state="${state}"></balam-class-marker>
          <code>${state}</code>
          ${state === 'current' ? '' : `<balam-status-label state="${state}"></balam-status-label>`}
        </div>
      `,
    )
    .join('');

  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Class marker</h2>
      <div class="playground__sample">
        <h3>One stone per class state</h3>
        ${samples}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
