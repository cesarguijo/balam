/**
 * @file Playground screen for the install footer component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/install-footer/install-footer.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  installFooter: `import '../../../components/install-footer/install-footer.js';

<!-- Takes no attributes: it works out its own state from the browser -->
<balam-install-footer></balam-install-footer>`,
};

/**
 * Shows the install footer samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showInstallFooter(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Install footer</h2>
      <div class="playground__sample">
        <h3>Its state depends on this browser</h3>
        <balam-install-footer></balam-install-footer>
      </div>
      ${drawCode(code.installFooter)}
    </section>
  `;
}
