/**
 * @file Playground screen for the login form component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import '../../components/login-form/login-form.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  loginForm: `import '../../../components/login-form/login-form.js';

<balam-login-form></balam-login-form>

// Fires login-submit only when the data is valid
loginForm.addEventListener('login-submit', (event) => {
  const { username, password } = event.detail;
});`,
};

/**
 * Shows the login form samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showLoginForm(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Login form</h2>
      <div class="playground__sample">
        <balam-login-form data-login-form-sample></balam-login-form>
      </div>
      <p>
        Send the form with valid data: the login-submit event shows up below.
      </p>
      <pre
        class="playground__console playground__console--log"
        data-login-form-output
      ></pre>
      ${drawCode(code.loginForm)}
    </section>
  `;

  const loginForm = app.querySelector('[data-login-form-sample]');
  const loginFormOutput = app.querySelector('[data-login-form-output]');
  if (!loginForm || !loginFormOutput) {
    throw new Error('Login form sample not found in the playground');
  }

  // Prints each event with the time, so the history stays visible. The
  // password is printed too: it is a fake one, typed only to test.
  loginForm.addEventListener('login-submit', (event) => {
    if (!(event instanceof CustomEvent)) return;
    const time = new Date().toLocaleTimeString();
    const detail = JSON.stringify(event.detail);
    loginFormOutput.textContent += `[${time}] login-submit ${detail}
`;
    loginFormOutput.scrollTop = loginFormOutput.scrollHeight;
  });
}
