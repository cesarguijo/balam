/**
 * @file Balam Admin's home screen. For now it only has the app name and the
 * log-out button; the enrollment screens come next (work plan, pieces 13+).
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { adminSession } from '../../js/admin-session.js';

/**
 * Shows the admins' home screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onLoggedOut - Runs after logging out, e.g. to show the login.
 */
export function showHome(app, onLoggedOut) {
  app.innerHTML = /* HTML */ `
    <div class="admin-home">
      <h1 class="admin-home__title text-title">${t('admin.name')}</h1>
      <balam-button
        data-logout
        text="${t('account.logout')}"
        variant="danger-secondary"
      ></balam-button>
    </div>
  `;

  const logoutButton = app.querySelector('[data-logout]');
  if (!(logoutButton instanceof BalamButton)) {
    throw new Error('[data-logout] not found in home');
  }

  logoutButton.addEventListener('click', () => {
    adminSession.logOut().then(onLoggedOut);
  });
}
