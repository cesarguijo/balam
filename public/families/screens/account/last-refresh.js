/**
 * @file Last refresh text: formats when the family was last read from the
 * server ("hoy, 8:15", "ayer, 14:30", "3 nov"). It is pure, so it can be
 * tested in Node.
 */

import {
  formatDayMonth,
  getHour,
  isToday,
  wasYesterday,
} from '../../../js/dates.js';
import { t } from '../../../js/i18n/es.js';

// is the day before, and 'D mmm' for older dates. Write the tests first.
/**
 * Formats the date of the last refresh relative to now.
 * @param {Date} date - When the family was last read from the server.
 * @param {Date} now - The current date. It is a parameter (not `new Date()`
 * inside) so the tests always give the same result.
 * @returns {string} The text to show after "Última vez:".
 */
export function formatLastRefresh(date, now) {
  if (isToday(date, now)) {
    return t('account.refresh.today') + ', ' + getHour(date);
  }

  if (wasYesterday(date, now)) {
    return t('account.refresh.yesterday') + ', ' + getHour(date);
  }
  return formatDayMonth(date);
}
