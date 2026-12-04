/**
 * @file Playground screen for the icon button component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { icon } from '../../js/icons.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  iconButton: `<!-- Only an icon: aria-label gives it a name for screen readers -->
<button class="icon-button ripple" aria-label="\${t('…')}">
  \${icon('dots-vertical')}
</button>`,
};

/**
 * Shows the icon button samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showIconButton(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Icon button</h2>
      <div class="playground__sample">
        <h3>With ripple: tap it</h3>
        <div class="playground__row">
          <button class="icon-button ripple" aria-label="Menu">
            ${icon('dots-vertical')}
          </button>
          <button class="icon-button ripple" aria-label="Edit">
            ${icon('edit')}
          </button>
        </div>
      </div>
      ${drawCode(code.iconButton)}
    </section>
  `;
}
