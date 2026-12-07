/**
 * @file Duplicate warning (ADR 0040) shared by "enroll" and "add child":
 * before saving, it looks in the list kept on the device for a child with
 * the same identity number or name, and asks the admin whether to go on.
 * It never blocks: if the list cannot be read, enrolling continues.
 */

import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { findDuplicates } from '../../js/students.js';
import { getStudents } from '../../js/students-list.js';

/**
 * Asks the admin about possible duplicates. Resolves `true` if there are
 * none (or the list is unavailable) or the admin chooses to go on, and
 * `false` if the admin cancels.
 * @param {HTMLElement} container - Empty place in the form where the warning is drawn.
 * @param {{ name: string, idNumber: string | null }} newChild
 * @returns {Promise<boolean>}
 */
export async function confirmNoDuplicates(container, newChild) {
  let duplicates;
  try {
    const { students } = await getStudents();
    duplicates = findDuplicates(students, newChild);
  } catch {
    return true;
  }
  if (duplicates.length === 0) return true;

  const rows = duplicates
    .map(
      (student) =>
        `<li>${escapeHtml(student.name)} · ` +
        (student.groupId
          ? `${t('admin.students.grade')} ${escapeHtml(student.groupId)}`
          : t('admin.students.not-enrolled')) +
        ` · ${t('admin.students.year')} ` +
        `${new Date(student.createdAt).getFullYear()}</li>`,
    )
    .join('');
  container.innerHTML = /* HTML */ `
    ${callout(`<ul>${rows}</ul>`, 'retry', t('admin.duplicates.title'))}
    <balam-button
      data-duplicates-cancel
      text="${t('admin.duplicates.cancel')}"
    ></balam-button>
    <balam-button
      data-duplicates-continue
      variant="secondary"
      text="${t('admin.duplicates.continue')}"
    ></balam-button>
  `;
  container.hidden = false;

  return new Promise((resolve) => {
    /** @param {boolean} goOn */
    const answer = (goOn) => {
      container.hidden = true;
      container.innerHTML = '';
      resolve(goOn);
    };
    requireElement(
      container,
      '[data-duplicates-cancel]',
      BalamButton,
    ).addEventListener('click', () => answer(false));
    requireElement(
      container,
      '[data-duplicates-continue]',
      BalamButton,
    ).addEventListener('click', () => answer(true));
  });
}
