/**
 * @file Playground screen for the nav bar component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { avatar } from '../../components/avatar/avatar.js';
import { list } from '../../components/list/list.js';
import { drawAppBar } from '../../components/app-bar/app-bar.js';
import { drawLockup } from '../../components/lockup/lockup.js';
import { drawNavbar } from '../../components/nav-bar/nav-bar.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  navBar: `import { drawNavbar } from '../../../components/nav-bar/nav-bar.js';

<!-- The item whose href is the current route is marked as active -->
\${drawNavbar([
  { href: '#/groups', icon: 'groups', label: t('…') },
  { href: '#/account', icon: 'user-circle', label: t('…') },
])}`,
};

/**
 * Shows the nav bar samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showNavBar(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Nav bar</h2>
      <div class="playground__sample">
        <h3>Inside a 320 px phone</h3>
        <div class="playground__phone" data-nav-bar-sample>
          ${drawAppBar(drawLockup())}
          <div class="playground__phone-content">
            ${list([
              {
                leading: avatar({ iconName: 'groups' }),
                content: 'Todos mis grupos',
              },
              {
                leading: avatar({ text: '7-1', order: 1 }),
                content: 'Séptimo - 1',
              },
              {
                leading: avatar({ text: '8-2', order: 2 }),
                content: 'Octavo - 2',
              },
            ])}
          </div>
          ${drawNavbar([
            { href: '#/nav-bar', icon: 'groups', label: 'Grupos' },
            { href: '#/account', icon: 'user-circle', label: 'Cuenta' },
          ])}
        </div>
      </div>
      <p>
        Tap an item: it does not navigate here, it becomes active and shows up
        below.
      </p>
      <pre
        class="playground__console playground__console--log"
        data-nav-bar-output
      ></pre>
      ${drawCode(code.navBar)}
    </section>
  `;

  setUpNavBar(app);
}

/**
 * Keeps the sample nav bar from leaving the playground: each tap marks the
 * item as active, as the real route change would, and prints it below.
 * @param {HTMLElement} app - The playground, already drawn.
 * @throws {Error} If the sample is missing from the template.
 */
function setUpNavBar(app) {
  const phone = app.querySelector('[data-nav-bar-sample]');
  const output = app.querySelector('[data-nav-bar-output]');
  if (!phone || !output) {
    throw new Error('Nav bar sample not found in the playground');
  }

  /**
   * Marks one item as active and the rest as not, as a route change would.
   * @param {Element} link - The item to mark.
   */
  const markActive = (link) => {
    phone.querySelectorAll('.nav-bar__item').forEach((item) => {
      item.classList.toggle('nav-bar__item_active', item === link);
      if (item === link) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  };

  // The real bar marks the item of the current route; here none matches,
  // so the first one starts active.
  const first = phone.querySelector('.nav-bar__item');
  if (first) markActive(first);

  phone.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('.nav-bar__item');
    if (!(link instanceof HTMLAnchorElement)) return;
    event.preventDefault(); // stays in the playground
    markActive(link);

    const time = new Date().toLocaleTimeString();
    const label = link.textContent?.trim();
    output.textContent += `[${time}] Tapped: ${label} → ${link.getAttribute('href')}\n`;
    output.scrollTop = output.scrollHeight;
  });
}
