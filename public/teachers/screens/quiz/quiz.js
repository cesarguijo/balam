/**
 * @file Grading the weekly quiz (ADR 0020, ADR 0033, ADR 0034), opened from
 * the ⋮ menu of the progress list. One student at a time: each quiz class
 * has "Correcta" and "Por repasar". "Guardar" works once every class is
 * graded; it saves through the outbox and opens the next student. A
 * student with no classes is saved too, with "Siguiente alumno". The arrows
 * only move from student to student, in name order, without saving.
 */

import { classNumber } from '../../../js/lessons.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/button/button.js';
import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { requireElement } from '../../../js/utils.js';
import { loadGroupLessons } from '../../js/grade-classes.js';
import {
  getGroup,
  getQuizzedToday,
  saveQuiz,
} from '../../js/teacher-progress.js';
import {
  quizResult,
  studentQuiz,
  ungradedCount,
} from '../../js/quiz-grading.js';

/**
 * @typedef {import('../../js/quiz-grading.js').Grades} Grades
 * @typedef {import('../../js/grade-classes.js').LessonClass} LessonClass
 */

/**
 * The name of the student just saved without internet, shown once on the
 * next student: "Ana López: guardado en el celular…".
 * @type {string | null}
 */
let savedOffline = null;

/**
 * Shows the quiz of the student named in the route, e.g.
 * `#/progress/quiz?group=7-1&child=child-1`, or of the group's first
 * student. The group comes from the copy on the phone, so it costs no read.
 * @param {HTMLElement} box - The layout's secondary place.
 * @param {URLSearchParams} [params] - `group` and `child` from the route.
 */
export async function showQuiz(box, params = new URLSearchParams()) {
  const groupId = params.get('group') ?? '';
  const back = `#/progress?group=${groupId}`;
  const { students } = await getGroup(groupId).catch(() => ({ students: [] }));
  const classes = (await loadGroupLessons(groupId, students))?.classes;
  // Withdrawn students take no quiz (ADR 0048)
  const ordered = students
    .filter((item) => !item.withdrawnOn)
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  const asked = ordered.findIndex((item) => item.id === params.get('child'));
  const index = Math.max(asked, 0);
  const student = ordered[index];

  if (!classes || !student) {
    box.innerHTML = /* HTML */ `
      ${drawAppBar(`<balam-page-title text="${t('teachers.quiz.title')}" back="${back}"></balam-page-title>`)}
      <p class="quiz__message">${t('teachers.review.not-found')}</p>
    `;
    return;
  }

  /** @param {number} at - Position in `ordered`. */
  const studentHref = (at) =>
    `#/progress/quiz?group=${groupId}&child=${ordered[at].id}`;
  const isLast = index === ordered.length - 1;
  const next = isLast ? back : studentHref(index + 1);

  const quizzed = getQuizzedToday().includes(student.id);
  const classIds = quizzed ? [] : studentQuiz(student, classes);
  /** @type {Grades} */
  let grades = {};
  const isEmpty = classIds.length === 0;

  box.innerHTML = /* HTML */ `
    <div class="quiz">
      ${drawAppBar(`<balam-page-title text="${t('teachers.quiz.title')}" back="${back}"></balam-page-title>`)}
      <nav class="quiz__student">
        ${drawArrow(index > 0 ? studentHref(index - 1) : null, 'previous')}
        <p class="quiz__name">
          ${student.name} · ${index + 1} ${t('teachers.quiz.of')}
          ${ordered.length}
        </p>
        ${drawArrow(isLast ? null : studentHref(index + 1), 'next')}
      </nav>
      ${drawSavedOffline(takeSavedOffline())}
      <div class="quiz__body" data-quiz-body></div>
      <footer class="quiz__footer">
        ${
          isEmpty
            ? `<balam-button text="${t('teachers.quiz.next-student')}" variant="secondary" data-action></balam-button>`
            : `<p class="quiz__left" data-left></p>
               <balam-button text="${t('teachers.quiz.save')}" data-action></balam-button>`
        }
      </footer>
    </div>
  `;

  const body = requireElement(box, '[data-quiz-body]', HTMLElement);
  const action = requireElement(box, '[data-action]', BalamButton);

  if (isEmpty) {
    const text = quizzed ? t('teachers.quiz.done') : t('teachers.quiz.empty');
    body.innerHTML = drawMessage(text);
    action.addEventListener('click', () => {
      // A quiz with no classes is saved too: it keeps today's marker, so
      // next week's quiz has the classes reviewed by now (ADR 0034)
      if (!quizzed) {
        saveQuiz(student.id, quizResult([], {}, student.progress.reviewedUpTo));
        savedOffline = navigator.onLine ? null : student.name;
      }
      location.hash = next;
    });
    return;
  }

  const left = requireElement(box, '[data-left]', HTMLElement);

  /** Draws the cards again and updates "Clases por calificar" and "Guardar". */
  function update() {
    body.innerHTML = classIds
      .map((id) => drawClass(findClass(classes, id), grades[id]))
      .join('');
    const count = ungradedCount(classIds, grades);
    left.hidden = count === 0;
    left.textContent = `${t('teachers.quiz.left')} ${count}`;
    action.disabled = count > 0;
  }
  update();

  body.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('[data-grade]');
    if (!(button instanceof HTMLElement)) return;
    const id = button.dataset.class ?? '';
    const grade = button.dataset.grade === 'right' ? 'right' : 'review';
    grades = { ...grades, [id]: grade };
    update();
  });

  action.addEventListener('click', () => {
    if (ungradedCount(classIds, grades) > 0) return;
    const result = quizResult(classIds, grades, student.progress.reviewedUpTo);
    saveQuiz(student.id, result);
    savedOffline = navigator.onLine ? null : student.name;
    location.hash = next;
  });
}

