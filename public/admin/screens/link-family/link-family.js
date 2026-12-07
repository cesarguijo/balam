/**
 * @file Balam Admin's "link a family" screen (ADR 0040): the admin picks a
 * student who has no family account, fills in the guardian and creates the
 * account. No second student is made. The layout reuses the classes of the
 * "add a child" screen, which has the same two steps. It does not know
 * Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkGuardian, EnrollError } from '../../js/enroll.js';
import { linkFamily } from '../../js/enroll-adapter.js';
import { findStudents, isActive } from '../../js/students.js';
import { getStudents } from '../../js/students-list.js';
import { showAccount } from '../enroll/enroll.js';
import { showFieldErrors } from '../enroll/student-fields.js';

/** @typedef {import('../../js/students.js').Student} Student */

/**
 * Shows the "link a family" screen inside the container. The list is read
 * from the device (and updated from the server), so going back to it does
 * not read much.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showLinkFamily(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        <p class="add-child__message" role="status" data-link-message>
          ${t('admin.students.loading')}
        </p>
      </main>
    </div>
  `;
  listenBack(app, onBack);

  getStudents()
    .then(({ students }) =>
      showStudentsWithoutFamily(
        app,
        students.filter((student) => !student.hasFamily && isActive(student)),
        onBack,
      ),
    )
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      requireElement(app, '[data-link-message]', HTMLElement).textContent = t(
        type === 'offline'
          ? 'admin.students.error.offline'
          : `admin.enroll.error.${type}`,
      );
    });
}

/**
 * Step 1: the students without a family, with a search box.
 * @param {HTMLElement} app
 * @param {Student[]} students - Only those without a family.
 * @param {() => void} onBack
 */
function showStudentsWithoutFamily(app, students, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        <balam-text-field
          data-link-search
          label="${t('admin.students.search')}"
          placeholder="${t('admin.link.search.example')}"
        ></balam-text-field>
        <ul class="add-child__families" data-link-students></ul>
      </main>
    </div>
  `;
  listenBack(app, onBack);

  const list = requireElement(app, '[data-link-students]', HTMLElement);
  /** @param {Student[]} shown */
  const draw = (shown) => {
    list.innerHTML = drawStudents(shown);
  };
  draw(findStudents(students, ''));

  const search = requireElement(app, '[data-link-search]', HTMLElement);
  search.addEventListener('input', () => {
    const text = search.querySelector('input')?.value ?? '';
    draw(findStudents(students, text));
  });

  // One listener for the whole list, because the rows are drawn again on
  // every search
  list.addEventListener('click', (event) => {
    const row = /** @type {HTMLElement} */ (event.target).closest('[data-id]');
    const student = students.find(
      (candidate) => candidate.id === row?.getAttribute('data-id'),
    );
    if (student) {
      showGuardianForm(app, student, onBack, () =>
        showStudentsWithoutFamily(app, students, onBack),
      );
    }
  });
}

/**
 * Draws one button per student, with the group and the enrollment year to
 * tell two children with the same name apart.
 * @param {Student[]} students
 * @returns {string} HTML.
 */
function drawStudents(students) {
  if (students.length === 0) {
    return `<li class="add-child__message">${t('admin.link.empty')}</li>`;
  }
  return students
    .map(
      (student) => /* HTML */ `
        <li>
          <button
            type="button"
            class="add-child__family"
            data-id="${escapeHtml(student.id)}"
          >
            <span class="add-child__family-text">
              <strong>${escapeHtml(student.name)}</strong>
              <span class="add-child__username">
                ${t('admin.students.grade')} ${escapeHtml(student.groupId)} ·
                ${t('admin.students.year')}
                ${new Date(student.createdAt).getFullYear()}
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
 * Step 2: the guardian's fields for the chosen student.
 * @param {HTMLElement} app
 * @param {Student} student
 * @param {() => void} onBack - Goes to the home screen.
 * @param {() => void} onChangeStudent - Goes back to the list of students.
 */
function showGuardianForm(app, student, onBack, onChangeStudent) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      ${appBar()}
      <main class="add-child__content">
        ${card(/* HTML */ `
          <div class="add-child__chosen">
            <p class="add-child__chosen-text">
              <span class="add-child__username">
                ${t('admin.link.student')}
              </span>
              <strong>${escapeHtml(student.name)}</strong>
              <span class="add-child__username">
                ${t('admin.students.grade')} ${escapeHtml(student.groupId)}
              </span>
            </p>
            <balam-button
              data-link-change
              text="${t('admin.link.change-student')}"
              variant="secondary"
            ></balam-button>
          </div>
        `)}
        <form class="enroll__form" novalidate data-link-form>
          ${card(/* HTML */ `
            <div class="add-child__card">
              <h2 class="text-label-large">
                ${t('admin.enroll.tab.guardian')}
              </h2>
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
          `)}
          <p class="enroll__banner" role="alert" data-link-banner hidden></p>
          <balam-button
            data-link-submit
            text="${t('admin.link.submit')}"
            loading-text="${t('admin.link.submitting')}"
          ></balam-button>
        </form>
      </main>
    </div>
  `;

  const form = requireElement(app, '[data-link-form]', HTMLFormElement);
  const submitButton = requireElement(app, '[data-link-submit]', BalamButton);
  const banner = requireElement(app, '[data-link-banner]', HTMLElement);
  requireElement(app, '[data-link-change]', BalamButton).addEventListener(
    'click',
    onChangeStudent,
  );
  listenBack(app, onChangeStudent);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    const formValues = Object.fromEntries(new FormData(form));
    const check = checkGuardian(
      /** @type {Record<string, string>} */ (formValues),
    );
    showFieldErrors(form, check.valid ? {} : check.errors);
    if (!check.valid) return;

    submitButton.loading = true;
    linkFamily(student, check.guardian)
      .then((account) =>
        showAccount(app, account, onBack, { title: t('admin.link.title') }),
      )
      .catch((error) => {
        const type = error instanceof EnrollError ? error.type : 'unknown';
        banner.textContent = t(`admin.link.error.${type}`);
        banner.hidden = false;
      })
      .finally(() => {
        submitButton.loading = false;
      });
  });
}

/**
 * The app bar with the back arrow and the screen title.
 * @returns {string} HTML.
 */
function appBar() {
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-link-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.link.title')}</h1>
  `);
}

/**
 * Connects the arrow drawn by `appBar`.
 * @param {HTMLElement} app
 * @param {() => void} onBack - Runs when the admin taps the arrow.
 */
function listenBack(app, onBack) {
  requireElement(app, '[data-link-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
}
