/**
 * @file Playground screen for the card component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { avatar, getInitial } from '../../components/avatar/avatar.js';
import { card } from '../../components/card/card.js';
import { splitNotice } from '../../js/notice.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  card: `import { card } from '../../../components/card/card.js';

<!-- Default (with border): groups settings, as in the account screen -->
\${card(/* HTML */ \`
  <div class="account__profile">
    \${avatar({ text: getInitial(family.username) })}
    <p class="text-body">@\${family.username}</p>
  </div>
\`)}

<!-- borderless: content to read, one card per notice -->
import { splitNotice } from '../js/notice.js';

\${notices
  .map((notice) => {
    const { title, body } = splitNotice(notice.text);
    return card(
      /* HTML */ \`
        <h2 class="text-title">\${title}</h2>
        <p class="text-body">\${body}</p>
      \`,
      'borderless',
    );
  })
  .join('')}`,
};

/**
 * Shows the card samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showCard(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Card</h2>
      <div class="playground__sample">
        <h3>Default (with border): account profile</h3>
        ${card(/* HTML */ `
          <div class="playground__row">
            ${avatar({ text: getInitial('arguijoreyes') })}
            <p class="text-body"><strong>User:</strong> @arguijoreyes</p>
          </div>
        `)}
        <h3>Borderless: notices</h3>
        ${[
          'Early dismissal\nToday, March 10, students leave at 3:00 PM to decorate for Father’s Day.',
          'Parent meeting\nReminder: the parent meeting is on Thursday at 6:00 PM.',
        ]
          .map((text) => {
            const { title, body } = splitNotice(text);
            return card(
              /* HTML */ `
                <h4 class="text-title">${title}</h4>
                <p class="text-body">${body}</p>
              `,
              'borderless',
            );
          })
          .join('')}
      </div>
      ${drawCode(code.card)}
    </section>
  `;
}
