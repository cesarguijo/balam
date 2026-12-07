/**
 * @file The "Alumno" fields (name, grade, section, sex, birth date and
 * enrollment date),
 * shared by the "new family" and "add a child" screens, so both ask the
 * same way and show errors the same way.
 */

import '../../../components/text-field/text-field.js';
import { dayFromDate, textFromDay } from '../../../js/dates.js';
import { t } from '../../../js/i18n/es.js';
import { today } from '../../../js/today.js';
import { requireElement } from '../../../js/utils.js';

/** @typedef {import('../../js/enroll.js').FieldErrors} FieldErrors */
/** @typedef {import('../../js/enroll.js').EnrollmentField} EnrollmentField */

/**
 * The child's fields, ready to go inside a `<form>`.
 * @returns {string} HTML.
 */
export function studentFields() {
  return /* HTML */ `
    <balam-text-field
      name="childName"
      label="${t('admin.enroll.child-name')}"
      placeholder="${t('admin.enroll.child-name.example')}"
    ></balam-text-field>
    <balam-text-field
      name="idNumber"
      label="${t('admin.enroll.id-number')}"
    ></balam-text-field>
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
    ${sexField()}
    <balam-text-field
      name="birthDate"
      type="date"
      label="${t('admin.enroll.birth-date')}"
    ></balam-text-field>
    ${enrolledOnField()}
  `;
}

/**
 * The enrollment date, shared with the "edit a student" screen.
 * @returns {string} HTML.
 */
export function enrolledOnField() {
  return /* HTML */ `
    <balam-text-field
      name="enrolledOn"
      type="date"
      label="${t('admin.enroll.enrolled-on')}"
    ></balam-text-field>
  `;
}

/**
 * Writes today in the enrollment date, so most of the time nobody types it.
 * @param {HTMLElement} container - Holds the fields, already drawn.
 */
export function fillEnrolledToday(container) {
  const input = requireElement(
    container,
    'input[name="enrolledOn"]',
    HTMLInputElement,
  );
  input.value = textFromDay(dayFromDate(today()));
}

/**
 * The sex choice, shared with the "edit a student" screen.
 * @returns {string} HTML.
 */
export function sexField() {
  return /* HTML */ `
    <fieldset class="enroll__choices">
      <legend class="enroll__legend">${t('admin.enroll.sex')}</legend>
      <label class="enroll__choice">
        <input type="radio" name="sex" value="F" />
        ${t('admin.enroll.sex.female')}
      </label>
      <label class="enroll__choice">
        <input type="radio" name="sex" value="M" />
        ${t('admin.enroll.sex.male')}
      </label>
      <p class="enroll__choice-error" data-sex-error hidden></p>
    </fieldset>
  `;
}

/**
 * Writes each error under its field and clears the fields that are right.
 * @param {HTMLElement} container - Holds the fields.
 * @param {FieldErrors} errors
 */
export function showFieldErrors(container, errors) {
  container.querySelectorAll('balam-text-field').forEach((field) => {
    const name = /** @type {EnrollmentField} */ (field.getAttribute('name'));
    const error = errors[name];
    if (error) {
      field.setAttribute('error-message', t(`admin.enroll.error.${error}`));
    } else {
      field.removeAttribute('error-message');
    }
  });

  // Forms without the child's fields (linking a family) have no sex notice
  const sexError = container.querySelector('[data-sex-error]');
  if (!(sexError instanceof HTMLElement)) return;
  sexError.hidden = !errors.sex;
  sexError.textContent = errors.sex
    ? t(`admin.enroll.error.${errors.sex}`)
    : '';
}
