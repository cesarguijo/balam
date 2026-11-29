import { getHour } from '../../js/dates.js';
import { t } from '../../js/i18n/es.js';
import { isEdited, splitNotice } from '../../js/notice.js';
import { escapeHtml } from '../../js/utils.js';
import { html } from '../../teachers/js/html.js';

/**
 * Draws one notice: title, body and time. If the notice was edited, it shows
 * the "edited" label and the time of the edit instead of the time it was created.
 * The text is escaped, so a `<` typed by the teacher shows as a symbol.
 * @param {import("../../js/notice").Notice} notice - The notice to draw.
 * @returns {string} HTML of a `<li>` with the notice inside.
 */
export function drawNotice(notice) {
  /** @type {import("../../js/notice").NoticeParts} */
  const noticeParts = splitNotice(notice.text);
  const date = notice.updatedAt;
  return html`
    <li>
      <article
        data-notice-id="${notice.id}"
        data-notice-day
        class="notice-day__notice"
      >
        <h3 class="notice-day__notice-title">
          ${escapeHtml(noticeParts.title)}
        </h3>
        <p class="notice-day__notice-body">${escapeHtml(noticeParts.body)}</p>
        <p class="notice-day__notice-meta">
          ${isEdited(notice) ? t('notice.edited') : ''}
          <time datetime="${date.toISOString()}">${getHour(date)}</time>
        </p>
      </article>
    </li>
  `;
}

/**
 * Draws one day of notices: the day label on top and its notices below.
 * @param {string} label - The day as people read it, e.g. "Hoy", "Ayer", "3 nov".
 * @param {import('../../js/notice').Notice[]} notices - That day's notices, oldest first.
 * @returns {string} HTML of a `<section>` with the label and the list.
 */
export function drawNoticeDay(label, notices) {
  const noticesHtml = notices.map((notice) => drawNotice(notice)).join('');
  return html`
    <section class="notice-day">
      <h2 class="notice-day__label">${label}</h2>
      <ol class="notice-day__list">
        ${noticesHtml}
      </ol>
    </section>
  `;
}
