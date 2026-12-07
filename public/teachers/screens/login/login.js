/**
 * @file Teachers' login screen. It logs in with the teachers' session, not
 * the families' one (ADR 0012).
 */

import { BalamLoginForm } from '../../../components/login-form/login-form.js';
import { loginScreen } from '../../../components/login-screen/login-screen.js';
import { t } from '../../../js/i18n/es.js';
import { teacherSession } from '../../js/teacher-session.js';

/**
 * Shows the teachers' login screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showLogin(app) {
  app.innerHTML = loginScreen({
    who: t('login.who.teachers'),
    forgot: t('login.forgotPassword.teachers'),
  });

  const loginForm = app.querySelector('[data-login-form]');
  if (!(loginForm instanceof BalamLoginForm)) {
    throw new Error('[data-login-form] not found in login');
  }

  loginForm.addEventListener('login-submit', (event) => {
    loginForm.setLoading(true);
    if (!(event instanceof CustomEvent)) return;
    const { username, password } = event.detail;
    teacherSession
      .logIn(username, password)
      .then(() => {
        location.replace('#/progress');
      })
      .catch((error) => {
        loginForm.showError(error.type);
      })
      .finally(() => {
        loginForm.setLoading(false);
      });
  });
}
