/**
 * @file Balam Admin's personality grades screen (ADR 0046): the admin picks
 * the partial, then sees one student at a time with the five traits already
 * suggested, and confirms or changes each one. Tags and notes come from the
 * phone's own database; the final grades are saved with the adapter.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { getAllNotes, getAllTags } from '../../../js/personality-store.js';
import { SCHOOL_YEAR } from '../../../js/school-year.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';

import { studentGrade } from '../../../progress/js/student-grade.js';
import { yearEndOfGrade } from '../../../progress/js/year-end.js';
import {
  readMathProgress,
  readPersonality,
  savePersonality,
} from '../../js/grades-adapter.js';
import { PARTIALS } from '../../js/grades.js';
import { EnrollError } from '../../js/enroll.js';
import { formatNoteDay, newestFirst } from '../../js/notes.js';
import {
  LEVELS,
  TRAITS,
  countInPartial,
  suggestTraits,
} from '../../js/personality.js';
import { getStudents } from '../../js/students-list.js';
import { listGroups } from '../../js/students.js';
import { loadClasses } from '../../../js/lessons/load-lessons.js';
import {
  gradeOfGroup,
  groupGradesToLoad,
} from '../../../js/lessons/grades-to-load.js';

/**
 * The app bar with the back arrow and the title of the step.
 * @param {string} title - Already translated.
 * @returns {string} HTML.
 */
