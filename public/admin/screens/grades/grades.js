/**
 * @file Balam Admin's grades screen (ADR 0044): the admin picks the subject
 * and the partial once, then types one grade for one student at a time.
 * The group comes from the student list kept on the device. It does not
 * know Firebase.
 */

import { BalamButton } from '../../../components/button/button.js';
import '../../../components/text-field/text-field.js';
import { t } from '../../../js/i18n/es.js';
import { escapeHtml, requireElement } from '../../../js/utils.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import {
  GRADE_7_YEAR_END,
  studentGrade,
} from '../../../progress/js/student-grade.js';
import {
  readGrades,
  readMathProgress,
  saveGrade,
} from '../../js/grades-adapter.js';
import { PARTIALS, SUBJECTS, parseGrade } from '../../js/grades.js';
import { EnrollError } from '../../js/enroll.js';
import { getStudents } from '../../js/students-list.js';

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
  /** @type {{ id: string, name: string }[]} */
  let students = [];
  /** @type {Record<string, import('../../js/grades.js').StudentGrades>} */
  let grades = {};
  /** @type {Record<string, import('../../js/grades-adapter.js').MathProgress>} */
  let mathProgress = {};
  let position = 0;

  /**
   * Draws a message and a back button, e.g. while loading or after an error.
   * @param {string} text
   */
  function drawMessage(text) {
    app.innerHTML = /* HTML */ `
      <div class="grades">
        <h1 class="text-title">${t('admin.grades.title')}</h1>
        <p class="grades__message" role="status">${text}</p>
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
    const groupButtons =
      groups.length > 1
        ? groups
            .map(
              (id) =>
                `<balam-button data-group="${id}" text="${id}" variant="${id === groupId ? 'primary' : 'secondary'}"></balam-button>`,
            )
            .join('')
        : '';
    const subjectButtons = SUBJECTS.map(
      (key) =>
        `<balam-button data-subject="${key}" text="${t(`subject.${key}`)}" variant="secondary"></balam-button>`,
    ).join('');
    app.innerHTML = /* HTML */ `
      <div class="grades">
        <h1 class="text-title">${t('admin.grades.choose-subject')}</h1>
        <div class="grades__choices">${groupButtons}</div>
        <div class="grades__choices grades__choices--column">
          ${subjectButtons}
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
    const buttons = PARTIALS.map(
      (number) =>
        `<balam-button data-partial="${number}" text="${t('admin.grades.partial')} ${number}" variant="secondary"></balam-button>`,
    ).join('');
    app.innerHTML = /* HTML */ `
      <div class="grades">
        <h1 class="text-title">${t('admin.grades.choose-partial')}</h1>
        <p class="grades__message">${t(`subject.${subject}`)}</p>
        <div class="grades__choices grades__choices--column">${buttons}</div>
        <balam-button
          data-back
          text="${t('admin.grades.change')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      () => drawSubjects(groups),
    );
    app
      .querySelector('.grades__choices')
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
      position = 0;
      if (students.length === 0) drawMessage(t('admin.grades.empty'));
      else drawStudent(groups);
    } catch (error) {
      showError(error);
    }
  }

  /**
   * The grade already saved, or for math the suggestion from progress.
   * @param {string} studentId
   * @returns {{ value: number | null, suggested: boolean }}
   */
  function gradeFor(studentId) {
    const saved = grades[studentId]?.[subject]?.[`p${partial}`];
    if (saved !== undefined) return { value: saved, suggested: false };
    const progress = mathProgress[studentId];
    if (subject === 'math' && progress !== undefined) {
      const value = studentGrade(progress, {
        yearEndPosition: GRADE_7_YEAR_END,
        partial,
        classes: CLASSES,
      }).total;
      return { value, suggested: true };
    }
    return { value: null, suggested: false };
  }

  /**
   * Step 3: one student and one field.
   * @param {string[]} groups
   */
  function drawStudent(groups) {
    const student = students[position];
    const { value, suggested } = gradeFor(student.id);
    app.innerHTML = /* HTML */ `
      <div class="grades">
        <p class="grades__message">
          ${t(`subject.${subject}`)} · ${t('admin.grades.partial')} ${partial}
        </p>
        <h1 class="text-title">${escapeHtml(student.name)}</h1>
        <balam-text-field
          data-grade
          type="number"
          label="${t('admin.grades.field')}"
        ></balam-text-field>
        <p class="grades__message" role="status" data-message>
          ${suggested ? t('admin.grades.suggested') : ''}
        </p>
        <p class="grades__message">
          ${position + 1} ${t('admin.grades.number')} ${students.length}
        </p>
        <balam-button
          data-next
          text="${t('admin.grades.save-next')}"
        ></balam-button>
        <balam-button
          data-previous
          text="${t('admin.grades.previous')}"
          variant="secondary"
        ></balam-button>
        <balam-button
          data-back
          text="${t('admin.grades.change')}"
          variant="tertiary"
        ></balam-button>
      </div>
    `;
    const input = requireElement(
      app,
      '[data-grade]',
      HTMLElement,
    ).querySelector('input');
    if (input) {
      input.value = value === null ? '' : String(value);
      input.focus();
    }
    const message = requireElement(app, '[data-message]', HTMLElement);
    const next = requireElement(app, '[data-next]', BalamButton);

    next.addEventListener('click', async () => {
      const typed = input?.value ?? '';
      // An empty field means "skip this student"
      if (typed.trim() !== '') {
        const grade = parseGrade(typed);
        if (grade === null) {
          message.textContent = t('admin.grades.invalid');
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
    requireElement(app, '[data-back]', BalamButton).addEventListener(
      'click',
      () => drawSubjects(groups),
    );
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
      const groups = [
        ...new Set(
          all.filter((s) => s.deletedAt === null).map((s) => s.groupId),
        ),
      ].sort();
      if (groups.length === 0) {
        drawMessage(t('admin.grades.empty'));
        return;
      }
      groupId = groups[0];
      drawSubjects(groups);
    })
    .catch(showError);
}
