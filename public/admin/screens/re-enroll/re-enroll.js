/**
 * @file Balam Admin's "Matricular" screen (ADR 0049): enrolls a student again
 * for a school year, with the grade, section and first math class already
 * suggested. It does not know Firebase. The layout reuses the classes of the
 * "edit a student" screen.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { card } from '../../../components/card/card.js';
import '../../../components/text-field/text-field.js';
import { dayFromDate } from '../../../js/dates.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
// Only 7.º for now: 8.º and 9.º classes are not loaded yet (ADR 0049)

import { SCHOOL_YEAR } from '../../../js/school-year.js';
import { today } from '../../../js/today.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import {
  checkPlacement,
  EnrollError,
  schoolYearOf,
  toGroupId,
} from '../../js/enroll.js';
import { readReEnroll, reEnroll } from '../../js/re-enroll-adapter.js';
import {
  firstClassChoices,
  isEnrolled,
  suggestGroup,
} from '../../js/re-enroll.js';
import {
  enrolledOnField,
  fillEnrolledToday,
  showFieldErrors,
} from '../enroll/student-fields.js';
import { loadClasses } from '../../../js/lessons/load-lessons.js';
import { reEnrollGradesToLoad } from '../../../js/lessons/grades-to-load.js';

/** @typedef {import('../../js/students.js').Student} Student */
/** @typedef {import('../../../js/lessons/grade-7/index.js').LessonClass} LessonClass */
/** @typedef {import('../../js/re-enroll-adapter.js').ReEnrollRecord} ReEnrollRecord */

/**
 * Shows the enrollment form for one student.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {Student} student - Chosen in the list.
 * @param {object} actions
 * @param {() => void} actions.onBack - Runs when the admin goes back without saving.
 * @param {(groupId: string) => void} actions.onSaved - Runs after saving, with the new group.
 */
export function showReEnroll(app, student, { onBack, onSaved }) {
  app.innerHTML = /* HTML */ `
    <div class="re-enroll">
      ${appBar()}
      <main class="edit-student__content">
        <p class="edit-student__message" role="status" data-re-enroll-message>
          ${t('admin.edit.loading')}
        </p>
      </main>
    </div>
  `;
  const back = requireElement(app, '[data-re-enroll-back]', HTMLElement);
  back.addEventListener('click', onBack);

  readReEnroll(student.id)
    .then(async (record) => {
      // Only the grades this student can start the new year in (ADR 0173)
      const classes = await loadClasses(reEnrollGradesToLoad(record));
      // The admin may have gone back while it was loading
      if (!back.isConnected) return;
      const newYear = schoolYearOf(dayFromDate(today()), SCHOOL_YEAR.lastDay);
      if (isEnrolled(record, newYear)) {
        requireElement(
          app,
          '[data-re-enroll-message]',
          HTMLElement,
        ).textContent = `${t('admin.re-enroll.already')} ${newYear}.`;
        return;
      }
      showForm(app, student, record, classes, newYear, { onBack, onSaved });
    })
    .catch((error) => {
      if (!back.isConnected) return;
      requireElement(app, '[data-re-enroll-message]', HTMLElement).textContent =
        errorText(error);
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
      data-re-enroll-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.re-enroll.title')}</h1>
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
 * The choice of the first math class: the suggested one is already selected.
 * @param {LessonClass[]} choices - From `firstClassChoices`.
 * @returns {string} HTML.
 */
function firstClassField(choices) {
  if (choices.length === 0) {
    return `<p class="re-enroll__text">${t('admin.re-enroll.all-reviewed')}</p>`;
  }
  const options = choices
    .map(
      ({ id, number, shortName }) => /* HTML */ `
        <option value="${id}">
          ${t('admin.re-enroll.class')} ${number}: ${escapeHtml(shortName)}
        </option>
      `,
    )
    .join('');
  return /* HTML */ `
    <label class="re-enroll__field">
      ${t('admin.re-enroll.first-class')}
      <select class="re-enroll__select" name="firstClass">
        ${options}
      </select>
    </label>
    <p class="re-enroll__text">${t('admin.re-enroll.first-class.hint')}</p>
  `;
}

/**
 * Draws the form with the suggestions.
 * @param {HTMLElement} app
 * @param {Student} student
 * @param {ReEnrollRecord} record
 * @param {LessonClass[]} classes - Of the grades from `reEnrollGradesToLoad`.
 * @param {number} newYear - The school year to enroll in.
 * @param {{ onBack: () => void, onSaved: (groupId: string) => void }} actions
 */
function showForm(app, student, record, classes, newYear, { onBack, onSaved }) {
  const suggestion = suggestGroup(record, newYear);
  const choices = firstClassChoices(classes, record.reviewedUpTo);
  const lastEnrollment = [record.groupId, record.schoolYear]
    .filter(Boolean)
    .join(' · ');

  app.innerHTML = /* HTML */ `
    <div class="re-enroll">
      ${appBar()}
      <main class="edit-student__content">
        <h2 class="text-title re-enroll__text">${escapeHtml(student.name)}</h2>
        <p class="re-enroll__text">
          ${t('admin.re-enroll.last')}
          <strong>${escapeHtml(lastEnrollment)}</strong>
        </p>
        <form class="enroll__form" novalidate data-re-enroll-form>
          ${card(/* HTML */ `
            <div class="edit-student__card">
              <div class="enroll__row">
                <balam-text-field
                  name="grade"
                  type="number"
                  label="${t('admin.enroll.grade')}"
                ></balam-text-field>
                <balam-text-field
                  name="section"
                  type="number"
                  label="${t('admin.enroll.section')}"
                ></balam-text-field>
              </div>
              ${enrolledOnField()} ${firstClassField(choices)}
            </div>
          `)}
          <p
            class="enroll__banner"
            role="alert"
            data-re-enroll-banner
            hidden
          ></p>
        </form>
      </main>
      <footer class="edit-student__footer">
        <balam-button
          data-re-enroll-submit
          text="${t('admin.re-enroll.title')}"
          loading-text="${t('admin.edit.submitting')}"
        ></balam-button>
      </footer>
    </div>
  `;

  const form = requireElement(app, '[data-re-enroll-form]', HTMLFormElement);
  const banner = requireElement(app, '[data-re-enroll-banner]', HTMLElement);
  const submit = requireElement(app, '[data-re-enroll-submit]', BalamButton);

  if (suggestion) {
    requireElement(form, 'input[name="grade"]', HTMLInputElement).value =
      String(suggestion.grade);
    requireElement(form, 'input[name="section"]', HTMLInputElement).value =
      String(suggestion.section);
  }
  fillEnrolledToday(form);

  requireElement(app, '[data-re-enroll-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  submit.addEventListener('click', () => form.requestSubmit());

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    banner.hidden = true;
    const values = /** @type {Record<string, string>} */ (
      Object.fromEntries(new FormData(form))
    );
    const check = checkPlacement(values);
    showFieldErrors(form, check.valid ? {} : check.errors);
    if (!check.valid) return;

    const { grade, section } = check.placement;
    // `null` keeps the suggested class, even if the teacher reviews more
    // while this form is open
    const isChanged = values.firstClass && values.firstClass !== choices[0]?.id;

    submit.loading = true;
    reEnroll({
      studentId: student.id,
      placement: check.placement,
      firstClass: isChanged ? values.firstClass : null,
      classes,
    })
      .then(() => {
        if (form.isConnected) onSaved(toGroupId(grade, section));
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
