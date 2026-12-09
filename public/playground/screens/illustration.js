/**
 * @file Playground screen for the illustrations: the clock before, now and
 * after, and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { clock } from '../../components/illustration/illustration.js';

/**
 * Code to copy, written exactly as it goes in a screen's template.
 * `\${` keeps `${…}` as text instead of running it here.
 */
const code = `import { clock } from '../../../components/illustration/illustration.js';

<!-- Minutes from now: negative is before, positive is after -->
\${clock(-20)}
\${clock(0)}
\${clock(15)}`;

/**
 * Shows the illustration samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showIllustration(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Illustration</h2>
      <div class="playground__sample">
        <h3>clock: -20, 0, 15</h3>
        <div class="playground__clocks">
          ${clock(-20)}${clock(0)}${clock(15)}
        </div>
      </div>
      ${drawCode(code)}
    </section>
  `;
}
