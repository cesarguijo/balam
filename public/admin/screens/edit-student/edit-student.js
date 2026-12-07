/**
 * @file Balam Admin's "edit a student" screen (ADR 0041): the admin changes
 * the identity number, sex, birth date,
 * enrollment date and, if the student has a family,
 * the guardian's phone and identity number. It reads the full record when
 * it opens (one read) and does not know Firebase. The layout reuses the
 * classes of the "add a child" screen.
 */

import { textFromDay } from '../../../js/dates.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { checkStudentEdit, EnrollError } from '../../js/enroll.js';
import { readStudentRecord, saveStudentEdit } from '../../js/enroll-adapter.js';
import {
  deletePhoto,
  getPhoto,
  savePhoto,
  shrinkImage,
} from '../../js/photos-store.js';
import {
  enrolledOnField,
  showFieldErrors,
  sexField,
} from '../enroll/student-fields.js';

/** @typedef {import('../../js/students.js').Student} Student */
/** @typedef {import('../../js/enroll-adapter.js').StudentRecord} StudentRecord */

/**
 * Shows the edit screen for one student.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {Student} student - Chosen in the list.
 * @param {() => void} onBack - Runs when the admin goes back to the list.
 */
export function showEditStudent(app, student, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="edit-student">
      ${appBar()}
      <main class="edit-student__content">
        <p class="edit-student__message" role="status" data-edit-message>
          ${t('admin.edit.loading')}
        </p>
      </main>
    </div>
  `;
  requireElement(app, '[data-edit-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );

  readStudentRecord(student.id)
    .then((record) => showForm(app, student, record, onBack))
    .catch((error) => {
      const type = error instanceof EnrollError ? error.type : 'unknown';
      requireElement(app, '[data-edit-message]', HTMLElement).textContent = t(
        `admin.edit.error.${type === 'username-taken' ? 'unknown' : type}`,
      );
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
      data-edit-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.edit.title')}</h1>
  `);
}

/**
 * Draws the form with the saved values.
 * @param {HTMLElement} app
 * @param {Student} student
 * @param {StudentRecord} record
 * @param {() => void} onBack
 */
