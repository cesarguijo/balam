/**
 * @file Login screen: lets a family sign in with their username and
 * password.
 */

import { loginScreen } from '../../../components/login-screen/login-screen.js';
import { t } from '../../../js/i18n/es.js';
import { BalamLoginForm } from '../../../components/login-form/login-form.js';
import { familySession } from '../../js/family-session.js';

/**
 * Shows the login screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showLogin(app) {
  app.innerHTML = loginScreen({ forgot: t('login.forgotPassword') });

  const loginForm = app.querySelector('[data-login-form]');
  if (!(loginForm instanceof BalamLoginForm)) {
    throw new Error('[data-login-form] not found in login');
  }

  loginForm.addEventListener('login-submit', (event) => {
    loginForm.setLoading(true);
    if (!(event instanceof CustomEvent)) return;
    const { username, password } = event.detail;
    familySession
      .logIn(username, password)
      .then(() => {
        location.replace('#/notices');
      })
      .catch((error) => {
        loginForm.showError(error.type);
      })
      .finally(() => {
        loginForm.setLoading(false);
      });
  });
}
