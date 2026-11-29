/**
 * @file Playground screen for the app bar component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { icon } from '../../js/icons.js';
import { drawAppBar } from '../../components/app-bar/app-bar.js';
import { drawLockup } from '../../components/lockup/lockup.js';
import '../../components/page-title/page-title.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  appBar: `import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { drawLockup } from '../components/lockup/lockup.js';
import '../components/page-title/page-title.js';

<!-- Home screen: logo and app name -->
\${drawAppBar(drawLockup())}

<!-- Inner screen: back arrow and title, and something on the right -->
\${drawAppBar(
  \`<balam-page-title text="Séptimo - 1" back="#/groups"></balam-page-title>\`,
  \`<button class="icon-button ripple" aria-label="…">\${icon('dots-vertical')}</button>\`,
)}`,
};

/**
 * Shows the app bar samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showAppBar(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">App bar</h2>
      <div class="playground__sample">
        <h3>Home screen: lockup</h3>
        ${drawAppBar(drawLockup())}
        <h3>Inner screen: page title and an action</h3>
        ${drawAppBar(
          /* HTML */ `<balam-page-title
            text="Séptimo - 1"
            back="#/app-bar"
          ></balam-page-title>`,
          /* HTML */ `<button class="icon-button ripple" aria-label="Menu">
            ${icon('dots-vertical')}
          </button>`,
        )}
        <p>
          The back arrow leaves the playground (it goes to the previous screen).
        </p>
      </div>
      ${drawCode(code.appBar)}
    </section>
  `;
}
