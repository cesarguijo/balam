/**
 * @file Pure logic of the anecdotal record (ADR 0046): short notes about a
 * student, kept only on the phone. A note says who, which day and what happened.
 */

import { isRealDay } from '../../js/dates.js';

/**
 * @typedef {object} Note
 * @property {string} id - Starts with the student's id, then the day, then a random part.
 * @property {string} studentId
 * @property {string} day - `YYYY-MM-DD`.
 * @property {string} text - What happened, as a fact.
 */

/** A day written as `YYYY-MM-DD`. */
export const DAY_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Makes a note from what the admin typed.
 * @param {object} input
 * @param {string} input.studentId
 * @param {string} input.day - `YYYY-MM-DD`.
 * @param {string} input.text - Spaces at both ends are removed.
 * @param {string} input.random - Makes the id different from other notes of the same day.
 * @returns {Note | null} `null` when the text is empty or the day is not a day.
 */
export function newNote({ studentId, day, text, random }) {
  const clean = text.trim();
  if (clean === '' || !isRealDay(day)) return null;
  return { id: `${studentId}:${day}:${random}`, studentId, day, text: clean };
}

/**
 * Puts the newest notes first.
 * @param {Note[]} notes
 * @returns {Note[]} A new list; the original does not change.
 */
export function newestFirst(notes) {
  return [...notes].sort((a, b) => b.day.localeCompare(a.day));
}

/**
 * Writes a date as `YYYY-MM-DD` using the phone's own day (not the UTC day,
 * which in the evening is already tomorrow).
 * @param {Date} date
 * @returns {string}
 */
export function dayText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Writes a saved day the way people read it, e.g. "4 dic 2026". It builds the
 * `Date` from its parts (not from the text) so the phone's time zone cannot
 * move the day. The words come from `toLocaleDateString`.
 * @param {string} day - `YYYY-MM-DD`.
 * @returns {string}
 */
export function formatNoteDay(day) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date).toLocaleDateString('es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