function showForm(app, student, record, onBack) {
  const { guardian } = record;
  const guardianCard = guardian
    ? card(/* HTML */ `
        <div class="edit-student__card">
          <h2 class="text-label-large">${t('admin.edit.guardian-card')}</h2>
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
      `)
    : '';
  const studentCard = card(/* HTML */ `
    <div class="edit-student__card">
      <h2 class="text-label-large">${t('admin.edit.student-card')}</h2>
      <balam-text-field
        name="idNumber"
        label="${t('admin.enroll.id-number')}"
      ></balam-text-field>
      ${sexField()}
      <balam-text-field
        name="birthDate"
        type="date"
        label="${t('admin.enroll.birth-date')}"
      ></balam-text-field>
      ${enrolledOnField()}
    </div>
  `);

  app.innerHTML = /* HTML */ `
    <div class="edit-student">
      ${appBar()}
      <main class="edit-student__content">
        <section class="photo" aria-label="${t('admin.photo.label')}">
          <h2 class="text-title">${escapeHtml(student.name)}</h2>
          <img class="photo__image" alt="" data-photo-image hidden />
          <balam-button
            data-photo-choose
            text="${t('admin.photo.choose')}"
            variant="secondary"
          ></balam-button>
          <balam-button
            data-photo-remove
            text="${t('admin.photo.remove')}"
            variant="tertiary"
            hidden
          ></balam-button>
          <input
            type="file"
            accept="image/*"
            capture="user"
            data-photo-file
            hidden
          />
          <p class="edit-student__message" role="status" data-photo-message>
            ${t('admin.photo.only-here')}
          </p>
        </section>
        <form class="enroll__form" novalidate data-edit-form>
          ${studentCard} ${guardianCard}
          <p class="enroll__banner" role="alert" data-edit-banner hidden></p>
          <p class="edit-student__saved" role="status" data-edit-saved hidden>
            ${icon('check')} ${t('admin.edit.saved')}
          </p>
        </form>
      </main>
      <footer class="edit-student__footer">
        <balam-button
          data-edit-submit
          text="${t('admin.edit.submit')}"
          loading-text="${t('admin.edit.submitting')}"
        ></balam-button>
      </footer>
    </div>
  `;

  const form = requireElement(app, '[data-edit-form]', HTMLFormElement);
  const submitButton = requireElement(app, '[data-edit-submit]', BalamButton);
  const banner = requireElement(app, '[data-edit-banner]', HTMLElement);
  const saved = requireElement(app, '[data-edit-saved]', HTMLElement);
  requireElement(app, '[data-edit-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  submitButton.addEventListener('click', () => form.requestSubmit());

  setUpPhoto(app, student.id);

  fillIn(form, {
    idNumber: record.idNumber ?? '',
    birthDate: textFromDay(record.birthDate ?? ''),
    enrolledOn: textFromDay(record.enrolledOn ?? ''),
    guardianPhone: guardian?.phone ?? '',
    guardianIdNumber: guardian?.idNumber ?? '',
  });
  const sexInput = form.querySelector(
    `input[name="sex"][value="${record.sex}"]`,
  );
  if (sexInput instanceof HTMLInputElement) sexInput.checked = true;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    saved.hidden = true;
    const formValues = Object.fromEntries(new FormData(form));
    const check = checkStudentEdit(
      /** @type {Record<string, string>} */ (formValues),
      guardian !== null,
    );
    showFieldErrors(form, check.valid ? {} : check.errors);
    if (!check.valid) return;

    submitButton.loading = true;
    saveStudentEdit(student.id, record.familyUid, check.edit)
      .then(() => {
        saved.hidden = false;
      })
      .catch((error) => {
        const type = error instanceof EnrollError ? error.type : 'unknown';
        banner.textContent = t(
          `admin.edit.error.${type === 'username-taken' ? 'unknown' : type}`,
        );
        banner.hidden = false;
      })
      .finally(() => {
        submitButton.loading = false;
      });
  });
}

/**
 * Connects the photo section: shows the saved photo, and saves or removes it
 * on this device as soon as the admin picks or removes one.
 * @param {HTMLElement} app
 * @param {string} studentId
 */
function setUpPhoto(app, studentId) {
  const image = requireElement(app, '[data-photo-image]', HTMLImageElement);
  const chooseButton = requireElement(app, '[data-photo-choose]', BalamButton);
  const removeButton = requireElement(app, '[data-photo-remove]', BalamButton);
  const fileInput = requireElement(app, '[data-photo-file]', HTMLInputElement);
  const message = requireElement(app, '[data-photo-message]', HTMLElement);

  /** @param {string | null} dataUrl */
  function show(dataUrl) {
    image.hidden = dataUrl === null;
    removeButton.hidden = dataUrl === null;
    if (dataUrl !== null) image.src = dataUrl;
    chooseButton.setAttribute(
      'text',
      t(dataUrl === null ? 'admin.photo.choose' : 'admin.photo.change'),
    );
  }

  getPhoto(studentId).then(show, () => show(null));

  chooseButton.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    shrinkImage(file)
      .then(async (dataUrl) => {
        await savePhoto(studentId, dataUrl);
        show(dataUrl);
        message.textContent = t('admin.photo.only-here');
      })
      .catch(() => {
        message.textContent = t('admin.photo.error');
      });
  });

  removeButton.addEventListener('click', () => {
    deletePhoto(studentId)
      .then(() => show(null))
      .catch(() => {
        message.textContent = t('admin.photo.error');
      });
  });
}

/**
 * Puts each saved value inside its field's input.
 * @param {HTMLFormElement} form
 * @param {Record<string, string>} values - Field name → saved text.
 */
function fillIn(form, values) {
  for (const [name, value] of Object.entries(values)) {
    const input = form.querySelector(`input[name="${name}"]`);
    if (input instanceof HTMLInputElement) input.value = value;
  }
}
