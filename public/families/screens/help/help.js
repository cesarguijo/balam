/**
 * @file Help screen: the guide for the parent (ADR 0019). It shows how to do
 * one exercise (a worked example and the key idea) before practicing with
 * the child.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/status-badge/status-badge.js';
import '../../../components/button/button.js';
import { workedExample } from '../../../components/worked-example/worked-example.js';
import { callout } from '../../../components/callout/callout.js';
import { t } from '../../../js/i18n/es.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { findExercise } from '../../../js/lessons.js';
import { rowState } from '../../../progress/js/row-state.js';
import { findChild, findSavedTask } from '../../js/child-task.js';

/**
 * Shows the help for one exercise, named in the route:
 * `#/help?child=ana-123&class=g7-c003&exercise=6`.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child`, `class` and `exercise` from the route.
 */
export async function showHelp(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/progress');
    return;
  }
  const student = child.name;
  const classId = params.get('class') ?? '';
  // The state comes from the copy the task screen just saved: no read
  const task = findSavedTask(child.id, classId);
  const isFix = task?.state === 'needsFixing';
  const exerciseNumber = Number(params.get('exercise'));
  const found = findExercise(CLASSES, classId, exerciseNumber);

  /**
   * Draws the title in the app bar, with the class under it if there is one.
   * @param {string} [detail] - E.g. "Clase 3 · Movimiento y tiempo".
   * @returns {string} HTML of the title.
   */
  const drawTitle = (detail) => /* HTML */ `
    <balam-page-title
      text="${isFix ? `${t('help.title-fix')} ${student}` : t('help.title')}"
      ${detail ? `detail="${detail}"` : ''}
      back="#/task?child=${child.id}"
    ></balam-page-title>
  `;

  if (!found) {
    app.innerHTML = /* HTML */ `
      ${drawAppBar(drawTitle())}
      <main class="help">
        <p class="help__detail">${t('help.not-found')}</p>
      </main>
    `;
    return;
  }

  const { lessonClass, exercise } = found;

  app.innerHTML = /* HTML */ `
    ${drawAppBar(
      drawTitle(
        `${t('progress.class')} ${lessonClass.number} · ${lessonClass.shortName}`,
      ),
    )}
    <main class="help">
      ${task ? `<balam-status-badge state="${rowState({ task, currentId: null })}"></balam-status-badge>` : ''}
      ${isFix ? callout(t('help.fix-text'), 'neutral', t('help.fix-title')) : ''}
      ${workedExample(
        exercise.workedExample.text,
        exercise.workedExample.illustration,
      )}
      ${callout(exercise.keyIdea, 'neutral', t('help.key-idea'))}
      ${
        exercise.practiceTemplate
          ? /* HTML */ `<balam-button
              class="help__practice"
              text="${t('help.practice-with')} ${student}"
            ></balam-button>`
          : ''
      }
    </main>
  `;

  // Only exercises with a practice template have the button (ADR 0022)
  app.querySelector('.help__practice')?.addEventListener('click', () => {
    location.hash = `#/practice?child=${child.id}&class=${classId}&exercise=${exerciseNumber}`;
  });
}
