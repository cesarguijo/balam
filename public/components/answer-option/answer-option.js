/**
 * @file Answer option component: one choice in a practice question.
 * Style-only (no Custom Element); the practice screen listens for the tap.
 */

import { t } from '../../js/i18n/es.js';
import { icon } from '../../js/icons.js';

/** The icon that marks an answer once it is checked. */
const iconNames = {
  correct: 'circle-check',
  wrong: 'refresh',
};

/**
 * Draws one answer as a button. Only `default` can be tapped: once an
 * answer is checked, it stays still.
 * @param {string} text The answer, such as "-25".
 * @param {'default'|'correct'|'wrong'|'disabled'} [state] `correct` and
 * `wrong` show an icon and say it to screen readers. `disabled` is an answer
 * that can no longer be picked.
 * @param {string} [letter] The option's letter, e.g. "A".
 * @param {string} [content] HTML to show instead of the text, e.g. the signs
 * with their words (ADR 0081). The text is still the value.
 * @param {'segment'|'above'|'below'|''} [kind] The way of the board this
 * option names: its letter takes that way's colour (ADR 0160).
 * @returns {string} HTML of the answer.
 * @example
 * answerOption('-25');
 * answerOption('+25', 'wrong');
 */
export function answerOption(
  text,
  state = 'default',
  letter = '',
  content = text,
  kind = '',
) {
  const iconName = iconNames[state];
  const label = iconName
    ? `aria-label="${text}, ${t(`answer-option.${state}`)}"`
    : '';
  const canTap = state === 'default';
  // The ripple only on an answer that can be tapped: it would wave on a
  // disabled one too.
  const ripple = canTap ? 'ripple' : '';
  const disabled = canTap ? '' : 'disabled';

  return /* HTML */ `
    <button
      class="answer-option answer-option--${state} ${ripple}"
      type="button"
      value="${text}"
      ${label}
      ${disabled}
    >
      ${letter ? `<span class="answer-option__letter${kind ? ` answer-option__letter--${kind}` : ''}">${letter}</span>` : ''}
      <span class="answer-option__text">${content}</span>
      ${iconName ? icon(iconName, { className: 'answer-option__icon' }) : ''}
    </button>
  `;
}
