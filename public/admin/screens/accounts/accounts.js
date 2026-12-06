/**
 * @file Balam Admin's accounts list (ADR 0038): the username and initial
 * password of every family enrolled, with a search box, so the admin can
 * give the login back to a parent who lost it. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError } from '../../js/enroll.js';
import { listAccounts } from '../../js/enroll-adapter.js';

/** @typedef {import('../../js/enroll-adapter.js').CreatedAccount} CreatedAccount */

/**
 * Keeps the accounts whose username, guardian or child contain the text,
 * ignoring capitals.
 * @param {CreatedAccount[]} accounts
 * @param {string} search - What the admin typed.
 * @returns {CreatedAccount[]}
 */
function filterAccounts(accounts, search) {
  const text = search.trim().toLowerCase();
  return accounts.filter((account) =>
    [account.username, account.guardianName, account.childName].some((value) =>
      value.toLowerCase().includes(text),
    ),
  );
}

/**
 * Draws the rows of the list.
 * @param {CreatedAccount[]} accounts
 * @returns {string} HTML.
 */
function drawRows(accounts) {
  if (accounts.length === 0) {
    return `<li class="accounts__empty">${t('admin.accounts.empty')}</li>`;
  }
  return accounts
    .map(
      (account) => /* HTML */ `
        <li class="accounts__row">
          <p class="accounts__names">
            ${escapeHtml(account.guardianName)} ·
            ${escapeHtml(account.childName)}
            (${t('admin.accounts.grade')} ${account.grade})
          </p>
          <p class="accounts__login">
            ${t('admin.enroll.done.username')}
            <strong>${escapeHtml(account.username)}</strong><br />
            ${t('admin.enroll.done.password')}
            <strong>${escapeHtml(account.initialPassword)}</strong>
          </p>
        </li>
      `,
    )
    .join('');
}

/**
 * Shows the accounts list inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAccounts(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="accounts">
      <h1 class="text-title">${t('admin.accounts.title')}</h1>
      <p class="accounts__note">${t('admin.accounts.note')}</p>
      <balam-text-field
        data-accounts-search
        label="${t('admin.accounts.search')}"
        hidden
      ></balam-text-field>
      <p class="accounts__message" role="status" data-accounts-message>
        ${t('admin.accounts.loading')}
      </p>
      <ul class="accounts__list" data-accounts-list></ul>
      <balam-button
        data-accounts-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const search = requireElement(app, '[data-accounts-search]', HTMLElement);
  const message = requireElement(app, '[data-accounts-message]', HTMLElement);
  const list = requireElement(app, '[data-accounts-list]', HTMLElement);
  requireElement(app, '[data-accounts-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  listAccounts()
    .then((accounts) => {
      message.hidden = true;
      search.hidden = false;
      list.innerHTML = drawRows(accounts);
      search.addEventListener('input', () => {
        const text = search.querySelector('input')?.value ?? '';
        list.innerHTML = drawRows(filterAccounts(accounts, text));
      });
    })
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      message.textContent = t(`admin.enroll.error.${type}`);
    });
}
