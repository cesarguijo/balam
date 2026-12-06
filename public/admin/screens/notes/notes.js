/**
 * @file Balam Admin's anecdotal record of one student (ADR 0046): the admin
 * writes short notes about what happened, as facts. Notes live only on this
 * phone (IndexedDB) and never reach Firebase. The layout reuses the classes of
 * the "add a child" screen.
 */

import { avatar, getInitial } from '../../../components/avatar/avatar.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { callout } from '../../../components/callout/callout.js';
import '../../../components/text-field/text-field.js';
import { icon } from '../../../js/icons.js';
import { dayFromText, textFromDay } from '../../../js/dates.js';
import { t } from '../../../js/i18n/es.js';
import { getNotes, saveNote } from '../../../js/personality-store.js';
import { today } from '../../../js/today.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import {
  dayText,
  formatNoteDay,
  newNote,
  newestFirst,
} from '../../js/notes.js';

/** @typedef {import('../../js/students.js').Student} Student */
/** @typedef {import('../../js/notes.js').Note} Note */

/**
 * Draws the saved notes, the newest first.
 * @param {Note[]} notes
 * @returns {string} HTML.
 */
function drawNotes(notes) {
  if (notes.length === 0) {
    return /* HTML */ `<li class="notes__empty">${t('admin.notes.empty')}</li>`;
  }
  return newestFirst(notes)
    .map(
      (note) => /* HTML */ `
        <li class="notes__row">
          <p class="notes__day">${formatNoteDay(note.day)}</p>
          <p class="notes__text">${escapeHtml(note.text)}</p>
        </li>
      `,
    )
    .join('');
}

/**
 * Shows the notes of a student and the form for a new one.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {Student} student
 * @param {() => void} onBack - Runs when the admin goes back to the list.
 */
export function showNotes(app, student, onBack) {
  const start = /* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.notes.title')}</h1>
  `;
  app.innerHTML = /* HTML */ `
    <div class="notes">
      ${drawAppBar(start)}
      <main class="notes__content">
        <p class="notes__student">
          ${avatar({ text: getInitial(student.name), size: 'small', order: 1 })}
          ${escapeHtml(student.name)}
        </p>
        <p class="add-child__message">${t('admin.notes.only-here')}</p>
        <balam-text-field
          data-day
          label="${t('admin.notes.day')}"
          type="date"
        ></balam-text-field>
        <label class="add-child__message" for="note-text">
          ${t('admin.notes.text')}
        </label>
        <textarea
          id="note-text"
          class="notes__input"
          rows="4"
          placeholder="${t('admin.notes.example')}"
          data-text
        ></textarea>
        <balam-button data-save text="${t('admin.notes.save')}"></balam-button>
        <div role="status" data-message></div>
        <h2 class="notes__heading">
          ${t('admin.notes.previous')}
        </h2>
        <ul class="notes__list" data-list></ul>
        <balam-button
          data-back-bottom
          text="${t('admin.enroll.back')}"
          variant="tertiary"
        ></balam-button>
      </main>
    </div>
  `;

  const dayField = requireElement(app, '[data-day] input', HTMLInputElement);
  const text = requireElement(app, '[data-text]', HTMLTextAreaElement);
  const message = requireElement(app, '[data-message]', HTMLElement);
  const list = requireElement(app, '[data-list]', HTMLElement);
  dayField.value = textFromDay(dayText(today()));
  requireElement(app, '[data-back]', HTMLElement).addEventListener(
    'click',
    onBack,
  );
  requireElement(app, '[data-back-bottom]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  /**
   * Shows one short message under the save button.
   * @param {string} text
   * @param {'success' | 'retry'} tone - `retry` is calm, never red.
   */
  const showMessage = (text, tone) => {
    message.innerHTML = callout(text, tone);
  };

  /** @type {Note[]} */
  let notes = [];
  getNotes(student.id)
    .then((saved) => {
      notes = saved;
      list.innerHTML = drawNotes(notes);
    })
    .catch(() => {
      showMessage(t('admin.notes.error'), 'retry');
    });

  requireElement(app, '[data-save]', BalamButton).addEventListener(
    'click',
    () => {
      const note = newNote({
        studentId: student.id,
        day: dayFromText(dayField.value),
        text: text.value,
        random: crypto.randomUUID().slice(0, 8),
      });
      if (!note) {
        showMessage(t('admin.notes.invalid'), 'retry');
        return;
      }
      saveNote(note)
        .then(() => {
          notes = [...notes, note];
          list.innerHTML = drawNotes(notes);
          text.value = '';
          showMessage(t('admin.notes.saved'), 'success');
        })
        .catch(() => {
          showMessage(t('admin.notes.error'), 'retry');
        });
    },
  );
}
