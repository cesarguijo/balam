/**
 * @file Balam Admin's "add a child" screen (ADR 0039): the admin finds a
 * family that already has an account, fills in the child's fields and adds
 * it. No new user or password is made. It does not know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkChild, EnrollError, filterAccounts } from '../../js/enroll.js';
import { addChild, listAccounts } from '../../js/enroll-adapter.js';
import { confirmNoDuplicates } from '../enroll/duplicate-warning.js';
import { showFieldErrors, studentFields } from '../enroll/student-fields.js';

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
      <h1 class="text-title">${t('admin.addChild.title')}</h1>
      <p class="add-child__message" role="status" data-add-child-message>
        ${t('admin.addChild.loading')}
      </p>
      ${backButton()}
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
      <h1 class="text-title">${t('admin.addChild.title')}</h1>
      <balam-text-field
        data-add-child-search
        label="${t('admin.addChild.search')}"
      ></balam-text-field>
      <ul class="add-child__families" data-add-child-families></ul>
      ${backButton()}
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
            <strong>${escapeHtml(account.guardianName)}</strong>
            <span class="add-child__username">
              ${escapeHtml(account.username)}
            </span>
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
      <h1 class="text-title">${t('admin.addChild.title')}</h1>
      <p class="add-child__chosen">
        ${t('admin.addChild.family')}
        <strong>${escapeHtml(family.guardianName)}</strong>
        (${escapeHtml(family.username)})
      </p>
      <form class="enroll__form" novalidate data-add-child-form>
        ${studentFields()}
        <div class="enroll__panel" data-add-child-duplicates hidden></div>
        <p class="enroll__banner" role="alert" data-add-child-banner hidden></p>
        <balam-button
          data-add-child-submit
          text="${t('admin.addChild.submit')}"
          loading-text="${t('admin.addChild.submitting')}"
        ></balam-button>
      </form>
      <balam-button
        data-add-child-change
        text="${t('admin.addChild.change-family')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const form = requireElement(app, '[data-add-child-form]', HTMLFormElement);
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
      <h1 class="text-title">${t('admin.addChild.title')}</h1>
      ${callout(text, 'success', t('admin.addChild.done.title'))}
      <balam-button
        data-add-child-again
        text="${t('admin.addChild.again')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;
  requireElement(app, '[data-add-child-again]', BalamButton).addEventListener(
    'click',
    onChangeFamily,
  );
}

/**
 * The button that goes back to the home screen.
 * @returns {string} HTML.
 */
function backButton() {
  return /* HTML */ `
    <balam-button
      data-add-child-back
      text="${t('admin.enroll.back')}"
      variant="tertiary"
    ></balam-button>
  `;
}

/**
 * Connects the back button drawn by `backButton`.
 * @param {HTMLElement} app
 * @param {() => void} onBack
 */
function listenBack(app, onBack) {
  requireElement(app, '[data-add-child-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );
}
