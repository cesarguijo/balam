import { t } from './i18n/es.js';

/**
 * Checks whether a date falls on the calendar day before now. It moves `now`
 * back one day with `setDate` (not by subtracting 24 hours), so the change of
 * month or year is handled by `Date`.
 * @param {Date} date - The date to check.
 * @param {Date} now - The current date.
 * @returns {boolean} `true` if `date` was yesterday.
 */
export function wasYesterday(date, now) {
  const yesterday = new Date(now.getTime());
  yesterday.setDate(yesterday.getDate() - 1);

  return (
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate()
  );
}

/**
 * Checks whether a date falls on the same calendar day as now.
 * @param {Date} date - The date to check.
 * @param {Date} now - The current date.
 * @returns {boolean} `true` if `date` is today.
 */
export function isToday(date, now) {
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

/**
 * Formats a date as day and short month, e.g. "3 nov". The words come from
 * `toLocaleDateString`, so the code holds no user-facing text.
 * @param {Date} date - The date to format.
 * @returns {string} The day and the short month.
 */
export function formatDayMonth(date) {
  return date.toLocaleDateString('es', {
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Formats a date as day and whole month, e.g. "4 de diciembre". Like
 * `formatDayMonth`, the words come from `toLocaleDateString`.
 * @param {Date} date - The date to format.
 * @returns {string} The day and the month name.
 */
export function formatDayLongMonth(date) {
  return date.toLocaleDateString('es', {
    day: 'numeric',
    month: 'long',
  });
}

/**
 * Formats a date with its weekday, e.g. "viernes, 4 de diciembre". Like
 * `formatDayMonth`, the words come from `toLocaleDateString`.
 * @param {Date} date - The date to format.
 * @returns {string} The weekday, the day and the month name.
 */
export function formatWeekday(date) {
  return date.toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

/**
 * Formats the time of a date as H:MM, e.g. "8:05".
 * @param {Date} date - The date to take the time from.
 * @returns {string} The hour and the minutes with two digits.
 */
export function getHour(date) {
  return `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
}

/**
 *
 * @param {Date} date
 * @param {Date} today
 * @returns {string}
 */
export function dayLabel(date, today) {
  if (isToday(date, today)) return t('today');
  if (wasYesterday(date, today)) return t('yesterday');
  return formatDayMonth(date);
}