function appBar(title) {
  return drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${title}</h1>
  `);
}

/**
 * One trait: its name and the three grades to choose from.
 * @param {string} trait
 * @param {string | null} chosen - The grade marked now, if any.
 * @param {string} extra - HTML shown under the grades (the notes).
 * @returns {string} HTML.
 */
function traitRow(trait, chosen, extra) {
  const levels = LEVELS.map(
    (level) => /* HTML */ `
      <button
        type="button"
        class="personality__level ripple"
        data-level="${level}"
        aria-pressed="${chosen === level}"
      >
        ${level}
      </button>
    `,
  ).join('');
  return /* HTML */ `
    <div
      class="personality__trait"
      role="group"
      aria-labelledby="trait-${trait}"
      data-trait="${trait}"
    >
      <p class="personality__label" id="trait-${trait}">
        ${t(`trait.${trait}`)}
      </p>
      <div class="personality__levels">${levels}</div>
      <p class="personality__error" role="alert" hidden>
        ${icon('alert-triangle')} ${t('admin.personality.missing')}
      </p>
      ${extra}
    </div>
  `;
}

/**
 * The folded list of the partial's notes about one student.
 * @param {import('../../js/notes.js').Note[]} notes
 * @returns {string} HTML, empty when there are no notes.
 */
function noteList(notes) {
  if (notes.length === 0) return '';
  const items = notes
    .map(
      (note) => /* HTML */ `
        <li>
          <span class="personality__day">${formatNoteDay(note.day)}</span>
          ${escapeHtml(note.text)}
        </li>
      `,
    )
    .join('');
  return /* HTML */ `
    <details class="personality__notes">
      <summary>
        ${notes.length} ${t('admin.personality.notes')} ${icon('chevron-down')}
      </summary>
      <ul>
        ${items}
      </ul>
    </details>
  `;
}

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
   * Connects the arrow of the app bar.
   * @param {() => void} action - Runs when the arrow is tapped.
   */
  function connectBack(action) {
    requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
      'click',
      action,
    );
  }

  /**
   * Draws a message, e.g. while loading or after an error.
   * @param {string} text
   */
  function drawMessage(text) {
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.personality.title'))}
      <div class="personality">
        <p class="personality__message" role="status">${text}</p>
      </div>
    `;
    connectBack(onBack);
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
    const groupButtons = groups
      .map(
        (id) => /* HTML */ `
          <button
            type="button"
            class="personality__group ripple"
            data-group="${escapeHtml(id)}"
            aria-pressed="${id === groupId}"
          >
            ${id === groupId ? icon('check') : ''} ${escapeHtml(id)}
          </button>
        `,
      )
      .join('');
    const groupChooser = /* HTML */ `
      <div role="group" aria-labelledby="personality-group">
        <p class="personality__label" id="personality-group">
          ${t('admin.personality.group')}
        </p>
        <div class="personality__groups">${groupButtons}</div>
      </div>
    `;
    const partialOptions = PARTIALS.map(
      (number) => /* HTML */ `
        <button
          type="button"
          class="personality__option ripple"
          data-partial="${number}"
        >
          <span>${t('admin.personality.partial')} ${number}</span>
          ${icon('chevron-right')}
        </button>
      `,
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.personality.choose-partial'))}
      <div class="personality">
        ${groups.length > 1 ? groupChooser : ''}
        <div class="personality__options">${partialOptions}</div>
      </div>
    `;
    connectBack(onBack);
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
      // A student still on an earlier grade needs that grade too (ADR 0173)
      const markers = Object.values(progress).map((p) => p.reviewedUpTo);
      const classes = await loadClasses(groupGradesToLoad(groupId, markers));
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
        const grade =
          studentProgress &&
          studentGrade(studentProgress, {
            yearEndPosition: yearEndOfGrade(gradeOfGroup(groupId)),
            partial,
            classes,
          });
        const suggestions = suggestTraits({
          absences: countInPartial(
            studentProgress?.absences ?? [],
            partial,
            offWeeks,
          ),
          homeworkPoints: grade?.homework ?? 0,
          tags,
          notes: notesOf[student.id].length,
        });
        // No suggestions for a withdrawn student, or for a partial before they
        // entered: "save and next" would save them
        choices[student.id] = {
          ...(student.withdrawnOn || grade === null
            ? Object.fromEntries(TRAITS.map((trait) => [trait, null]))
            : suggestions),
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
    const rows = TRAITS.map((trait) =>
      traitRow(
        trait,
        chosen[trait],
        trait === 'interpersonal' ? noteList(notesOf[student.id]) : '',
      ),
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.personality.title'))}
      <div class="personality">
        <div class="personality__context">
          <p class="personality__message">
            ${t('admin.personality.partial')} ${partial}
          </p>
          <p class="personality__position">
            ${position + 1} ${t('admin.personality.number')} ${students.length}
          </p>
        </div>
        <h2 class="personality__name">${escapeHtml(student.name)}</h2>
        ${withdrawnLabel(student.withdrawnOn)}
        <div class="personality__card">${rows}</div>
        <balam-button
          data-next
          text="${t('admin.personality.save-next')}"
        ></balam-button>
        <balam-button
          data-previous
          text="${t('admin.personality.previous')}"
          variant="secondary"
        ></balam-button>
      </div>
    `;
    window.scrollTo(0, 0);
    connectBack(() => drawPartials(groups));

    /**
     * Marks or unmarks a row as "a grade is missing here".
     * @param {Element} row
     * @param {boolean} missing
     */
    function markMissing(row, missing) {
      row.classList.toggle('personality__trait--missing', missing);
      row
        .querySelector('.personality__error')
        ?.toggleAttribute('hidden', !missing);
    }

    app.querySelectorAll('[data-trait]').forEach((row) => {
      const trait = row.getAttribute('data-trait') ?? '';
      const buttons = row.querySelectorAll('[data-level]');
      buttons.forEach((button) => {
        button.addEventListener('click', () => {
          chosen[trait] = button.getAttribute('data-level');
          buttons.forEach((other) =>
            other.setAttribute('aria-pressed', String(other === button)),
          );
          markMissing(row, false);
        });
      });
    });

    const next = requireElement(app, '[data-next]', BalamButton);
    // A second tap while saving must not skip the next student.
    let saving = false;
    next.addEventListener('click', async () => {
      if (saving) return;
      const missingRows = TRAITS.filter((trait) => chosen[trait] === null).map(
        (trait) => requireElement(app, `[data-trait="${trait}"]`, HTMLElement),
      );
      // Nothing chosen for a withdrawn student means "skip"
      const skip = student.withdrawnOn && missingRows.length === TRAITS.length;
      if (missingRows.length > 0 && !skip) {
        missingRows.forEach((row) => markMissing(row, true));
        missingRows[0].scrollIntoView({ block: 'center' });
        return;
      }
      saving = true;
      next.setAttribute('text', t('admin.personality.saving'));
      try {
        if (!skip) {
          await savePersonality({
            groupId,
            year,
            studentId: student.id,
            partial,
            traits: /** @type {Record<string, string>} */ (chosen),
          });
        }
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
  }

  /**
   * The end of the list.
   * @param {string[]} groups
   */
  function drawDone(groups) {
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.personality.title'))}
      <div class="personality">
        <p class="personality__done" role="status">
          ${icon('circle-check')} ${t('admin.personality.done')}
        </p>
        <balam-button
          data-change
          text="${t('admin.personality.change')}"
        ></balam-button>
      </div>
    `;
    connectBack(onBack);
    requireElement(app, '[data-change]', BalamButton).addEventListener(
      'click',
      () => drawPartials(groups),
    );
  }

  drawMessage(t('admin.personality.loading'));
  getStudents()
    .then(({ students: all }) => {
      const groups = listGroups(all);
      if (groups.length === 0) {
        drawMessage(t('admin.personality.empty'));
        return;
      }
      groupId = groups[0];
      drawPartials(groups);
    })
    .catch(showError);
}
