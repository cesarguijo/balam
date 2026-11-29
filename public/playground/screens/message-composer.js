/**
 * @file Playground screen for the message composer component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { BalamMessageComposer } from '../../components/message-composer/message-composer.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  messageComposer: `import '../../../components/message-composer/message-composer.js';

<balam-message-composer></balam-message-composer>

// The screen sets the state while it publishes
composer.setAttribute('status', 'sending');
composer.setAttribute('status', 'offline');
composer.removeAttribute('status'); // back to normal
composer.clear(); // after the server saved it`,
};

/**
 * Shows the message composer samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showMessageComposer(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Message composer</h2>
      <div class="playground__sample">
        <h3>Empty</h3>
        <balam-message-composer></balam-message-composer>
        <h3>Ready</h3>
        <balam-message-composer
          data-composer-sample="ready"
        ></balam-message-composer>
        <h3>Sending</h3>
        <balam-message-composer
          data-composer-sample="sending"
        ></balam-message-composer>
        <h3>Offline</h3>
        <balam-message-composer
          data-composer-sample="offline"
        ></balam-message-composer>
      </div>
      ${drawCode(code.messageComposer)}
    </section>
  `;

  // The states with text need a notice inside: there is no attribute for
  // it, so it is typed here and `input` is fired as if the teacher typed it.
  // `data-composer-sample` names the state to show.
  app.querySelectorAll('[data-composer-sample]').forEach((composer) => {
    if (!(composer instanceof BalamMessageComposer)) return;
    const input = composer.querySelector('textarea');
    if (!input) return;
    input.value = 'El viernes 25 se suspenden las clases';
    input.dispatchEvent(new Event('input'));
    // The state goes after the text, as in the real screen
    const status = composer.dataset.composerSample;
    if (status && status !== 'ready') composer.setAttribute('status', status);
  });
}
