/**
 * @file Playground screen for the progress bar component: the course bar
 * and the steps bar, with the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/progress-bar/progress-bar.js';

/**
 * Code to copy, written exactly as it goes in a screen's template.
 */
const code = `import '../../../components/progress-bar/progress-bar.js';

<!-- Course: classes mastered out of all the year's classes -->
<balam-progress-bar
  type="course"
  value="12"
  max="115"
  label="\${t('…')}"
></balam-progress-bar>

<!-- Steps: e.g. question 3 of 5 in a practice -->
<balam-progress-bar
  type="steps"
  value="3"
  max="5"
  label="\${t('…')}"
></balam-progress-bar>`;

/**
 * Shows the progress bar samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showProgressBar(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Progress bar</h2>
      <div class="playground__sample">
        <h3>Course: 12 of 115 classes</h3>
        <balam-progress-bar
          type="course"
          value="12"
          max="115"
          label="Avance del curso"
        ></balam-progress-bar>
      </div>
      <div class="playground__sample">
        <h3>Course: empty and full</h3>
        <balam-progress-bar
          type="course"
          value="0"
          max="115"
          label="Avance del curso"
        ></balam-progress-bar>
        <br />
        <balam-progress-bar
          type="course"
          value="115"
          max="115"
          label="Avance del curso"
        ></balam-progress-bar>
      </div>
      <div class="playground__sample">
        <h3>Steps: question 3 of 5</h3>
        <balam-progress-bar
          type="steps"
          value="3"
          max="5"
          label="Pregunta 3 de 5"
        ></balam-progress-bar>
      </div>
      ${drawCode(code)}
    </section>
  `;
}
