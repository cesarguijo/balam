/**
 * @file Playground screen for the worked example: with the clocks and
 * text only, and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { workedExample } from '../../components/worked-example/worked-example.js';

/**
 * Code to copy, written exactly as it goes in a screen's template.
 * `\${` keeps `${…}` as text instead of running it here.
 */
const code = `import { workedExample } from '../../../components/worked-example/worked-example.js';

<!-- Text and drawing come from the lesson file -->
\${workedExample(exercise.workedExample.text, exercise.workedExample.illustration)}`;

/**
 * Shows the worked example samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showWorkedExample(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Worked example</h2>
      <div class="playground__sample">
        <h3>with clocks</h3>
        ${workedExample(
          'Si 15 minutos después de ahora se escribe <b>+15 minutos</b>, entonces 20 minutos antes de ahora se escribe <b>-20 minutos</b>.',
          'clocks-before-after',
        )}
        <h3>text only (drawing not ready yet)</h3>
        ${workedExample(
          'El punto A está 3 km al Este de O y se escribe <b>+3 km</b>. Entonces el punto B, que está 2 km al Oeste de O, se escribe <b>-2 km</b>.',
          'road-west-east',
        )}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
