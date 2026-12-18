/**
 * @file Balam Admin's grades screen (ADR 0044): the admin picks the subject
 * and the partial once, then types one grade for one student at a time.
 * The group comes from the student list kept on the device. It does not
 * know Firebase.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { withdrawnLabel } from '../../../components/withdrawn-label/withdrawn-label.js';
import { icon } from '../../../js/icons.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';

import { studentGrade } from '../../../progress/js/student-grade.js';
import { yearEndOfGrade } from '../../../progress/js/year-end.js';
import {
  readGrades,
  readMathProgress,
  saveGrade,
} from '../../js/grades-adapter.js';
import { PARTIALS, SUBJECTS, parseGrade } from '../../js/grades.js';
import { EnrollError } from '../../js/enroll.js';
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
 * One option of a list: a card that is a button, with an arrow at the end.
 * @param {string} attribute - Data attribute, to know which one was tapped.
 * @param {string} label - Already translated.
 * @returns {string} HTML.
 */
function option(attribute, label) {
  return /* HTML */ `
    <button type="button" class="grades__option ripple" ${attribute}>
      <span>${label}</span>
      ${icon('chevron-right')}
    </button>
  `;
}

/**
 * Shows the grades screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home screen.
 */
export function showGrades(app, onBack) {
  const year = new Date().getFullYear();
  let groupId = '';
  let subject = '';
  let partial = 0;
  /** @type {import('../../js/students.js').Student[]} */
  let students = [];
  /** @type {Record<string, import('../../js/grades.js').StudentGrades>} */
  let grades = {};
  /** @type {Record<string, import('../../js/grades-adapter.js').MathProgress>} */
  let mathProgress = {};
  /**
   * The classes of the grades the group needs, for the math suggestion.
   * @type {import('../../../progress/js/review-state.js').ReviewClass[]}
   */
  let classes = [];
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
      ${appBar(t('admin.grades.title'))}
      <div class="grades">
        <p class="grades__message" role="status">${text}</p>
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
          ? 'admin.grades.error.offline'
          : 'admin.grades.error.unknown',
      ),
    );
  }

  /**
   * Step 1: the subject (and the group, if there are several).
   * @param {string[]} groups
   */
  function drawSubjects(groups) {
    const groupButtons = groups
      .map(
        (id) => /* HTML */ `
          <button
            type="button"
            class="grades__group ripple"
            data-group="${escapeHtml(id)}"
            aria-pressed="${id === groupId}"
          >
            ${id === groupId ? icon('check') : ''} ${escapeHtml(id)}
          </button>
        `,
      )
      .join('');
    const groupChooser = /* HTML */ `
      <div role="group" aria-labelledby="grades-group">
        <p class="grades__label" id="grades-group">
          ${t('admin.grades.group')}
        </p>
        <div class="grades__groups">${groupButtons}</div>
      </div>
    `;
    const subjectOptions = SUBJECTS.map((key) =>
      option(`data-subject="${key}"`, t(`subject.${key}`)),
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.grades.choose-subject'))}
      <div class="grades">
        ${groups.length > 1 ? groupChooser : ''}
        <div class="grades__options">${subjectOptions}</div>
      </div>
    `;
    connectBack(onBack);
    requireElement(app, '.grades', HTMLElement).addEventListener(
      'click',
      (event) => {
        const target = /** @type {HTMLElement} */ (event.target);
        const group = target.closest('[data-group]');
        const choice = target.closest('[data-subject]');
        if (group) {
          groupId = group.getAttribute('data-group') ?? groupId;
          drawSubjects(groups);
        } else if (choice) {
          subject = choice.getAttribute('data-subject') ?? '';
          drawPartials(groups);
        }
      },
    );
  }

  /**
   * Step 2: the partial.
   * @param {string[]} groups
   */
  function drawPartials(groups) {
    const options = PARTIALS.map((number) =>
      option(
        `data-partial="${number}"`,
        `${t('admin.grades.partial')} ${number}`,
      ),
    ).join('');
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.grades.choose-partial'))}
      <div class="grades">
        <div>
          <p class="grades__message">${t('admin.grades.subject')}</p>
          <p class="grades__name">${t(`subject.${subject}`)}</p>
        </div>
        <div class="grades__options">${options}</div>
      </div>
    `;
    connectBack(() => drawSubjects(groups));
    app
      .querySelector('.grades__options')
      ?.addEventListener('click', (event) => {
        const button = /** @type {HTMLElement} */ (event.target).closest(
          '[data-partial]',
        );
        if (!button) return;
        partial = Number(button.getAttribute('data-partial'));
        startEntering(groups);
      });
  }

  /**
   * Reads what is needed and shows the first student.
   * @param {string[]} groups
   */
  async function startEntering(groups) {
    drawMessage(t('admin.grades.loading'));
    try {
      const list = await getStudents();
      students = list.students
        .filter((s) => s.deletedAt === null && s.groupId === groupId)
        .sort((a, b) => a.name.localeCompare(b.name, 'es'));
      grades = await readGrades(groupId, year);
      mathProgress = subject === 'math' ? await readMathProgress(groupId) : {};
      // A student still on an earlier grade needs that grade too (ADR 0173)
      const markers = Object.values(mathProgress).map((p) => p.reviewedUpTo);
      classes =
        subject === 'math'
          ? await loadClasses(groupGradesToLoad(groupId, markers))
          : [];
      position = 0;
      if (students.length === 0) drawMessage(t('admin.grades.empty'));
      else drawStudent(groups);
    } catch (error) {
      showError(error);
    }
  }

  /**
   * The grade already saved, or for math the suggestion from progress. A
   * withdrawn student gets no suggestion: "save and next" would save it.
   * @param {import('../../js/students.js').Student} student
   * @returns {{ value: number | null, suggested: boolean }}
   */
  function gradeFor(student) {
    const studentId = student.id;
    const saved = grades[studentId]?.[subject]?.[`p${partial}`];
    if (saved !== undefined) return { value: saved, suggested: false };
    const progress = mathProgress[studentId];
    if (subject === 'math' && progress !== undefined && !student.withdrawnOn) {
      const value = studentGrade(progress, {
        yearEndPosition: yearEndOfGrade(gradeOfGroup(groupId)),
        partial,
        classes,
      })?.total;
      // No grade if the partial ended before they entered (ADR 0048)
      if (value !== undefined) return { value, suggested: true };
    }
    return { value: null, suggested: false };
  }

  /**
   * Step 3: one student and one field.
   * @param {string[]} groups
   */
  function drawStudent(groups) {
    const student = students[position];
    const { value, suggested } = gradeFor(student);
    app.innerHTML = /* HTML */ `
      ${appBar(t('admin.grades.title'))}
      <div class="grades">
        <div class="grades__context">
          <p class="grades__message">
            ${t(`subject.${subject}`)} · ${t('admin.grades.partial')} ${partial}
          </p>
          <p class="grades__position">
            ${position + 1} ${t('admin.grades.number')} ${students.length}
          </p>
        </div>
        <h2 class="grades__name">${escapeHtml(student.name)}</h2>
        ${withdrawnLabel(student.withdrawnOn)}
        <div class="grades__card">
          <balam-text-field
            data-grade
            type="number"
            label="${t('admin.grades.field')}"
          ></balam-text-field>
          ${
            suggested
              ? `<p class="grades__hint">${t('admin.grades.suggested')}</p>`
              : ''
          }
        </div>
        <balam-button
          data-next
          text="${t('admin.grades.save-next')}"
        ></balam-button>
        <balam-button
          data-previous
          text="${t('admin.grades.previous')}"
          variant="secondary"
        ></balam-button>
      </div>
    `;
    const field = requireElement(app, '[data-grade]', HTMLElement);
    const input = field.querySelector('input');
    if (input) {
      input.value = value === null ? '' : String(value);
      input.focus();
    }
    input?.addEventListener('input', () =>
      field.removeAttribute('error-message'),
    );
    const next = requireElement(app, '[data-next]', BalamButton);

    next.addEventListener('click', async () => {
      const typed = input?.value ?? '';
      // An empty field means "skip this student"
      if (typed.trim() !== '') {
        const grade = parseGrade(typed);
        if (grade === null) {
          field.setAttribute('error-message', t('admin.grades.invalid'));
          return;
        }
        next.setAttribute('text', t('admin.grades.saving'));
        try {
          await saveGrade({
            groupId,
            year,
            studentId: student.id,
            subject,
            partial,
            value: grade,
          });
        } catch (error) {
          showError(error);
          return;
        }
        grades[student.id] ??= {};
        grades[student.id][subject] ??= {};
        grades[student.id][subject][`p${partial}`] = grade;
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
    connectBack(() => drawSubjects(groups));
  }

  /**
   * The end of the list.
   * @param {string[]} groups
   */
  function drawDone(groups) {
    drawMessage(t('admin.grades.done'));
    const change = document.createElement('balam-button');
    change.setAttribute('text', t('admin.grades.change'));
    change.setAttribute('variant', 'secondary');
    change.addEventListener('click', () => drawSubjects(groups));
    app.querySelector('.grades')?.append(change);
  }

  drawMessage(t('admin.grades.loading'));
  getStudents()
    .then(({ students: all }) => {
      const groups = listGroups(all);
      if (groups.length === 0) {
        drawMessage(t('admin.grades.empty'));
        return;
      }
      groupId = groups[0];
      drawSubjects(groups);
    })
    .catch(showError);
}
