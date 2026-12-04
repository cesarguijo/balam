/**
 * @file Playground screen for the exercise block component: its two types
 * and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { exerciseBlock } from '../../components/exercise-block/exercise-block.js';

/** Sample exercise, as it comes from a lesson file. */
const exercise = {
  number: '1.1',
  prompt:
    'Expresa usando el signo positivo o negativo el cambio del momento en el tiempo.',
  items: [
    '30 minutos antes de ahora',
    '10 minutos después de ahora',
    '45 minutos después de ahora',
    '55 minutos antes de ahora',
  ],
};

/**
 * Code to copy, written exactly as it goes in a screen's template.
 * `\${` keeps `${…}` as text instead of running it here.
 */
const code = `import { exerciseBlock } from '../../../components/exercise-block/exercise-block.js';

<!-- task: the prompt and every item -->
\${exerciseBlock(exercise)}

<!-- to-fix: only the items to fix, by position from 0 (here b and d) -->
\${exerciseBlock(exercise, [1, 3])}`;

/**
 * Shows the exercise block samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showExerciseBlock(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Exercise block</h2>
      <div class="playground__sample">
        <h3>task</h3>
        ${exerciseBlock(exercise)}
        <h3>to-fix</h3>
        ${exerciseBlock(exercise, [1, 3])}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
