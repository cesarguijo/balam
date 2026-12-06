/**
 * @file Balam Admin's anecdotal record of one student (ADR 0046): the admin
 * writes short notes about what happened, as facts. Notes live only on this
 * phone (IndexedDB) and never reach Firebase. The layout reuses the classes of
 * the "add a child" screen.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { getNotes, saveNote } from '../../../js/personality-store.js';
import { today } from '../../../js/today.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { dayText, newNote, newestFirst } from '../../js/notes.js';

/** @typedef {import('../../js/students.js').Student} Student */
/** @typedef {import('../../js/notes.js').Note} Note */

/**
 * Draws the saved notes, the newest first.
 * @param {Note[]} notes
 * @returns {string} HTML.
 */
function drawNotes(notes) {
  if (notes.length === 0) {
    return `<li class="notes__empty">${t('admin.notes.empty')}</li>`;
  }
  return newestFirst(notes)
    .map(
      (note) => /* HTML */ `
        <li class="notes__row">
          <p class="notes__day">${note.day}</p>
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
  app.innerHTML = /* HTML */ `
    <div class="notes">
      <h1 class="text-title">${t('admin.notes.title')}</h1>
      <p class="notes__student">${escapeHtml(student.name)}</p>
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
      <p class="add-child__message" role="status" data-message></p>
      <ul class="notes__list" data-list></ul>
      <balam-button
        data-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const dayField = requireElement(app, '[data-day] input', HTMLInputElement);
  const text = requireElement(app, '[data-text]', HTMLTextAreaElement);
  const message = requireElement(app, '[data-message]', HTMLElement);
  const list = requireElement(app, '[data-list]', HTMLElement);
  dayField.value = dayText(today());
  requireElement(app, '[data-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  /** @type {Note[]} */
  let notes = [];
  getNotes(student.id)
    .then((saved) => {
      notes = saved;
      list.innerHTML = drawNotes(notes);
    })
    .catch(() => {
      message.textContent = t('admin.notes.error');
    });

  requireElement(app, '[data-save]', BalamButton).addEventListener(
    'click',
    () => {
      const note = newNote({
        studentId: student.id,
        day: dayField.value,
        text: text.value,
        random: crypto.randomUUID().slice(0, 8),
      });
      if (!note) {
        message.textContent = t('admin.notes.invalid');
        return;
      }
      saveNote(note)
        .then(() => {
          notes = [...notes, note];
          list.innerHTML = drawNotes(notes);
          text.value = '';
          message.textContent = t('admin.notes.saved');
        })
        .catch(() => {
          message.textContent = t('admin.notes.error');
        });
    },
  );
}
