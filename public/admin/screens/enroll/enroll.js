/**
 * @file Balam Admin's "new family" screen (ADR 0038): a form in two tabs
 * (guardian and student). It checks the data with `checkEnrollment`, creates
 * the account with the adapter and shows the username and password to give
 * to the family. It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkEnrollment, EnrollError } from '../../js/enroll.js';
import { enroll } from '../../js/enroll-adapter.js';
import { confirmNoDuplicates } from './duplicate-warning.js';
import {
  fillEnrolledToday,
  showFieldErrors,
  studentFields,
} from './student-fields.js';

/** @typedef {import('../../js/enroll.js').FieldErrors} FieldErrors */
/** @typedef {import('../../js/enroll-adapter.js').NewAccount} NewAccount */

/** The guardian's fields, to know which tab has an error. */
const GUARDIAN_FIELDS = [
  'guardianFirstName',
  'guardianLastName',
  'guardianPhone',
  'guardianIdNumber',
];

/**
 * The app bar with the back arrow and the screen title.
 * @param {string} [title] - "Inscribir alumno" when not given.
 * @returns {string} HTML.
 */
function appBar(title = t('admin.enroll.title')) {
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-enroll-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${title}</h1>
  `);
}

/**
 * Shows the enrollment screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back, e.g. to show the home screen.
 */
export function showEnroll(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="enroll">
      ${appBar()}
      <main class="enroll__content">
        <div class="enroll__tabs" role="tablist">
          <button
            type="button"
            class="enroll__tab enroll__tab--selected"
            role="tab"
            aria-selected="true"
            aria-controls="enroll-student"
            data-tab="student"
          >
            ${t('admin.enroll.tab.student')}
          </button>
          <button
            type="button"
            class="enroll__tab"
            role="tab"
            aria-selected="false"
            aria-controls="enroll-guardian"
            data-tab="guardian"
          >
            ${t('admin.enroll.tab.guardian')}
          </button>
        </div>

        <form class="enroll__form" novalidate data-enroll-form>
          <div class="enroll__panel" id="enroll-student" role="tabpanel">
            ${studentFields()}
          </div>

          <div
            class="enroll__panel"
            id="enroll-guardian"
            role="tabpanel"
            hidden
          >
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

          <div class="enroll__panel" data-enroll-duplicates hidden></div>
          <p class="enroll__banner" role="alert" data-enroll-banner hidden></p>
          <balam-button
            data-enroll-submit
            text="${t('admin.enroll.submit')}"
            loading-text="${t('admin.enroll.submitting')}"
          ></balam-button>
        </form>
      </main>
    </div>
  `;
  fillEnrolledToday(app);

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
      openTab(app, tab.getAttribute('data-tab') ?? 'student');
    });
  });

  requireElement(app, '[data-enroll-back]', HTMLElement).addEventListener(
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
            ? showAccount(app, account, onBack, {
                onAnother: () => showEnroll(app, onBack),
              })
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
 * @param {string} name - `student` or `guardian`.
 */
function openTab(app, name) {
  app.querySelectorAll('[data-tab]').forEach((tab) => {
    const selected = tab.getAttribute('data-tab') === name;
    tab.classList.toggle('enroll__tab--selected', selected);
    tab.setAttribute('aria-selected', String(selected));
  });
  requireElement(app, '#enroll-student', HTMLElement).hidden =
    name !== 'student';
  requireElement(app, '#enroll-guardian', HTMLElement).hidden =
    name !== 'guardian';
}

/**
 * Shows the errors. A dot marks each tab that has one, and the student tab
 * opens first, because it is the main one.
 * @param {HTMLElement} app
 * @param {FieldErrors} errors
 */
function showErrorsAndOpenTab(app, errors) {
  showFieldErrors(app, errors);
  const fieldsWithError = Object.keys(errors);
  const guardianHasError = fieldsWithError.some((field) =>
    GUARDIAN_FIELDS.includes(field),
  );
  const studentHasError = fieldsWithError.some(
    (field) => !GUARDIAN_FIELDS.includes(field),
  );
  requireElement(app, '[data-tab="student"]', HTMLElement).classList.toggle(
    'enroll__tab--error',
    studentHasError,
  );
  requireElement(app, '[data-tab="guardian"]', HTMLElement).classList.toggle(
    'enroll__tab--error',
    guardianHasError,
  );
  if (studentHasError) openTab(app, 'student');
  else if (guardianHasError) openTab(app, 'guardian');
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
      ${appBar()}
      <main class="enroll__content">
        ${callout(
          t('admin.enroll.done-no-family.text'),
          'success',
          t('admin.enroll.done-no-family.title'),
        )}
        <balam-button
          data-enroll-another
          text="${t('admin.enroll.another')}"
        ></balam-button>
      </main>
    </div>
  `;
  requireElement(app, '[data-enroll-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  requireElement(app, '[data-enroll-another]', BalamButton).addEventListener(
    'click',
    () => showEnroll(app, onBack),
  );
}

/**
 * Replaces the form with the new account's username and password, and a
 * button that copies both, ready to paste in a message to the family.
 * @param {HTMLElement} app
 * @param {NewAccount} account
 * @param {() => void} onBack
 * @param {object} [options]
 * @param {() => void} [options.onAnother] - Runs on "Inscribir otro alumno".
 * Without it (the "link a family" screen), the screen keeps its "Volver" button.
 * @param {string} [options.title] - Title of the app bar.
 */
export function showAccount(app, account, onBack, { onAnother, title } = {}) {
  const username = escapeHtml(account.username);
  const password = escapeHtml(account.password);
  const text = /* HTML */ `
    ${t('admin.enroll.done.username')} <strong>${username}</strong><br />
    ${t('admin.enroll.done.password')} <strong>${password}</strong>
  `;
  app.innerHTML = /* HTML */ `
    <div class="enroll">
      ${appBar(title)}
      <main class="enroll__content">
        ${callout(text, 'success', t('admin.enroll.done.title'))}
        <balam-button
          data-enroll-copy
          icon="copy"
          variant="secondary"
          text="${t('admin.enroll.copy')}"
        ></balam-button>
        <p class="enroll__copied" role="status" data-enroll-copied></p>
        <balam-button
          data-enroll-next
          text="${t(onAnother ? 'admin.enroll.another' : 'admin.enroll.back')}"
          variant="${onAnother ? 'default-primary' : 'tertiary'}"
        ></balam-button>
      </main>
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
  requireElement(app, '[data-enroll-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  requireElement(app, '[data-enroll-next]', BalamButton).addEventListener(
    'click',
    onAnother ?? onBack,
  );
}
