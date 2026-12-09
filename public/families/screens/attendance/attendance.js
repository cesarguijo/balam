/**
 * @file Attendance tab: how many days the selected child missed and which
 * ones, newest first (ADR 0031). The absences come in the child's progress
 * document, the same one read for the progress tab.
 */

import '../../../components/button/button.js';
import { loader } from '../../../components/loader/loader.js';
import { t } from '../../../js/i18n/es.js';
import { getChildProgress } from '../../../js/progress.js';
import { formatWeekday } from '../../../js/dates.js';
import { absenceDays } from '../../js/absences.js';

/**
 * @typedef {import('../../js/family-session.js').Family} Family
 * @typedef {import('../../js/family-session.js').Child} Child
 */

/**
 * Draws the count and the list of days, e.g. "Ana faltó 2 días".
 * @param {string[]} absences - Days the child missed, as `YYYY-MM-DD`.
 * @param {boolean} offline - `true` if it comes from the copy on the phone.
 * @param {Child} child - The selected child.
 * @returns {string} HTML of the attendance.
 */
function drawAttendance(absences, offline, child) {
  const days = absenceDays(absences);
  const warning = offline
    ? `<p class="attendance__warning" role="status">${t('progress.cached')}</p>`
    : '';
  const count = days.length;
  const title =
    count === 0
      ? `${child.name} ${t('attendance.none')}`
      : `${child.name} ${t('attendance.missed')} ${count} ${t(count === 1 ? 'attendance.day' : 'attendance.days')}`;
  const items = days
    .map((day) => `<li class="attendance__day">${formatWeekday(day)}</li>`)
    .join('');
  const list = count === 0 ? '' : `<ul class="attendance__list">${items}</ul>`;

  return /* HTML */ `
    <div class="attendance">
      ${warning}
      <h2 class="attendance__title">${title}</h2>
      ${list}
    </div>
  `;
}

/**
 * Draws a short message in the middle, with the retry button.
 * @param {string} text - The message, already translated.
 * @returns {string} HTML of the message.
 */
function drawMessage(text) {
  return /* HTML */ `
    <div class="attendance attendance_centered">
      <p class="attendance__message">${text}</p>
      <balam-button
        text="${t('progress.retry')}"
        variant="secondary"
        data-attendance-retry
      ></balam-button>
    </div>
  `;
}

/**
 * Shows the selected child's absences inside the content area of the family
 * layout. It reads the child's progress (one read, ADR 0024).
 * @param {HTMLElement} container - The layout's `<main>`, where the attendance is drawn.
 * @param {Family} _family - Not used: the attendance needs only the selected child.
 * @param {Child} child - The selected child.
 */
export async function showAttendance(container, _family, child) {
  container.dataset.childId = child.id;
  container.innerHTML = /* HTML */ `
    <div class="attendance attendance_centered" role="status">
      ${loader()}
      <p class="attendance__message">${t('attendance.loading')}</p>
    </div>
  `;

  let html;
  try {
    const { progress, offline } = await getChildProgress(child.id);
    html = drawAttendance(progress.absences ?? [], offline, child);
  } catch (error) {
    // The screen only says "it failed"; the console keeps the real cause
    console.warn(error.cause ?? error);
    html = drawMessage(
      t(error.type === 'offline' ? 'attendance.offline' : 'attendance.error'),
    );
  }

  // The family may have picked another child while waiting
  if (container.dataset.childId !== child.id) return;
  container.innerHTML = html;
  container
    .querySelector('[data-attendance-retry]')
    ?.addEventListener('click', () =>
      showAttendance(container, _family, child),
    );
}
