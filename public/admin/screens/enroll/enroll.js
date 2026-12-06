/**
 * @file Balam Admin's "new family" screen (ADR 0038): a form in two tabs
 * (guardian and student). It checks the data with `checkEnrollment`, creates
 * the account with the adapter and shows the username and password to give
 * to the family. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkEnrollment, EnrollError } from '../../js/enroll.js';
import { enroll } from '../../js/enroll-adapter.js';
import { confirmNoDuplicates } from './duplicate-warning.js';
import { showFieldErrors, studentFields } from './student-fields.js';

/** @typedef {import('../../js/enroll.js').FieldErrors} FieldErrors */
/** @typedef {import('../../js/enroll-adapter.js').NewAccount} NewAccount */

/** The fields of each tab, to open the tab that has an error. */
const GUARDIAN_FIELDS = [
  'guardianFirstName',
  'guardianLastName',
  'guardianPhone',
  'guardianIdNumber',
];

/**
 * Shows the enrollment screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back, e.g. to show the home screen.
 */
export function showEnroll(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="enroll">
      <h1 class="text-title">${t('admin.enroll.title')}</h1>
      <div class="enroll__tabs" role="tablist">
        <button
          type="button"
          class="enroll__tab enroll__tab--selected"
          role="tab"
          aria-selected="true"
          aria-controls="enroll-guardian"
          data-tab="guardian"
        >
          ${t('admin.enroll.tab.guardian')}
        </button>
        <button
          type="button"
          class="enroll__tab"
          role="tab"
          aria-selected="false"
          aria-controls="enroll-student"
          data-tab="student"
        >
          ${t('admin.enroll.tab.student')}
        </button>
      </div>

      <form class="enroll__form" novalidate data-enroll-form>
        <div class="enroll__panel" id="enroll-guardian" role="tabpanel">
          <p class="text-body">${t('admin.enroll.guardian-hint')}</p>
          <balam-text-field
            name="guardianFirstName"
            label="${t('admin.enroll.guardian-first-name')}"
            placeholder="${t('admin.enroll.guardian-first-name.example')}"
          ></balam-text-field>
          <balam-text-field
            name="guardianLastName"
            label="${t('admin.enroll.guardian-last-name')}"
            placeholder="${t('admin.enroll.guardian-last-name.example')}"
          ></balam-text-field>
          <balam-text-field
            name="guardianPhone"
            type="tel"
            label="${t('admin.enroll.guardian-phone')}"
          ></balam-text-field>
          <balam-text-field
            name="guardianIdNumber"
            label="${t('admin.enroll.guardian-id-number')}"
          ></balam-text-field>
        </div>

        <div class="enroll__panel" id="enroll-student" role="tabpanel" hidden>
          ${studentFields()}
        </div>

        <div class="enroll__panel" data-enroll-duplicates hidden></div>
        <p class="enroll__banner" role="alert" data-enroll-banner hidden></p>
        <balam-button
          data-enroll-submit
          text="${t('admin.enroll.submit')}"
          loading-text="${t('admin.enroll.submitting')}"
        ></balam-button>
      </form>

      <balam-button
        data-enroll-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const form = requireElement(app, '[data-enroll-form]', HTMLFormElement);
  const submitButton = requireElement(app, '[data-enroll-submit]', BalamButton);
  const banner = requireElement(app, '[data-enroll-banner]', HTMLElement);
  const duplicates = requireElement(
    app,
    '[data-enroll-duplicates]',
    HTMLElement,
  );

  app.querySelectorAll('[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      openTab(app, tab.getAttribute('data-tab') ?? 'guardian');
    });
  });

  requireElement(app, '[data-enroll-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    const formValues = Object.fromEntries(new FormData(form));
    const check = checkEnrollment(
      /** @type {Record<string, string>} */ (formValues),
    );
    showErrorsAndOpenTab(app, check.valid ? {} : check.errors);
    if (!check.valid) return;

    submitButton.loading = true;
    confirmNoDuplicates(duplicates, {
      name: check.enrollment.childName,
      idNumber: check.enrollment.idNumber,
    })
      .then((goOn) => {
        if (!goOn) return undefined;
        return enroll(check.enrollment).then((account) =>
          account
            ? showAccount(app, account, onBack)
            : showEnrolledWithoutFamily(app, onBack),
        );
      })
      .catch((error) => {
        const type = error instanceof EnrollError ? error.type : 'unknown';
        banner.textContent = t(`admin.enroll.error.${type}`);
        banner.hidden = false;
      })
      .finally(() => {
        submitButton.loading = false;
      });
  });
}

