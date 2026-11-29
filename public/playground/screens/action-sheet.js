/**
 * @file Playground screen for the action sheet component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { t } from '../../js/i18n/es.js';
import { BalamActionSheet } from '../../components/action-sheet/action-sheet.js';
import '../../components/button/button.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  actionSheet: `import '../../../components/action-sheet/action-sheet.js';

<!-- One sheet per screen, filled on each open() -->
<balam-action-sheet data-action-sheet></balam-action-sheet>

sheet.open({
  iconName: 'megaphone',
  title: title,
  subtitle: body,
  items: [
    { iconName: 'edit', text: t('notice.edit.title'), action: () => { … } },
    { iconName: 'trash', text: t('notice.delete.title'), variant: 'danger', action: () => { … } },
  ],
});`,
};

/**
 * Shows the action sheet samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showActionSheet(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Action sheet</h2>
      <div class="playground__sample">
        <h3>Tap the button to open it</h3>
        <balam-button
          text="Open the sheet"
          variant="secondary"
          data-action-sheet-open
        ></balam-button>
        <balam-action-sheet data-action-sheet-sample></balam-action-sheet>
      </div>
      <pre
        class="playground__console playground__console--log"
        data-action-sheet-output
      ></pre>
      ${drawCode(code.actionSheet)}
    </section>
  `;

  setUpActionSheet(app);
}

/**
 * Opens the sample sheet with a notice's options and prints each tapped
 * option below, so the sheet can be tried without a real notice.
 * @param {HTMLElement} app - The playground, already drawn.
 * @throws {Error} If the sample is missing from the template.
 */
function setUpActionSheet(app) {
  const openButton = app.querySelector('[data-action-sheet-open]');
  const sheet = app.querySelector('[data-action-sheet-sample]');
  const output = app.querySelector('[data-action-sheet-output]');
  if (!openButton || !(sheet instanceof BalamActionSheet) || !output) {
    throw new Error('Action sheet sample not found in the playground');
  }

  /**
   * Builds a fake action that prints the tapped option with the time.
   * @param {string} name - Name of the option, to print.
   * @returns {() => void} The action for that option.
   */
  const logTap = (name) => () => {
    const time = new Date().toLocaleTimeString();
    output.textContent += `[${time}] Tapped: ${name}\n`;
    output.scrollTop = output.scrollHeight;
  };

  openButton.addEventListener('click', () => {
    sheet.open({
      iconName: 'megaphone',
      title: 'Suspensión de clases',
      subtitle: 'Mañana no hay clases por junta de consejo.',
      items: [
        {
          iconName: 'edit',
          text: t('notice.edit.title'),
          description: t('notice.edit.description'),
          action: logTap('edit'),
        },
        {
          iconName: 'trash',
          text: t('notice.delete.title'),
          description: t('notice.delete.description'),
          variant: 'danger',
          action: logTap('delete'),
        },
      ],
    });
  });
}