/**
 * Finds a class of the grade by its id.
 * @param {LessonClass[]} classes
 * @param {string} id - E.g. `'g7-c008'`.
 * @returns {LessonClass}
 */
function findClass(classes, id) {
  const found = classes.find((item) => item.id === id);
  if (!found) throw new RangeError(`No class ${id}`);
  return found;
}

/**
 * Draws one quiz class: its number, its name and the two grades.
 * @param {LessonClass} lessonClass
 * @param {'right' | 'review' | undefined} grade - The grade given, if any.
 * @returns {string} HTML of the card.
 */
function drawClass(lessonClass, grade) {
  return /* HTML */ `
    <section class="quiz-class">
      <p class="quiz-class__number">
        ${t('teachers.quiz.class')} ${classNumber(lessonClass.id)}
      </p>
      <h2 class="quiz-class__name">${lessonClass.shortName}</h2>
      <div class="quiz-class__grades">
        ${drawGrade(lessonClass.id, 'right', grade === 'right')}
        ${drawGrade(lessonClass.id, 'review', grade === 'review')}
      </div>
    </section>
  `;
}

/**
 * Draws one grade button. Once chosen it shows an icon too, so the color is
 * not the only clue.
 * @param {string} classId
 * @param {'right' | 'review'} grade
 * @param {boolean} isChosen
 * @returns {string} HTML of the button.
 */
function drawGrade(classId, grade, isChosen) {
  const mark = grade === 'right' ? 'circle-check' : 'refresh';
  return /* HTML */ `
    <button
      type="button"
      class="quiz-class__grade quiz-class__grade_${grade}"
      aria-pressed="${isChosen}"
      data-class="${classId}"
      data-grade="${grade}"
    >
      ${isChosen ? icon(mark) : ''} ${t(`teachers.quiz.${grade}`)}
    </button>
  `;
}

/**
 * Draws one arrow of the student bar, or an empty space of the same size at
 * the ends.
 * @param {string | null} href - Where it goes; `null` at the ends.
 * @param {'previous' | 'next'} side
 * @returns {string} HTML of the arrow.
 */
function drawArrow(href, side) {
  if (!href) return `<span class="quiz__arrow"></span>`;
  return /* HTML */ `
    <a
      class="quiz__arrow quiz__arrow_${side}"
      href="${href}"
      aria-label="${t(`teachers.quiz.${side}`)}"
    >
      ${icon('chevron-right')}
    </a>
  `;
}

/**
 * Gives the name of the student saved without internet, once: the next
 * call gives `null`.
 * @returns {string | null}
 */
function takeSavedOffline() {
  const name = savedOffline;
  savedOffline = null;
  return name;
}

/**
 * Draws "Ana López: guardado en el celular…", or nothing.
 * @param {string | null} name - The student saved without internet.
 * @returns {string}
 */
function drawSavedOffline(name) {
  if (!name) return '';
  return /* HTML */ `
    <p class="quiz__offline" role="status">
      ${icon('wifi-off')}
      <span>${name}: ${t('teachers.quiz.saved-offline')}</span>
    </p>
  `;
}

/**
 * Draws a message in place of the cards.
 * @param {string} text
 * @returns {string} HTML of the message.
 */
function drawMessage(text) {
  return /* HTML */ `
    <div class="quiz__card" role="status">
      ${icon('circle-check', { className: 'quiz__check' })}
      <p class="quiz__message">${text}</p>
    </div>
  `;
}
