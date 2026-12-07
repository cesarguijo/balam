/**
 * @file Look of the three logins (ADR 0060): the logo, the shared
 * <balam-login-form> and who to ask for a new password. Each app keeps its
 * own login screen and its own session.
 */

import '../login-form/login-form.js';

/**
 * Draws a login.
 * @param {object} [login]
 * @param {string} [login.who] - Whose app it is, e.g. "Docentes". Families
 * see none.
 * @param {string} [login.forgot] - Who to ask for a new password.
 * @returns {string} HTML of the screen.
 */
export function loginScreen({ who = '', forgot = '' } = {}) {
  return /* HTML */ `
    <div class="login">
      <header class="login__brand">
        <img src="/img/logo.svg" alt="" width="48" height="30" />
        <h1 class="login__name">Balam</h1>
        ${who ? `<p class="login__who">${who}</p>` : ''}
      </header>
      <balam-login-form data-login-form></balam-login-form>
      ${forgot ? `<p class="login__forgot">${forgot}</p>` : ''}
    </div>
  `;
}
