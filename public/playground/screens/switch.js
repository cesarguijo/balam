/**
 * @file Playground screen for the switch component: its samples and
 * the code to copy.
 */

import { drawSwitch } from '../../components/switch/switch.js';

/**
 * Shows the switch samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showSwitch(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Switch</h2>
      <div class="playground__sample">
        <h3>Tap it to turn it on and off</h3>
        <div class="playground__row">${drawSwitch(false, false)}</div>
        <h3>Disabled: off and on</h3>
        <div class="playground__row">
          ${drawSwitch(false, true)} ${drawSwitch(true, true)}
        </div>
      </div>
    </section>
  `;
}
