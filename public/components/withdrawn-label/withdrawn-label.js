/**
 * @file Withdrawn label component (ADR 0048): goes next to the name of a
 * student who left, in every list. Style-only (no Custom Element).
 */

import { textFromDay } from '../../js/dates.js';
import { icon } from '../../js/icons.js';
import { t } from '../../js/i18n/es.js';
import { escapeHtml } from '../../js/utils.js';

/**
 * Draws "Retirado · 04/12/2026", or nothing for a student still here.
 * @param {string | null | undefined} withdrawnOn - Last day attended, as
 *   `YYYY-MM-DD`; a copy saved on the phone before ADR 0048 has none.
 * @returns {string} HTML of the label, or ''.
 */
export function withdrawnLabel(withdrawnOn) {
  if (!withdrawnOn) return '';
  return /* HTML */ `
    <span class="withdrawn-label">
      ${icon('user-off')} ${t('withdrawn')} ·
      ${escapeHtml(textFromDay(withdrawnOn))}
    </span>
  `;
}
