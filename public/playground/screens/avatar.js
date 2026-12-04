/**
 * @file Playground screen for the avatar component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { avatar, getInitial } from '../../components/avatar/avatar.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  avatar: `import { avatar, getInitial } from '../../../components/avatar/avatar.js';

<!-- Family: no order, bigger and amber -->
\${avatar({ text: getInitial(family.username) })}

<!-- Child: the order (from 1) picks one of the colors, then they repeat -->
\${family.children
  .map((child, index) => avatar({ text: getInitial(child.name), order: index + 1 }))
  .join('')}

<!-- Teacher's groups: the text is the group, and an icon for "All my groups" -->
\${avatar({ text: '7-1', order: 1 })}
\${avatar({ iconName: 'groups' })}`,
};

/**
 * Shows the avatar samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showAvatar(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Avatar</h2>
      <div class="playground__sample">
        <h3>Family</h3>
        <div class="playground__row">
          ${avatar({ text: getInitial('arguijoreyes') })}
        </div>
        <h3>Children (the 5th repeats color 1)</h3>
        <div class="playground__row">
          ${['Ana', 'Luis', 'Óscar', 'Emma', 'Iris']
            .map((name, index) =>
              avatar({ text: getInitial(name), order: index + 1 }),
            )
            .join('')}
        </div>
        <h3>Edge cases: accent and empty name</h3>
        <div class="playground__row">
          ${avatar({ text: getInitial('Ángel'), order: 1 })}
          ${avatar({ text: getInitial(''), order: 2 })}
          ${avatar({ text: getInitial(null) })}
        </div>
        <h3>Teacher's groups: "All my groups" and two groups</h3>
        <div class="playground__row">
          ${avatar({ iconName: 'groups' })} ${avatar({ text: '7-1', order: 1 })}
          ${avatar({ text: '8-2', order: 2 })}
        </div>
      </div>
      ${drawCode(code.avatar)}
    </section>
  `;
}
