/**
 * @file Playground screen for the callout component: its three tones and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { callout } from '../../components/callout/callout.js';

/**
 * Code to copy, written exactly as it goes in a screen's template.
 * `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = `import { callout } from '../../../components/callout/callout.js';

<!-- neutral: a tip before answering -->
\${callout(t('practice.tip'))}

<!-- success: after a right answer -->
\${callout(t('practice.right'), 'success')}

<!-- retry: after a wrong answer (calm, not red) -->
\${callout(t('practice.wrong'), 'retry')}`;

/**
 * Shows the callout samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showCallout(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Callout</h2>
      <div class="playground__sample">
        <h3>neutral</h3>
        ${callout('Antes de ahora → signo negativo')}
        <h3>success</h3>
        ${callout('¡Correcto! Antes de ahora va con signo negativo.', 'success')}
        <h3>retry</h3>
        ${callout(
          'Antes de ahora va con signo negativo (−). Inténtalo otra vez.',
          'retry',
        )}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
