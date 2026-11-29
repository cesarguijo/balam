/**
 * @file Playground screen for the text field component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { t } from '../../js/i18n/es.js';
import '../../components/button/button.js';
import '../../components/text-field/text-field.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  textFieldNormal: `import '../../../components/text-field/text-field.js';

<balam-text-field
  label="\${t('login.username.label')}"
  left-icon="user"
  placeholder="\${t('login.username.placeholder')}"
></balam-text-field>
<balam-text-field
  label="\${t('login.password.label')}"
  left-icon="lock"
  type="password"
  placeholder="\${t('login.password.placeholder')}"
></balam-text-field>`,
  textFieldError: `<balam-text-field
  error-message="\${t('login.error.usernameEmpty')}"
  label="\${t('login.username.label')}"
></balam-text-field>

// In JS: show and clear the error
field.setAttribute('error-message', t('login.error.usernameEmpty'));
field.removeAttribute('error-message');`,
  textFieldForm: `<!-- Without name, the field is missing from FormData -->
<form data-my-form>
  <balam-text-field name="username" autocomplete="username" …></balam-text-field>
  <balam-text-field name="password" autocomplete="current-password" type="password" …></balam-text-field>
  <balam-button text="\${t('login.button.default')}"></balam-button>
</form>

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const username = String(formData.get('username') ?? '');
});`,
  textFieldDisabled: `<balam-text-field
  disabled
  label="\${t('login.username.label')}"
></balam-text-field>`,
};

/**
 * Shows the text field samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showTextField(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Text field</h2>
      <div class="playground__sample">
        <h3>Normal state</h3>
        <balam-text-field
          label="${t('login.username.label')}"
          left-icon="user"
          placeholder="${t('login.username.placeholder')}"
        ></balam-text-field>
        <balam-text-field
          label="${t('login.password.label')}"
          left-icon="lock"
          type="password"
          placeholder="${t('login.password.placeholder')}"
        ></balam-text-field>
      </div>
      ${drawCode(code.textFieldNormal)}
      <div class="playground__sample">
        <h3>Error state</h3>
        <balam-text-field
          error-message="${t('login.error.usernameEmpty')}"
          label="${t('login.username.label')}"
          left-icon="user"
          placeholder="${t('login.username.placeholder')}"
        ></balam-text-field>
        <balam-text-field
          error-message="${t('login.error.passwordEmpty')}"
          label="${t('login.password.label')}"
          left-icon="lock"
          type="password"
          placeholder="${t('login.password.placeholder')}"
        ></balam-text-field>
      </div>
      ${drawCode(code.textFieldError)}
      <form class="playground__sample" data-form-sample>
        <h3>Inside a form</h3>
        <p>Type and tap Entrar: what the form sends shows up below.</p>
        <balam-text-field
          name="username"
          autocomplete="username"
          label="${t('login.username.label')}"
          left-icon="user"
          placeholder="${t('login.username.placeholder')}"
        ></balam-text-field>
        <balam-text-field
          name="password"
          autocomplete="current-password"
          label="${t('login.password.label')}"
          left-icon="lock"
          type="password"
          placeholder="${t('login.password.placeholder')}"
        ></balam-text-field>
        <balam-button text="${t('login.button.default')}"></balam-button>
        <pre data-form-output></pre>
      </form>
      ${drawCode(code.textFieldForm)}
      <div class="playground__sample">
        <h3>Disabled state</h3>
        <balam-text-field
          disabled
          label="${t('login.username.label')}"
          left-icon="user"
          placeholder="${t('login.username.placeholder')}"
        ></balam-text-field>
        <balam-text-field
          disabled
          label="${t('login.password.label')}"
          left-icon="lock"
          type="password"
          placeholder="${t('login.password.placeholder')}"
        ></balam-text-field>
      </div>
      ${drawCode(code.textFieldDisabled)}
    </section>
  `;

  const form = app.querySelector('[data-form-sample]');
  const formOutput = app.querySelector('[data-form-output]');
  if (!(form instanceof HTMLFormElement) || !formOutput) {
    throw new Error('Form sample not found in the playground');
  }

  // Shows what the form really sends: an input without `name` is missing
  // from FormData, so this reveals whether the field passes it through.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    formOutput.textContent = JSON.stringify(data, null, 2);
  });
}
