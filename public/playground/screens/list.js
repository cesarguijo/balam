/**
 * @file Playground screen for the list component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { icon } from '../../js/icons.js';
import { avatar, getInitial } from '../../components/avatar/avatar.js';
import { card } from '../../components/card/card.js';
import { list } from '../../components/list/list.js';
import { drawSwitch } from '../../components/switch/switch.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  list: `import { list } from '../../../components/list/list.js';

// One object per row; list() draws the <ul> and a <li> for each
\${card(
  list([
    // div (default): only shows data
    ...family.children.map((child, index) => ({
      leading: avatar({ text: getInitial(child.name), order: index + 1 }),
      content: child.name,
      trailing: child.grade,
    })),

    // button: does something when tapped
    {
      leading: icon('refresh'),
      content: t('account.refresh'),
      tag: 'button',
    },

    // label: tapping anywhere on the row flips the switch
    {
      leading: icon('bell'),
      content: t('account.notifications'),
      trailing: drawSwitch(false, false),
      tag: 'label',
    },
  ]),
)}`,
};

/**
 * Shows the list samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showList(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">List</h2>
      <div class="playground__sample">
        <h3>Account rows, inside a card</h3>
        ${card(
          list([
            {
              leading: avatar({ text: getInitial('Ana'), order: 1 }),
              content: 'Ana Smith',
              trailing: '7-1',
            },
            {
              leading: avatar({ text: getInitial('Luis'), order: 2 }),
              content: 'Luis Smith',
              trailing: '8-1',
            },
            {
              leading: icon('clock'),
              content: 'Refresh data',
              tag: 'button',
            },
            {
              leading: icon('megaphone'),
              content: 'Notifications',
              trailing: drawSwitch(false, false),
              tag: 'label',
            },
            {
              leading: icon('share'),
              content: 'Requests and questions',
              tag: 'button',
            },
          ]),
        )}
      </div>
      ${drawCode(code.list)}
    </section>
  `;
}
