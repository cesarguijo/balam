/**
 * @file Balam Admin's home screen: the app bar with the ⋮ menu (log out) and
 * the options of the admin, grouped by task, one card per group.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { card } from '../../../components/card/card.js';
import { list } from '../../../components/list/list.js';
import { BalamMenu } from '../../../components/menu/menu.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { adminSession } from '../../js/admin-session.js';
import { homeGroups } from '../../js/home-groups.js';

/**
 * What each row of the home screen does. The names match `action` in
 * `home-groups.js`.
 * @typedef {object} HomeActions
 * @property {() => void} onLoggedOut - Runs after logging out, e.g. to show the login.
 * @property {() => void} onEnroll - Enroll a new family.
 * @property {() => void} onAddChild - Add a child to a family that exists.
 * @property {() => void} onAccounts - See the usernames and passwords.
 * @property {() => void} onStudents - Look for a student.
 * @property {() => void} onLink - Make the account of a student who has none.
 * @property {() => void} onPhotos - Back up or restore the photos.
 * @property {() => void} onAttendance - The month's attendance report.
 * @property {() => void} onAges - The age statistics.
 * @property {() => void} onGrades - Type grades.
 * @property {() => void} onGradesReport - The grades report.
 * @property {() => void} onPersonality - Close a partial's personality grades.
 * @property {() => void} onHonorRoll - The honor roll.
 * @property {() => void} onFailingList - The failing list.
 */

/**
 * Draws one group: its title and a card with one row per option.
 * @param {import('../../js/home-groups.js').HomeGroup} group - Group to draw.
 * @returns {string} HTML of the group.
 */
function drawGroup(group) {
  const rows = group.rows.map((row) => ({
    tag: /** @type {const} */ ('button'),
    selector: `data-action="${row.action}"`,
    leading: icon(row.icon),
    content: t(row.text),
    trailing: icon('chevron-right'),
  }));

  return /* HTML */ `
    <section class="admin-home__group">
      <h2 class="admin-home__group-title text-label">${t(group.title)}</h2>
      ${card(list(rows))}
    </section>
  `;
}

/**
 * Shows the admins' home screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {HomeActions} actions - What each row does when tapped.
 */
export function showHome(app, actions) {
  const start = /* HTML */ `
    <img class="admin-home__logo" src="/img/icon-512.png" alt="" />
    <h1>${t('admin.name')}</h1>
  `;
  const end = /* HTML */ `<balam-menu data-balam-menu></balam-menu>`;

  app.innerHTML = /* HTML */ `
    <div class="admin-home">
      ${drawAppBar(start, end)}
      <main class="admin-home__content">
        ${homeGroups.map(drawGroup).join('')}
      </main>
    </div>
  `;

  const menu = app.querySelector('[data-balam-menu]');
  if (!(menu instanceof BalamMenu)) {
    throw new Error('[data-balam-menu] not found in home');
  }
  menu.items = [
    {
      icon: 'logout',
      text: t('account.logout'),
      action: () => {
        adminSession.logOut().then(actions.onLoggedOut);
      },
    },
  ];

  // One listener for all the rows (event delegation): the row says which
  // action it runs in its data-action attribute.
  app
    .querySelector('.admin-home__content')
    ?.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const row = event.target.closest('[data-action]');
      if (!(row instanceof HTMLElement)) return;
      const name = row.dataset.action;
      if (name === undefined || !(name in actions)) {
        throw new Error(`No action named ${name} in home`);
      }
      actions[/** @type {keyof HomeActions} */ (name)]();
    });
}
