/**
 * @file Guide screen: what the lesson teaches, class by class. Each exercise
 * has a worked example and its key idea, the same ones of the practice.
 */

import '../../../components/page-title/page-title.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { callout } from '../../../components/callout/callout.js';
import { workedExample } from '../../../components/worked-example/worked-example.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { CLASSES } from '../../../js/lessons/grade-7/unit-1-lesson-1.js';
import { findChild } from '../../js/child-task.js';

/**
 * Draws what one exercise teaches.
 * @param {(typeof CLASSES)[number]['exercises'][number]} exercise
 * @returns {string} HTML of the topic.
 */
function drawTopic({ skill, workedExample: example, keyIdea }) {
  return /* HTML */ `
    <section class="guide__topic">
      <h2 class="guide__skill">${skill}</h2>
      ${workedExample(example.text, example.illustration)}
      ${callout(keyIdea, 'neutral', t('practice.key-idea'))}
    </section>
  `;
}

/**
 * Shows the guide: `#/guide?child=ana-123`. Each class opens on tap, so the
 * screen starts short. `<details>` does it without JavaScript.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {URLSearchParams} [params] - `child` from the route, to go back to its path.
 */
export async function showGuide(app, params = new URLSearchParams()) {
  const child = await findChild(params);
  if (!child) {
    location.replace('#/path');
    return;
  }

  const classes = CLASSES.map(
    ({ number, shortName, exercises }) => /* HTML */ `
      <details class="guide__class">
        <summary class="guide__summary">
          ${number}. ${shortName} ${icon('chevron-down')}
        </summary>
        ${exercises.map(drawTopic).join('')}
      </details>
    `,
  ).join('');
  app.innerHTML = /* HTML */ `
    ${drawAppBar(/* HTML */ `
      <balam-page-title
        text="${t('guide.title')}"
        back="#/path?child=${child.id}"
      ></balam-page-title>
    `)}
    <main class="guide">${classes}</main>
  `;
  window.scrollTo(0, 0);
}
