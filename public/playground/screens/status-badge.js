/**
 * @file Playground screen for the status badge component: one sample per
 * state and the code to copy.
 */
import { drawCode } from '../js/catalog.js';
import '../../components/status-badge/status-badge.js';

/** Every state, in the order of the Figma variants. */
const states = ['pending', 'needs-fixing'];

/**
 * Code to copy, written exactly as it goes in a screen's template.
 */
const code = `import '../../../components/status-badge/status-badge.js';

<balam-status-badge state="pending"></balam-status-badge>`;

/**
 * Shows the status badge samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showStatusBadge(app) {
  const samples = states
    .map(
      (state) => /* HTML */ `
        <p>
          <code>${state}</code>:
          <balam-status-badge state="${state}"></balam-status-badge>
        </p>
      `,
    )
    .join('');

  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Status badge</h2>
      <div class="playground__sample">
        <h3>One per state of a pending task</h3>
        ${samples}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
