/**
 * @file Balam Admin's login screen: the shared <balam-login-form> with the
 * admins' session. The form shows its own errors, "no internet" included.
 * It reuses the families' login layout (`login.css`), so it looks the same.
 */

import { BalamLoginForm } from '../../../components/login-form/login-form.js';
import { decorations } from '../../../js/decorations.js';
import { t } from '../../../js/i18n/es.js';
import { adminSession } from '../../js/admin-session.js';

/**
 * Shows the admins' login screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onLoggedIn - Runs after a successful login, e.g. to show the home screen.
 */
export function showLogin(app, onLoggedIn) {
  app.innerHTML = /* HTML */ `
    <div class="outside-layout login">
      <div class="backdrop">
        ${decorations['fret-bottom-left']} ${decorations['fret-top-left']}
        ${decorations['fret-top-right']} ${decorations['fret-bottom-right']}
        ${decorations['wave-top']} ${decorations['wave-bottom']}
      </div>
      <div class="login__content">
        <header class="identity">
          <div class="identity__logo">
            <img
              src="/img/icon-192.png"
              alt="${t('identity.logoAlt')}"
              width="52"
              height="52"
            />
          </div>
          <p class="identity__name">${t('admin.name')}</p>
          <h1 class="text-title">${t('admin.login.title')}</h1>
          <p class="identity__tagline">${t('admin.login.subtitle')}</p>
        </header>
        <balam-login-form data-login-form></balam-login-form>
      </div>
    </div>
  `;

  const loginForm = app.querySelector('[data-login-form]');
  if (!(loginForm instanceof BalamLoginForm)) {
    throw new Error('[data-login-form] not found in login');
  }

  loginForm.addEventListener('login-submit', (event) => {
    if (!(event instanceof CustomEvent)) return;
    loginForm.setLoading(true);
    const { username, password } = event.detail;
    adminSession
      .logIn(username, password)
      .then(onLoggedIn)
      .catch((error) => {
        loginForm.showError(error.type);
      })
      .finally(() => {
        loginForm.setLoading(false);
      });
  });
}
