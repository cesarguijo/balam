/**
 * @file The bubble that opens when a class of the path is tapped (ADR 0057):
 * its name, how it goes and one button.
 */

import { t } from '../../../js/i18n/es.js';
import { buzz } from '../../../js/sound.js';

/**
 * What one bubble says.
 * @typedef {object} Bubble
 * @property {string} number - Class number, e.g. "3".
 * @property {string} name - e.g. "Recta numérica".
 * @property {import('../../js/learn.js').BubbleKind} kind
 * @property {number} done - Exercises done in the notebook.
 * @property {number} total - Exercises of the class.
 * @property {boolean} [onlyPractice] - A class with only practice (ADR 0080).
 * @property {string} href - Where the button goes; empty when locked.
 */

/**
 * Draws the inside of a bubble.
 * @param {Bubble} bubble
 * @returns {string} HTML.
 */
function drawBubble(bubble) {
  const { number, name, kind, done, total, href } = bubble;
  let message = t(`bubble.message.${kind}`);
  if (kind === 'practice' || kind === 'task') {
    message = `${done} ${t('practice.of')} ${total} ${t('bubble.done')}`;
    // With no exercises there is nothing to count (ADR 0079, 0080)
    if (total === 0) {
      message = t(
        bubble.onlyPractice
          ? 'bubble.message.only-practice'
          : 'bubble.message.no-exercises',
      );
    }
  }
  const button = href
    ? `<a class="path-bubble__button flat-button" href="${href}">${t(`bubble.button.${kind}`)}</a>`
    : '';
  return /* HTML */ `
    <p class="path-bubble__class">${t('path-row.class')} ${number}</p>
    <p class="path-bubble__name">${name}</p>
    <p>${message}</p>
    ${button}
  `;
}

/**
 * Opens the bubble under the tapped class. Tapping it again, or anywhere
 * else, closes it.
 * @param {Element} screen - The path, with every lesson block inside.
 * @param {(classId: string) => Bubble} bubbleOf - What each class says.
 */
export function listenBubbles(screen, bubbleOf) {
  screen.addEventListener('click', (event) => {
    const target = /** @type {Element} */ (event.target);
    if (target.closest('.path-bubble')) return; // its button works as a link

    // Only the circle and its words: the element around them is as wide as
    // the screen
    const node = target.closest('.path-node')?.closest('balam-path-node');
    const open = screen.querySelector('.path-bubble');
    const classId = node?.getAttribute('data-class') ?? '';
    const again = open?.getAttribute('data-class') === classId;
    open?.remove();
    if (!(node instanceof HTMLElement)) return;

    event.preventDefault(); // the button of the bubble opens the class
    buzz();
    const circle = node.querySelector('.path-node__button');
    // Each lesson block positions its own bubble
    const classes = node.closest('.lesson-block__classes');
    if (again || !circle || !classes) return;

    const bubble = document.createElement('div');
    bubble.className = 'path-bubble';
    bubble.dataset.class = classId;
    bubble.innerHTML = drawBubble(bubbleOf(classId));
    const top =
      node.getBoundingClientRect().bottom - classes.getBoundingClientRect().top;
    bubble.style.top = `${top}px`;
    classes.append(bubble);
    // The little arrow points at the circle
    const spot = circle.getBoundingClientRect();
    const arrow =
      spot.left + spot.width / 2 - bubble.getBoundingClientRect().left;
    bubble.style.setProperty('--_arrow', `${arrow}px`);
    bubble.scrollIntoView({ block: 'nearest' });
  });
}