/**
 * Shows one tab and hides the other.
 * @param {HTMLElement} app
 * @param {string} name - `guardian` or `student`.
 */
function openTab(app, name) {
  app.querySelectorAll('[data-tab]').forEach((tab) => {
    const selected = tab.getAttribute('data-tab') === name;
    tab.classList.toggle('enroll__tab--selected', selected);
    tab.setAttribute('aria-selected', String(selected));
  });
  requireElement(app, '#enroll-guardian', HTMLElement).hidden =
    name !== 'guardian';
  requireElement(app, '#enroll-student', HTMLElement).hidden =
    name !== 'student';
}

/**
 * Shows the errors, then opens the tab that has one: the guardian tab
 * first, so the admin always sees what to fix.
 * @param {HTMLElement} app
 * @param {FieldErrors} errors
 */
function showErrorsAndOpenTab(app, errors) {
  showFieldErrors(app, errors);
  const fieldsWithError = Object.keys(errors);
  if (fieldsWithError.some((field) => GUARDIAN_FIELDS.includes(field))) {
    openTab(app, 'guardian');
  } else if (fieldsWithError.length > 0) {
    openTab(app, 'student');
  }
}

/**
 * Replaces the form with a confirmation: the student is enrolled but there
 * is no family account yet (ADR 0040).
 * @param {HTMLElement} app
 * @param {() => void} onBack
 */
function showEnrolledWithoutFamily(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="enroll">
      <h1 class="text-title">${t('admin.enroll.title')}</h1>
      ${callout(
        t('admin.enroll.done-no-family.text'),
        'success',
        t('admin.enroll.done-no-family.title'),
      )}
      <balam-button
        data-enroll-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;
  requireElement(app, '[data-enroll-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );
}

/**
 * Replaces the form with the new account's username and password, and a
 * button that copies both, ready to paste in a message to the family.
 * @param {HTMLElement} app
 * @param {NewAccount} account
 * @param {() => void} onBack
 */
export function showAccount(app, account, onBack) {
  const username = escapeHtml(account.username);
  const password = escapeHtml(account.password);
  const text = /* HTML */ `
    ${t('admin.enroll.done.username')} <strong>${username}</strong><br />
    ${t('admin.enroll.done.password')} <strong>${password}</strong>
  `;
  app.innerHTML = /* HTML */ `
    <div class="enroll">
      <h1 class="text-title">${t('admin.enroll.title')}</h1>
      ${callout(text, 'success', t('admin.enroll.done.title'))}
      <balam-button
        data-enroll-copy
        icon="copy"
        variant="secondary"
        text="${t('admin.enroll.copy')}"
      ></balam-button>
      <p class="enroll__copied" role="status" data-enroll-copied></p>
      <balam-button
        data-enroll-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const copied = requireElement(app, '[data-enroll-copied]', HTMLElement);
  requireElement(app, '[data-enroll-copy]', BalamButton).addEventListener(
    'click',
    () => {
      const message =
        `${t('admin.enroll.done.username')} ${account.username}\n` +
        `${t('admin.enroll.done.password')} ${account.password}`;
      navigator.clipboard
        .writeText(message)
        .then(() => {
          copied.innerHTML = `${icon('clipboard-check')} ${t('admin.enroll.copied')}`;
        })
        .catch(() => {
          copied.textContent = t('admin.enroll.copy-failed');
        });
    },
  );
  requireElement(app, '[data-enroll-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );
}
