/**
 * @file Playground screen for the answer option component: its four states
 * and the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { answerOption } from '../../components/answer-option/answer-option.js';

/**
 * Code to copy, written exactly as it goes in a screen's template.
 * `\${` keeps `${…}` as text instead of running it here.
 */
const code = `import { answerOption } from '../../../components/answer-option/answer-option.js';

<!-- default: can be tapped -->
\${answerOption('-25')}

<!-- after an answer: correct, wrong or disabled -->
\${answerOption('-25', 'correct')}
\${answerOption('+25', 'wrong')}
\${answerOption('25', 'disabled')}`;

/**
 * Shows the answer option samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showAnswerOption(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Answer option</h2>
      <div class="playground__sample">
        <h3>default</h3>
        ${answerOption('-25')}
        <h3>correct</h3>
        ${answerOption('-25', 'correct')}
        <h3>wrong</h3>
        ${answerOption('+25', 'wrong')}
        <h3>disabled</h3>
        ${answerOption('25', 'disabled')}
      </div>
      ${drawCode(code)}
    </section>
  `;
}
