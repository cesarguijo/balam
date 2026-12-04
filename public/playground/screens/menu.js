/**
 * @file Playground screen for the menu component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { BalamMenu } from '../../components/menu/menu.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  menu: `import '../../../components/menu/menu.js';

// items before append: connectedCallback draws them on entering the page
const menu = document.createElement('balam-menu');
menu.items = [
  { icon: 'books', text: t('…'), action: () => { … } },
  { icon: 'user-circle', text: t('…'), action: () => { … } },
  { icon: 'device-mobile-down', text: t('…'), action: () => { … } },
];
container.append(menu);`,
};

/**
 * Shows the menu samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showMenu(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Menu</h2>
      <div class="playground__sample" data-menu-sample></div>
      <p>Open the menu and tap an option: its action shows up below.</p>
      <pre
        class="playground__console playground__console--log"
        data-menu-output
      ></pre>
      ${drawCode(code.menu)}
    </section>
  `;

  // The menu is created in JS, not in the template: its items must be set
  // before it enters the page, because connectedCallback draws them.
  // TODO: use t() once the menu keys exist in es.js.
  const menuSample = app.querySelector('[data-menu-sample]');
  const menuOutput = app.querySelector('[data-menu-output]');
  if (!menuSample || !menuOutput) {
    throw new Error('Menu sample not found in the playground');
  }
  const menu = document.createElement('balam-menu');
  if (!(menu instanceof BalamMenu)) throw new Error('<balam-menu> not defined');

  /**
   * Builds a fake action that adds a line with the tapped option and the
   * time, so the history of taps stays visible.
   * @param {string} name - Name of the option, to print.
   * @returns {() => void} The action for that option.
   */
  const logTap = (name) => () => {
    const time = new Date().toLocaleTimeString();
    menuOutput.textContent += `[${time}] Tapped: ${name}\n`;
    // Follows the newest line, like a real console
    menuOutput.scrollTop = menuOutput.scrollHeight;
  };

  menu.items = [
    { icon: 'books', text: 'Libros', action: logTap('books') },
    { icon: 'user-circle', text: 'Cuenta', action: logTap('account') },
    {
      icon: 'device-mobile-down',
      text: 'Instalar app',
      action: logTap('install'),
    },
  ];
  menuSample.append(menu);
}
