/**
 * @file Balam Admin's login screen, with the admins' session. The form shows
 * its own errors, "no internet" included.
 */

import { BalamLoginForm } from '../../../components/login-form/login-form.js';
import { loginScreen } from '../../../components/login-screen/login-screen.js';
import { t } from '../../../js/i18n/es.js';
import { adminSession } from '../../js/admin-session.js';

/**
 * Shows the admins' login screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onLoggedIn - Runs after a successful login, e.g. to show the home screen.
 */
export function showLogin(app, onLoggedIn) {
  app.innerHTML = loginScreen({ who: t('admin.name') });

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
