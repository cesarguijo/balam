/**
 * @file Balam Admin's "withdraw a student" screen (ADR 0048): suggests the
 * last day attended and the admin confirms or changes it. It also corrects
 * the date of a student already withdrawn. It does not know Firebase. The
 * layout reuses the classes of the "edit a student" screen.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { dayFromDate, formatWeekday, textFromDay } from '../../../js/dates.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { toDay } from '../../../js/school-calendar.js';
import { today } from '../../../js/today.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { readWithdrawal, saveWithdrawal } from '../../js/withdraw-adapter.js';
import {
  checkLastDay,
  isEarlierMonth,
  suggestLastDay,
} from '../../js/withdraw.js';

/** @typedef {import('../../js/students.js').Student} Student */
/** @typedef {import('../../js/withdraw-adapter.js').WithdrawalRecord} WithdrawalRecord */
/** @typedef {import('../../js/withdraw.js').AttendanceDay} AttendanceDay */

/**
 * Shows the withdrawal screen for one student.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {Student} student - Chosen in the list.
 * @param {object} actions
 * @param {() => void} actions.onBack - Runs when the admin goes back without saving.
 * @param {(withdrawnOn: string) => void} actions.onSaved - Runs after saving, with the saved day.
 */
export function showWithdraw(app, student, { onBack, onSaved }) {
  app.innerHTML = /* HTML */ `
    <div class="withdraw">
      ${appBar(student)}
      <main class="edit-student__content">
        <p class="edit-student__message" role="status" data-withdraw-message>
          ${t('admin.edit.loading')}
        </p>
      </main>
    </div>
  `;
  const back = requireElement(app, '[data-withdraw-back]', HTMLElement);
  back.addEventListener('click', onBack);

  readWithdrawal(student.id)
    .then((record) => {
      // The admin may have gone back while it was loading
      if (!back.isConnected) return;
      showForm(app, student, record, { onBack, onSaved });
    })
    .catch((error) => {
      if (!back.isConnected) return;
      requireElement(app, '[data-withdraw-message]', HTMLElement).textContent =
        errorText(error);
    });
}

/**
 * The app bar with the back arrow and the screen title.
 * @param {Student} student
 * @returns {string} HTML.
 */
function appBar(student) {
  const isWithdrawn = Boolean(student.withdrawnOn);
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-withdraw-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>
      ${t(isWithdrawn ? 'admin.withdraw.correct' : 'admin.withdraw.title')}
    </h1>
  `);
}

/**
 * The message for an error of the adapter.
 * @param {unknown} error
 * @returns {string}
 */
function errorText(error) {
  const type = error instanceof EnrollError ? error.type : 'unknown';
  return t(`admin.edit.error.${type === 'username-taken' ? 'unknown' : type}`);
}

/**
 * Draws the card with the attendance of the recent days.
 * @param {AttendanceDay[]} days
 * @returns {string} HTML, or '' if there are no days.
 */
function drawDays(days) {
  if (days.length === 0) return '';
  const rows = days
    .map(
      ({ day, absent }) => /* HTML */ `
        <li class="withdraw__day ${absent ? 'withdraw__day--absent' : ''}">
          <span>${formatWeekday(toDay(day))}</span>
          <span class="withdraw__state">
            ${t(absent ? 'admin.withdraw.absent' : 'admin.withdraw.present')}
          </span>
        </li>
      `,
    )
    .join('');
  return card(/* HTML */ `
    <div class="edit-student__card">
      <h2 class="text-label-large">${t('admin.withdraw.days')}</h2>
      <ul class="withdraw__days">
        ${rows}
      </ul>
    </div>
  `);
}

/**
 * Draws the form with the suggested day, or the saved one when correcting.
 * @param {HTMLElement} app
 * @param {Student} student
 * @param {WithdrawalRecord} record
 * @param {{ onBack: () => void, onSaved: (withdrawnOn: string) => void }} actions
 */
function showForm(app, student, record, { onBack, onSaved }) {
  const todayText = dayFromDate(today());
  const isWithdrawn = Boolean(student.withdrawnOn);
  const suggestion = suggestLastDay(record, record.withdrawnOn ?? todayText);

  app.innerHTML = /* HTML */ `
    <div class="withdraw">
      ${appBar(student)}
      <main class="edit-student__content">
        <h2 class="text-title withdraw__text">${escapeHtml(student.name)}</h2>
        <form class="enroll__form" novalidate data-withdraw-form>
          ${card(/* HTML */ `
            <div class="edit-student__card">
              <balam-text-field
                name="lastDay"
                type="date"
                label="${t('admin.withdraw.last-day')}"
              ></balam-text-field>
              <p class="withdraw__text">${t('admin.withdraw.keeps')}</p>
            </div>
          `)}
          <div role="status" data-withdraw-warning hidden>
            ${callout(t('admin.withdraw.earlier-month'), 'retry')}
          </div>
          ${drawDays(suggestion.recentDays)}
          <p
            class="enroll__banner"
            role="alert"
            data-withdraw-banner
            hidden
          ></p>
        </form>
      </main>
      <footer class="edit-student__footer">
        <balam-button
          data-withdraw-submit
          variant="${isWithdrawn ? 'default-primary' : 'danger-primary'}"
          text="${t(isWithdrawn ? 'admin.edit.submit' : 'admin.withdraw.title')}"
          loading-text="${t('admin.edit.submitting')}"
        ></balam-button>
      </footer>
    </div>
  `;

  const form = requireElement(app, '[data-withdraw-form]', HTMLFormElement);
  const field = requireElement(form, 'balam-text-field', HTMLElement);
  const input = requireElement(
    form,
    '[name="lastDay"] input',
    HTMLInputElement,
  );
  const warning = requireElement(app, '[data-withdraw-warning]', HTMLElement);
  const banner = requireElement(app, '[data-withdraw-banner]', HTMLElement);
  const submit = requireElement(app, '[data-withdraw-submit]', BalamButton);

  const check = () => checkLastDay(input.value, todayText, record.enrolledOn);
  /** Warns when the date changes the report of a month that ended. */
  function updateWarning() {
    const result = check();
    warning.hidden = !(result.valid && isEarlierMonth(result.day, todayText));
  }

  requireElement(app, '[data-withdraw-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );

  input.value = textFromDay(record.withdrawnOn ?? suggestion.day ?? '');
  updateWarning();
  form.addEventListener('input', updateWarning);
  submit.addEventListener('click', () => form.requestSubmit());

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    const result = check();
    if (!result.valid) {
      field.setAttribute(
        'error-message',
        t(`admin.withdraw.error.${result.error}`),
      );
      input.focus();
      return;
    }
    field.removeAttribute('error-message');

    submit.loading = true;
    saveWithdrawal(student.id, result.day)
      .then(() => {
        if (form.isConnected) onSaved(result.day);
      })
      .catch((error) => {
        banner.textContent = errorText(error);
        banner.hidden = false;
      })
      .finally(() => {
        submit.loading = false;
      });
  });
}
