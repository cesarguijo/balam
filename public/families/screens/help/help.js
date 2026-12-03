/**
 * @file Help screen: the guide for the parent (ADR 0019). It shows how to do
 * one exercise (a worked example and the key idea) before practicing with
 * the child.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/status-label/status-label.js';
import '../../../components/button/button.js';
import { workedExample } from '../../../components/worked-example/worked-example.js';
import { callout } from '../../../components/callout/callout.js';
import { t } from '../../../js/i18n/es.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { findExercise } from '../../../js/lessons.js';
import { findChild } from '../../js/child-task.js';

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
  // Test data: the task screen will pass the real state
  const state = 'pending';

  const classId = params.get('class') ?? '';
  const exerciseNumber = Number(params.get('exercise'));
  const found = findExercise(CLASSES, classId, exerciseNumber);

  const title = /* HTML */ `
    <balam-page-title
      text="${t('help.title')}"
      back="#/task?child=${child.id}"
    ></balam-page-title>
  `;

  if (!found) {
    app.innerHTML = /* HTML */ `
      ${drawAppBar(title)}
      <main class="help">
        <p class="help__detail">${t('help.not-found')}</p>
      </main>
    `;
    return;
  }

  const { lessonClass, exercise } = found;

  app.innerHTML = /* HTML */ `
    ${drawAppBar(title)}
    <main class="help">
      <header class="help__header">
        <p class="help__detail">
          ${t('progress.class')} ${lessonClass.number} ·
          ${lessonClass.shortName}
        </p>
        <balam-status-label state="${state}"></balam-status-label>
      </header>
      ${workedExample(
        exercise.workedExample.text,
        exercise.workedExample.illustration,
      )}
      ${callout(exercise.keyIdea, 'neutral', t('help.key-idea'))}
      <balam-button
        class="help__practice"
        text="${t('help.practice-with')} ${student}"
      ></balam-button>
    </main>
  `;

  // The practice screen comes next in stage 5
  app.querySelector('.help__practice')?.addEventListener('click', () => {
    location.hash = `#/practice?child=${child.id}&class=${classId}&exercise=${exerciseNumber}`;
  });
}
