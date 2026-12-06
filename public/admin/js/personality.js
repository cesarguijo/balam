/**
 * @file Pure logic of the personality grades (ADR 0046): from the data of a
 * partial it suggests B, MB or S for each of the five traits. The admin then
 * confirms or changes them. It does not know Firebase or the screen.
 */

import { toDay } from '../../js/school-calendar.js';
import { currentPartial } from '../../progress/js/current-partial.js';

/** The five traits, always in this order. Their names are `t('trait.<key>')`. */
export const TRAITS = [
  'punctuality',
  'workSpirit',
  'orderAndPresentation',
  'sociability',
  'interpersonal',
];

/** The three grades, from the lowest to the highest. */
export const LEVELS = ['B', 'MB', 'S'];

/**
 * The suggestion for each trait; `null` means "no suggestion, the admin picks".
 * @typedef {Record<string, string | null>} Suggestions
 */

/**
 * Punctuality, measured with absences in the partial.
 * @param {number} absences
 * @returns {string} 0–1 → S, 2–3 → MB, 4 or more → B.
 */
export function suggestPunctuality(absences) {
  if (absences <= 1) return 'S';
  if (absences <= 3) return 'MB';
  return 'B';
}

/**
 * Work spirit, measured with the homework half of the math grade (ADR 0045).
 * @param {number} homeworkPoints - 0 to 50.
 * @returns {string} 45–50 → S, 35–44 → MB, less than 35 → B.
 */
export function suggestWorkSpirit(homeworkPoints) {
  if (homeworkPoints >= 45) return 'S';
  if (homeworkPoints >= 35) return 'MB';
  return 'B';
}

/**
 * The tag that appears most. A tie goes to the higher tag.
 * @param {string[]} tags - e.g. `['MB', 'S', 'MB']`.
 * @returns {string | null} `null` when there are no tags.
 */
export function mostRepeatedTag(tags) {
  let best = null;
  let bestCount = 0;
  for (const level of LEVELS) {
    const count = tags.filter((tag) => tag === level).length;
    if (count > 0 && count >= bestCount) {
      best = level;
      bestCount = count;
    }
  }
  return best;
}

/**
 * Order and presentation, from the tags the teacher gave to the homework.
 * @param {string[]} tags - The tags of the partial.
 * @returns {string} The most repeated tag; S if there are none.
 */
export function suggestOrder(tags) {
  return mostRepeatedTag(tags) ?? 'S';
}

/**
 * Interpersonal relationships, from the anecdotal record.
 * @param {number} notes - Notes of the partial.
 * @returns {string | null} S with no notes; `null` otherwise, so the admin reads them and picks.
 */
export function suggestInterpersonal(notes) {
  return notes === 0 ? 'S' : null;
}

/**
 * How many days belong to one partial.
 * @param {string[]} days - 'YYYY-MM-DD', e.g. the absences or the notes of a student.
 * @param {number} partial - 1 to 4.
 * @param {{ monday: string, kind: string }[]} offWeeks - From `school-year.js`.
 * @returns {number}
 */
export function countInPartial(days, partial, offWeeks) {
  return days.filter((day) => currentPartial(toDay(day), offWeeks) === partial)
    .length;
}

/**
 * The five suggestions of one student in one partial.
 * @param {object} data
 * @param {number} data.absences - In the partial.
 * @param {number} data.homeworkPoints - Homework half of the math grade, 0 to 50.
 * @param {string[]} data.tags - Order tags of the partial.
 * @param {number} data.notes - Notes of the partial.
 * @returns {Suggestions} By trait key.
 */
export function suggestTraits({ absences, homeworkPoints, tags, notes }) {
  return {
    punctuality: suggestPunctuality(absences),
    workSpirit: suggestWorkSpirit(homeworkPoints),
    orderAndPresentation: suggestOrder(tags),
    sociability: 'S',
    interpersonal: suggestInterpersonal(notes),
  };
}
