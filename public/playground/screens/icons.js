/**
 * @file Playground screen for the icons component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { icon, iconNames } from '../../js/icons.js';

/** @typedef {import('../../js/icons.js').IconName} IconName */

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  icons: `import { icon } from '../../../js/icons.js';

<span class="my-screen__icon">\${icon('megaphone')}</span>

/* The size and color come from the CSS, never from the SVG */
.my-screen__icon .icon {
  width: var(--space-24);
  height: var(--space-24);
  color: var(--text-secondary);
}`,
};

/**
 * Shows the icons samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showIcons(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Icons</h2>
      ${drawCode(code.icons)}
      <div class="playground__icons">${drawIcons()}</div>
    </section>
  `;
}

/**
 * Draws every available icon, to check at a glance that they are centered.
 * @returns {string} HTML with one icon per name in iconNames.
 */
function drawIcons() {
  let icons = ``;
  iconNames.forEach((name) => {
    icons =
      icons +
      /* HTML */ `
        <figure class="playground__icon">
          ${icon(/** @type {IconName} */ (name))}
          <figcaption class="playground__name">${name}</figcaption>
        </figure>
      `;
  });
  return icons;
}
