/**
 * @file Balam Admin's personality grades screen (ADR 0046): the admin picks
 * the partial, then sees one student at a time with the five traits already
 * suggested, and confirms or changes each one. Tags and notes come from the
 * phone's own database; the final grades are saved with the adapter.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { getAllNotes, getAllTags } from '../../../js/personality-store.js';
import { SCHOOL_YEAR } from '../../../js/school-year.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  GRADE_7_YEAR_END,
  studentGrade,
} from '../../../progress/js/student-grade.js';
import {
  readMathProgress,
  readPersonality,
  savePersonality,
} from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { EnrollError } from '../../js/enroll.js';
import { newestFirst } from '../../js/notes.js';
import {
  LEVELS,
  TRAITS,
  countInPartial,
  suggestTraits,
} from '../../js/personality.js';
import { getStudents } from '../../js/students-list.js';

/**
 * Shows the personality grades screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showPersonality(app, onBack) {
  const year = new Date().getFullYear();
  let groupId = '';
  let partial = 0;
  /** @type {{ id: string, name: string }[]} */
  let students = [];
  /** What each student will get: student id → trait → grade (or null if not chosen). */
  /** @type {Record<string, Record<string, string | null>>} */
  let choices = {};
  /** The notes of the partial: student id → notes, newest first. */
  /** @type {Record<string, import('../../js/notes.js').Note[]>} */
  let notesOf = {};
  let position = 0;

  /**
   * Draws a message and a back button, e.g. while loading or after an error.
   * @param {string} text
   */
  function drawMessage(text) {
    app.innerHTML = /* HTML */ `
      <div class="personality">
        <h1 class="text-title">${t('admin.personality.title')}</h1>
        <p class="personality__message" role="status">${text}</p>
        <balam-button
          data-back
          text="${t('admin.enroll.back')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      onBack,
    );
  }

  /**
   * Says what went wrong.
   * @param {unknown} error
   */
  function showError(error) {
    const type = error instanceof EnrollError ? error.type : 'unknown';
    drawMessage(
      t(
        type === 'offline'
          ? 'admin.personality.error.offline'
          : 'admin.personality.error.unknown',
      ),
    );
  }

  /**
   * Step 1: the group (if there are several) and the partial.
   * @param {string[]} groups
   */
  function drawPartials(groups) {
    const groupButtons =
      groups.length > 1
        ? groups
            .map(
              (id) =>
                `<balam-button data-group="${id}" text="${id}" variant="${id === groupId ? 'primary' : 'secondary'}"></balam-button>`,
            )
            .join('')
        : '';
    const partialButtons = PARTIALS.map(
      (number) =>
        `<balam-button data-partial="${number}" text="${t('admin.personality.partial')} ${number}" variant="secondary"></balam-button>`,
    ).join('');
    app.innerHTML = /* HTML */ `
      <div class="personality">
        <h1 class="text-title">${t('admin.personality.choose-partial')}</h1>
        <div class="personality__choices">${groupButtons}</div>
        <div class="personality__choices personality__choices--column">
          ${partialButtons}
        </div>
        <balam-button
          data-back
          text="${t('admin.enroll.back')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      onBack,
    );
    app.querySelectorAll('[data-group]').forEach((button) => {
      button.addEventListener('click', () => {
        groupId = button.getAttribute('data-group') ?? groupId;
        drawPartials(groups);
      });
    });
    app.querySelectorAll('[data-partial]').forEach((button) => {
      button.addEventListener('click', () => {
        partial = Number(button.getAttribute('data-partial'));
        startEntering(groups);
      });
    });
  }

  /**
   * Reads everything needed, makes the suggestions and shows the first student.
   * @param {string[]} groups
   */
  async function startEntering(groups) {
    drawMessage(t('admin.personality.loading'));
    try {
      const list = await getStudents();
      students = list.students
        .filter((s) => s.deletedAt === null && s.groupId === groupId)
        .sort((a, b) => a.name.localeCompare(b.name, 'es'));
      const [saved, progress, allTags, allNotes] = await Promise.all([
        readPersonality(groupId, year),
        readMathProgress(groupId),
        getAllTags(),
        getAllNotes(),
      ]);
      const offWeeks = SCHOOL_YEAR.offWeeks;
      choices = {};
      notesOf = {};
      for (const student of students) {
        const tags = allTags
          .filter(
            (item) => item.studentId === student.id && item.partial === partial,
          )
          .map((item) => item.tag);
        notesOf[student.id] = newestFirst(
          allNotes.filter(
            (note) =>
              note.studentId === student.id &&
              countInPartial([note.day], partial, offWeeks) === 1,
          ),
        );
        const studentProgress = progress[student.id];
        const suggestions = suggestTraits({
          absences: countInPartial(
            studentProgress?.absences ?? [],
            partial,
            offWeeks,
          ),
          homeworkPoints:
            studentProgress === undefined
              ? 0
              : studentGrade(studentProgress, {
                  yearEndPosition: GRADE_7_YEAR_END,
                  partial,
                  classes: CLASSES,
                }).homework,
          tags,
          notes: notesOf[student.id].length,
        });
        choices[student.id] = {
          ...suggestions,
          ...(saved[student.id]?.[`p${partial}`] ?? {}),
        };
      }
      position = 0;
      if (students.length === 0) drawMessage(t('admin.personality.empty'));
      else drawStudent(groups);
    } catch (error) {
      showError(error);
    }
  }

  /**
   * Step 2: one student with the five traits.
   * @param {string[]} groups
   */
  function drawStudent(groups) {
    const student = students[position];
    const chosen = choices[student.id];
    const notes = notesOf[student.id];
    const rows = TRAITS.map((trait) => {
      const levelButtons = LEVELS.map(
        (level) =>
          `<balam-button data-trait="${trait}" data-level="${level}" text="${level}" variant="${chosen[trait] === level ? 'primary' : 'secondary'}"></balam-button>`,
      ).join('');
      const noteList =
        trait === 'interpersonal' && notes.length > 0
          ? /* HTML */ `<details class="personality__notes">
              <summary>
                ${notes.length} ${t('admin.personality.notes')}
              </summary>
              <ul>
                ${notes
                  .map(
                    (note) =>
                      `<li>${note.day}: ${escapeHtml(note.text)}</li>`,
                  )
                  .join('')}
              </ul>
            </details>`
          : '';
      return /* HTML */ `
        <div class="personality__trait">
          <p class="personality__label">${t(`trait.${trait}`)}</p>
          ${noteList}
          <div class="personality__choices">${levelButtons}</div>
        </div>
      `;
    }).join('');
    app.innerHTML = /* HTML */ `
      <div class="personality">
        <p class="personality__message">
          ${t('admin.personality.partial')} ${partial}
        </p>
        <h1 class="text-title">${escapeHtml(student.name)}</h1>
        ${rows}
        <p class="personality__message" role="status" data-message></p>
        <p class="personality__message">
          ${position + 1} ${t('admin.personality.number')} ${students.length}
        </p>
        <balam-button
          data-next
          text="${t('admin.personality.save-next')}"
        ></balam-button>
        <balam-button
          data-previous
          text="${t('admin.personality.previous')}"
          variant="secondary"
        ></balam-button>
        <balam-button
          data-back
          text="${t('admin.personality.change')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;
    const message = requireElement(app, '[data-message]', HTMLElement);
    const next = requireElement(app, '[data-next]', BalamButton);

    app.querySelectorAll('[data-level]').forEach((button) => {
      button.addEventListener('click', () => {
        const trait = button.getAttribute('data-trait') ?? '';
        chosen[trait] = button.getAttribute('data-level');
        message.textContent = '';
        app
          .querySelectorAll(`[data-trait="${trait}"]`)
          .forEach((other) =>
            other.setAttribute(
              'variant',
              other === button ? 'primary' : 'secondary',
            ),
          );
      });
    });

    next.addEventListener('click', async () => {
      if (TRAITS.some((trait) => chosen[trait] === null)) {
        message.textContent = t('admin.personality.missing');
        return;
      }
      next.setAttribute('text', t('admin.personality.saving'));
      try {
        await savePersonality({
          groupId,
          year,
          studentId: student.id,
          partial,
          traits: /** @type {Record<string, string>} */ (chosen),
        });
      } catch (error) {
        showError(error);
        return;
      }
      if (position + 1 < students.length) {
        position += 1;
        drawStudent(groups);
      } else {
        drawDone(groups);
      }
    });
    requireElement(app, '[data-previous]', BalamButton).addEventListener(
      'click',
      () => {
        if (position > 0) position -= 1;
        drawStudent(groups);
      },
    );
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      () => drawPartials(groups),
    );
  }

  /**
   * The end of the list.
   * @param {string[]} groups
   */
  function drawDone(groups) {
    drawMessage(t('admin.personality.done'));
    const change = document.createElement('balam-button');
    change.setAttribute('text', t('admin.personality.change'));
    change.setAttribute('variant', 'secondary');
    change.addEventListener('click', () => drawPartials(groups));
    app.querySelector('.personality')?.append(change);
  }

  drawMessage(t('admin.personality.loading'));
  getStudents()
    .then(({ students: all }) => {
      const groups = [
        ...new Set(
          all.filter((s) => s.deletedAt === null).map((s) => s.groupId),
        ),
      ].sort();
      if (groups.length === 0) {
        drawMessage(t('admin.personality.empty'));
        return;
      }
      groupId = groups[0];
      drawPartials(groups);
    })
    .catch(showError);
}
