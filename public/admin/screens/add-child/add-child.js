/**
 * @file Balam Admin's "add a child" screen (ADR 0039): the admin finds a
 * family that already has an account, fills in the child's fields and adds
 * it. No new user or password is made. It does not know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkChild, EnrollError, filterAccounts } from '../../js/enroll.js';
import { addChild, listAccounts } from '../../js/enroll-adapter.js';
import { confirmNoDuplicates } from '../enroll/duplicate-warning.js';
import {
  fillEnrolledToday,
  showFieldErrors,
  studentFields,
} from '../enroll/student-fields.js';

/** @typedef {import('../../js/enroll-adapter.js').CreatedAccount} CreatedAccount */

/**
 * Shows the "add a child" screen inside the container. The families are
 * read once; going back to the list does not read them again.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showAddChild(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        <p class="add-child__message" role="status" data-add-child-message>
          ${t('admin.addChild.loading')}
        </p>
      </main>
    </div>
  `;
  listenBack(app, onBack);

  listAccounts()
    .then((accounts) => showFamilies(app, accounts, onBack))
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      requireElement(app, '[data-add-child-message]', HTMLElement).textContent =
        t(`admin.addChild.error.${type}`);
    });
}

/**
 * Step 1: the families, with a search box by username or guardian.
 * @param {HTMLElement} app
 * @param {CreatedAccount[]} accounts
 * @param {() => void} onBack
 */
function showFamilies(app, accounts, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        <balam-text-field
          data-add-child-search
          label="${t('admin.addChild.search')}"
          placeholder="${t('admin.addChild.search.example')}"
        ></balam-text-field>
        <ul class="add-child__families" data-add-child-families></ul>
      </main>
    </div>
  `;
  listenBack(app, onBack);

  const list = requireElement(app, '[data-add-child-families]', HTMLElement);
  /** @param {CreatedAccount[]} shown */
  const draw = (shown) => {
    list.innerHTML = drawFamilies(shown);
  };
  draw(accounts);

  const search = requireElement(app, '[data-add-child-search]', HTMLElement);
  search.addEventListener('input', () => {
    const text = search.querySelector('input')?.value ?? '';
    draw(filterAccounts(accounts, text));
  });

  // One listener for the whole list, because the rows are drawn again on
  // every search
  list.addEventListener('click', (event) => {
    const row = /** @type {HTMLElement} */ (event.target).closest('[data-uid]');
    const family = accounts.find(
      (account) => account.uid === row?.getAttribute('data-uid'),
    );
    if (family) {
      showChildForm(app, family, () => showFamilies(app, accounts, onBack));
    }
  });
}

/**
 * Draws one button per family.
 * @param {CreatedAccount[]} accounts
 * @returns {string} HTML.
 */
function drawFamilies(accounts) {
  if (accounts.length === 0) {
    return `<li class="add-child__message">${t('admin.addChild.empty')}</li>`;
  }
  return accounts
    .map(
      (account) => /* HTML */ `
        <li>
          <button
            type="button"
            class="add-child__family"
            data-uid="${escapeHtml(account.uid)}"
          >
            <span class="add-child__family-text">
              <strong>${escapeHtml(account.guardianName)}</strong>
              <span class="add-child__username">
                ${escapeHtml(account.username)}
              </span>
            </span>
            ${icon('chevron-right')}
          </button>
        </li>
      `,
    )
    .join('');
}

/**
 * Step 2: the child's fields for the chosen family.
 * @param {HTMLElement} app
 * @param {CreatedAccount} family
 * @param {() => void} onChangeFamily - Goes back to the list of families.
 */
function showChildForm(app, family, onChangeFamily) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        ${card(/* HTML */ `
          <div class="add-child__chosen">
            <p class="add-child__chosen-text">
              <span class="add-child__username">
                ${t('admin.addChild.family')}
              </span>
              <strong>${escapeHtml(family.guardianName)}</strong>
              <span class="add-child__username">
                ${escapeHtml(family.username)}
              </span>
            </p>
            <balam-button
              data-add-child-change
              text="${t('admin.addChild.change-family')}"
              variant="secondary"
            ></balam-button>
          </div>
        `)}
        <form class="enroll__form" novalidate data-add-child-form>
          ${card(/* HTML */ `
            <div class="add-child__card">
              <h2 class="text-label-large">${t('admin.enroll.tab.student')}</h2>
              ${studentFields()}
            </div>
          `)}
          <div class="enroll__panel" data-add-child-duplicates hidden></div>
          <p
            class="enroll__banner"
            role="alert"
            data-add-child-banner
            hidden
          ></p>
          <balam-button
            data-add-child-submit
            text="${t('admin.addChild.submit')}"
            loading-text="${t('admin.addChild.submitting')}"
          ></balam-button>
        </form>
      </main>
    </div>
  `;

  const form = requireElement(app, '[data-add-child-form]', HTMLFormElement);
  fillEnrolledToday(form);
  const submitButton = requireElement(
    app,
    '[data-add-child-submit]',
    BalamButton,
  );
  const banner = requireElement(app, '[data-add-child-banner]', HTMLElement);
  requireElement(app, '[data-add-child-change]', BalamButton).addEventListener(
    'click',
    onChangeFamily,
  );
  listenBack(app, onChangeFamily);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    const formValues = Object.fromEntries(new FormData(form));
    const check = checkChild(
      /** @type {Record<string, string>} */ (formValues),
    );
    showFieldErrors(form, check.valid ? {} : check.errors);
    if (!check.valid) return;

    submitButton.loading = true;
    confirmNoDuplicates(
      requireElement(form, '[data-add-child-duplicates]', HTMLElement),
      { name: check.child.childName, idNumber: check.child.idNumber },
    )
      .then((goOn) => {
        if (!goOn) return undefined;
        return addChild(family.uid, check.child).then(() =>
          showDone(app, family, check.child.childName, onChangeFamily),
        );
      })
      .catch((error) => {
        const type = error instanceof EnrollError ? error.type : 'unknown';
        banner.textContent = t(`admin.addChild.error.${type}`);
        banner.hidden = false;
      })
      .finally(() => {
        submitButton.loading = false;
      });
  });
}

/**
 * Says the child was added, and that the family must refresh its data:
 * the families app keeps the children on the phone.
 * @param {HTMLElement} app
 * @param {CreatedAccount} family
 * @param {string} childName
 * @param {() => void} onChangeFamily - Goes back to the list of families.
 */
function showDone(app, family, childName, onChangeFamily) {
  const text = /* HTML */ `
    <strong>${escapeHtml(childName)}</strong> · ${t('admin.addChild.family')}
    ${escapeHtml(family.guardianName)}<br />
    ${t('admin.addChild.done.refresh')}
  `;
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        ${callout(text, 'success', t('admin.addChild.done.title'))}
        <balam-button
          data-add-child-again
          text="${t('admin.addChild.again')}"
        ></balam-button>
      </main>
    </div>
  `;
  requireElement(app, '[data-add-child-again]', BalamButton).addEventListener(
    'click',
    onChangeFamily,
  );
  listenBack(app, onChangeFamily);
}

/**
 * The app bar with the back arrow and the screen title.
 * @returns {string} HTML.
 */
function appBar() {
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-add-child-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.addChild.title')}</h1>
  `);
}

/**
 * Connects the arrow drawn by `appBar`.
 * @param {HTMLElement} app
 * @param {() => void} onBack - Runs when the admin taps the arrow.
 */
function listenBack(app, onBack) {
  requireElement(app, '[data-add-child-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
}
