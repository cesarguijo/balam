/**
 * @file Playground screen for the loader component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { loader } from '../../components/loader/loader.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  loader: `import { loader } from '../../../components/loader/loader.js';

<!-- Inside something that is waiting; it takes that element's text color -->
<button class="my-screen__send" aria-busy="true">\${loader()}</button>

/* Whoever uses it decides when it is visible */
.my-screen__send .loader { display: none; }
.my-screen__send[aria-busy='true'] .loader { display: flex; }`,
};

/**
 * Shows the loader samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showLoader(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Loader</h2>
      <div class="playground__sample">
        <h3>Animated, as it shows while something loads</h3>
        <div class="playground__row playground__loader-sample">${loader()}</div>
        <p>It takes the text color of whatever holds it.</p>
      </div>
      ${drawCode(code.loader)}
    </section>
  `;
}
