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

/**
 * Shapes what the admin types as a day, `dd/mm/aaaa`: it keeps only the
 * digits and puts the slashes in, so the number keyboard is enough.
 * @param {string} text - What is in the field, e.g. `0412`.
 * @returns {string} e.g. `04/12`.
 */
export function maskDayText(text) {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)]
    .filter((part) => part !== '')
    .join('/');
}

/**
 * Turns the text people type (`dd/mm/aaaa`) into the day we save
 * (`YYYY-MM-DD`). Text of another shape comes back unchanged, so the checks
 * that follow reject it.
 * @param {string} text - e.g. `04/12/2026`.
 * @returns {string} e.g. `2026-12-04`.
 */
export function dayFromText(text) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return text;
  const [, day, month, year] = match;
  return `${year}-${month}-${day}`;
}

/**
 * Turns a `Date` into the day we save (`YYYY-MM-DD`), with the phone's own
 * time. `toISOString` would use UTC and give tomorrow in the evening.
 * @param {Date} date
 * @returns {string} e.g. `2026-12-04`.
 */
export function dayFromDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Turns a saved day (`YYYY-MM-DD`) into the text people read (`dd/mm/aaaa`).
 * Text of another shape comes back unchanged.
 * @param {string} day - e.g. `2026-12-04`.
 * @returns {string} e.g. `04/12/2026`.
 */
export function textFromDay(day) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return day;
  const [, year, month, date] = match;
  return `${date}/${month}/${year}`;
}

/**
 * Says whether the text is a day that exists in the calendar. `2014-02-30`
 * has the right shape but does not exist: JavaScript would move it to
 * March 2, so the date is built and read back to compare.
 * @param {string} text - e.g. `2014-03-09`.
 * @returns {boolean}
 */
export function isRealDay(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return date.toISOString().slice(0, 10) === text;
}
