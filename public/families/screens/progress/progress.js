/**
 * @file Progress section: the path of the child's classes (ADR 0018, ADR 0024).
 */

import '../../../components/path-row/path-row.js';
import '../../../components/lesson-block/lesson-block.js';
import '../../../components/progress-bar/progress-bar.js';
import { t } from '../../../js/i18n/es.js';
import { UNITS_7 } from '../../../js/catalog/grade-7.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { expectedLesson } from '../../../js/lessons.js';
import {
  classTasks,
  currentClassNumber,
  oldestPendingTask,
} from '../../../progress/js/task-state.js';
import { lessonState } from '../../../progress/js/lesson-state.js';
import { rowState } from '../../../progress/js/row-state.js';

/**
 * @typedef {import('../../../progress/js/task-state.js').ClassTask} ClassTask
 * @typedef {import('../../../progress/js/task-state.js').TaskProgress} TaskProgress
 */

/**
 * Test progress document until the Firebase adapter exists (stage 6).
 * @type {TaskProgress}
 */
const testProgress = {
  markedUpTo: 3,
  notReviewed: ['g7-c003'],
  needsFixing: ['g7-c002'],
};

/** Classes in 7th grade (ADR 0018). */
const TOTAL_CLASSES = 115;

/** Test calendar: one finished week, so 4 classes are due. */
const testCalendar = {
  startDate: new Date(2026, 10, 23),
  offWeeks: [],
  today: new Date(2026, 11, 3),
  totalLessons: CLASSES.length,
};

/**
 * Draws one path row per class of the lesson.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the rows.
 */
function drawRows(tasks, student) {
  const currentId = oldestPendingTask(tasks)?.classId ?? null;

  return CLASSES.map((lessonClass) => {
    const task =
      tasks.find((value) => value.classId === lessonClass.id) ?? null;
    return /* HTML */ `
      <balam-path-row
        state="${rowState({ task, currentId })}"
        number="${lessonClass.number}"
        name="${lessonClass.shortName}"
        student="${student}"
      ></balam-path-row>
    `;
  }).join('');
}

/**
 * Draws the lesson block with its path rows inside.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the lesson block.
 */
function drawLesson(tasks, student) {
  const states = tasks.map((task) => task.state);
  const unit = UNITS_7[0];
  const lesson = unit.lessons[0];

  return /* HTML */ `
    <balam-lesson-block
      state="${lessonState(states)}"
      unit="${unit.unit}"
      lesson="${lesson.lesson}"
      name="${lesson.title}"
      mastered="${states.filter((state) => state === 'mastered').length}"
      total="${CLASSES.length}"
    >
      ${drawRows(tasks, student)}
    </balam-lesson-block>
  `;
}

/**
 * Draws the header: whose path it is, the current class and the course bar.
 * @param {ClassTask[]} tasks - The child's tasks.
 * @param {string} student - The child's first name, e.g. "Ana".
 * @returns {string} HTML of the header.
 */
function drawHeader(tasks, student) {
  const number = currentClassNumber(tasks);
  const percent = Math.round((number / TOTAL_CLASSES) * 100);

  return /* HTML */ `
    <header class="progress__header">
      <h2 class="progress__title">${t('progress.path-of')} ${student}</h2>
      <p class="progress__detail">
        ${t('progress.class')} ${number} ${t('progress.of')} ${TOTAL_CLASSES}
      </p>
      <balam-progress-bar
        type="course"
        value="${number}"
        max="${TOTAL_CLASSES}"
        label="${t('progress.course')}"
      ></balam-progress-bar>
      <p class="progress__detail">${percent}% ${t('progress.of-course')}</p>
    </header>
  `;
}

/**
 * Shows the child's path inside the content area of the family layout: the
 * header with the course bar, then the lesson with its classes.
 * @param {HTMLElement} container - The layout's `<main>`, where the path is drawn.
 */
export function showProgress(container) {
  const student = 'Ana';
  const tasks = classTasks({
    classIds: CLASSES.map((lessonClass) => lessonClass.id),
    progress: testProgress,
    expected: expectedLesson(testCalendar),
  });

  container.innerHTML = /* HTML */ `
    <div class="progress">
      ${drawHeader(tasks, student)} ${drawLesson(tasks, student)}
    </div>
  `;
}
