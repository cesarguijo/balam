/**
 * @file Balam Admin's accounts list (ADR 0038): the username and initial
 * password of every family enrolled, with a search box, so the admin can
 * give the login back to a parent who lost it. It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { avatar, getInitial } from '../../../components/avatar/avatar.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { EnrollError, filterAccounts } from '../../js/enroll.js';
import { listAccounts } from '../../js/enroll-adapter.js';

/** @typedef {import('../../js/enroll-adapter.js').CreatedAccount} CreatedAccount */

/**
 * Draws one card for each account.
 * @param {CreatedAccount[]} accounts - The ones to show.
 * @param {CreatedAccount[]} all - Every account, so each avatar keeps its
 *   color while the admin searches.
 * @returns {string} HTML.
 */
function drawRows(accounts, all) {
  if (accounts.length === 0) {
    return card(`<p class="accounts__empty">${t('admin.accounts.empty')}</p>`);
  }
  return accounts
    .map((account) => {
      const childAvatar = avatar({
        text: escapeHtml(getInitial(account.childName)),
        order: all.indexOf(account) + 1,
      });
      return /* HTML */ `
        <li>
          ${card(/* HTML */ `
            <div class="accounts__person">
              ${childAvatar}
              <div>
                <h2 class="text-label accounts__child">
                  ${escapeHtml(account.childName)} · ${account.grade}.º
                  ${t('admin.accounts.grade')}
                </h2>
                <p class="accounts__guardian">
                  ${t('admin.accounts.guardian')}
                  ${escapeHtml(account.guardianName)}
                </p>
              </div>
            </div>
            <dl class="accounts__login">
              <div class="accounts__field">
                <dt>${t('admin.accounts.username')}</dt>
                <dd class="text-title">${escapeHtml(account.username)}</dd>
              </div>
              <div class="accounts__field">
                <dt>${t('admin.accounts.password')}</dt>
                <dd class="text-title">
                  ${escapeHtml(account.initialPassword)}
                </dd>
              </div>
            </dl>
          `)}
        </li>
      `;
    })
    .join('');
}

/**
 * Shows the accounts list inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAccounts(app, onBack) {
  const start = /* HTML */ `
    <button
      class="icon-button ripple"
      data-accounts-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.accounts.title')}</h1>
  `;

  app.innerHTML = /* HTML */ `
    <div class="accounts">
      ${drawAppBar(start)}
      <div class="accounts__content">
        <p class="accounts__note">${t('admin.accounts.note')}</p>
        <balam-text-field
          data-accounts-search
          label="${t('admin.accounts.search')}"
          placeholder="${t('admin.accounts.search.example')}"
          hidden
        ></balam-text-field>
        <p class="accounts__message" role="status" data-accounts-message>
          ${t('admin.accounts.loading')}
        </p>
        <ul class="accounts__list" data-accounts-list></ul>
      </div>
    </div>
  `;

  const search = requireElement(app, '[data-accounts-search]', HTMLElement);
  const message = requireElement(app, '[data-accounts-message]', HTMLElement);
  const list = requireElement(app, '[data-accounts-list]', HTMLElement);
  requireElement(app, '[data-accounts-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );

  listAccounts()
    .then((accounts) => {
      message.hidden = true;
      search.hidden = false;
      list.innerHTML = drawRows(accounts, accounts);
      search.addEventListener('input', () => {
        const text = search.querySelector('input')?.value ?? '';
        list.innerHTML = drawRows(filterAccounts(accounts, text), accounts);
      });
    })
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      message.textContent = t(`admin.enroll.error.${type}`);
    });
}
