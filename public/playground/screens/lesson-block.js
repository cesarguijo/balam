/**
 * @file Playground screen for the lesson block component: its three
 * states, the open one with the rows of Unit 1, Lesson 1, and the code to
 * copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/lesson-block/lesson-block.js';
import '../../components/path-row/path-row.js';

/** Sample classes of Unit 1, Lesson 1, as in the Figma variant. */
const classes = [
  { state: 'mastered', name: 'Temperatura con signos' },
  { state: 'reviewed', name: 'Altura y direcciones' },
  { state: 'needs-fixing', name: 'Movimiento y tiempo' },
  { state: 'not-reviewed', name: 'Naturales y enteros' },
  { state: 'current', name: 'Números racionales' },
  { state: 'future', name: 'Recta numérica' },
  { state: 'future', name: 'Comparar números' },
  { state: 'future', name: 'Valor absoluto' },
];

/**
 * Code to copy, written exactly as it goes in a screen's template.
 */
const code = `import '../../../components/lesson-block/lesson-block.js';

<!-- The path rows go inside -->
<balam-lesson-block
  state="open"
  unit="1"
  lesson="1"
  name="Números positivos y negativos"
  mastered="1"
  total="8"
>
  <balam-path-row state="mastered" number="1" …></balam-path-row>
</balam-lesson-block>`;

/**
 * Draws one path row per class.
 * @param {{ state: string, name: string }[]} lessonClasses - The classes.
 * @returns {string} HTML of the rows.
 */
function drawRows(lessonClasses) {
  return lessonClasses
    .map(
      (lessonClass, index) => /* HTML */ `
        <balam-path-row
          state="${lessonClass.state}"
          number="${index + 1}"
          name="${lessonClass.name}"
          href="${lessonClass.state === 'future' ? '' : '#/lesson-block'}"
          student="Ana"
        ></balam-path-row>
      `,
    )
    .join('');
}

/**
 * Shows the lesson block samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showLessonBlock(app) {
  const rows = drawRows(classes);
  // A done lesson has every class mastered
  const masteredRows = drawRows(
    classes.map((lessonClass) => ({ ...lessonClass, state: 'mastered' })),
  );

  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Lesson block</h2>
      <div class="playground__sample">
        <h3>Open: tap the header to close it</h3>
        <balam-lesson-block
          state="open"
          unit="1"
          lesson="1"
          name="Números positivos y negativos"
          mastered="1"
          total="8"
        >
          ${rows}
        </balam-lesson-block>
      </div>
      <div class="playground__sample">
        <h3>Done: closed, tap to see its classes</h3>
        <balam-lesson-block
          state="done"
          unit="1"
          lesson="1"
          name="Números positivos y negativos"
          mastered="8"
          total="8"
        >
          ${masteredRows}
        </balam-lesson-block>
      </div>
      <div class="playground__sample">
        <h3>Coming soon: cannot be opened</h3>
        <balam-lesson-block
          state="coming-soon"
          unit="1"
          lesson="2"
          name="Suma y resta de enteros"
        ></balam-lesson-block>
      </div>
      ${drawCode(code)}
    </section>
  `;
}
