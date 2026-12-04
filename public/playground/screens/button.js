/**
 * @file Playground screen for the button component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { wait } from '../../js/utils.js';
import { BalamButton } from '../../components/button/button.js';
import { t } from '../../js/i18n/es.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  buttonVariants: `import '../../../components/button/button.js';

<!-- default-primary: one per screen -->
<balam-button text="\${t('install.button')}"></balam-button>
<balam-button text="\${t('install.button')}" variant="secondary"></balam-button>

<!-- danger: only for destructive actions -->
<balam-button text="\${t('…')}" variant="danger-primary"></balam-button>
<balam-button text="\${t('…')}" variant="danger-secondary"></balam-button>`,
  buttonLoading: `<balam-button
  text="\${t('login.button.default')}"
  loading-text="\${t('login.button.loading')}"
></balam-button>

// In JS: tap the first button above to see it
const button = app.querySelector('balam-button');
if (!(button instanceof BalamButton)) throw new Error('…');
button.loading = true;   // shows loading-text and the pyramid
button.loading = false;  // back to text`,
};

/**
 * Shows the button samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showButton(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Button</h2>
      <div class="playground__sample">
        <balam-button text="${t('install.button')}"></balam-button>
        <balam-button
          text="${t('install.button')}"
          variant="secondary"
        ></balam-button>
        <balam-button text="Delete" variant="danger-primary"></balam-button>
        <balam-button text="Delete" variant="danger-secondary"></balam-button>
      </div>
      ${drawCode(code.buttonVariants)} ${drawCode(code.buttonLoading)}
    </section>
  `;

  const button = app.querySelector('balam-button');
  if (!(button instanceof BalamButton)) {
    throw new Error('<balam-button> not found in the playground');
  }

  button.addEventListener('click', async () => {
    if (button.loading) return;
    button.loading = true;
    // Simulates a slow task, to see the loading state
    await wait(3000);
    button.loading = false;
  });
}
