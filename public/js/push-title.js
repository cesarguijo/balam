/**
 * @file Title of an urgent notice's push: says which group it is for before
 * the topic, e.g. "Séptimo 1 · Horario de salida" (ADR 0016). The service
 * worker uses it, so it must stay pure (no `window` or `document`).
 */

import { t } from './i18n/i18n.js';

/**
 * Catalog key of each grade's name. A group id is "grade-section", e.g. `'7-1'`.
 * @type {Record<string, import('./i18n/es.js').MessageKey>}
 */
const GRADE_NAMES = {
  7: 'group.grade.7',
  8: 'group.grade.8',
  9: 'group.grade.9',
};

/**
 * Names the groups of a notice in a few words. A grade has two sections at
 * most, so two groups of the same grade are the whole grade. Groups of
 * different grades get no label: naming them all would hide the topic.
 * @param {string[]} groupIds - The groups the notice is for, e.g. `['7-1']`.
 * @param {boolean} toAll - `true` if it goes to every group.
 * @returns {string} E.g. `'Séptimo 1'`, `'Séptimo'`, `'Tercer ciclo'` or `''`.
 */
export function groupLabel(groupIds, toAll) {
  if (toAll) return t('group.all');
  if (groupIds.length === 0) return '';

  const [grade, section] = groupIds[0].split('-');
  const gradeKey = GRADE_NAMES[grade];
  if (!gradeKey) return '';

  const sameGrade = groupIds.every((id) => id.split('-')[0] === grade);
  if (!sameGrade) return '';
  if (groupIds.length === 1) return `${t(gradeKey)} ${section}`;
  return t(gradeKey);
}

/**
 * Puts the group label before the notice title, if there is one.
 * @param {string} title - The first line of the notice.
 * @param {string[]} groupIds - The groups the notice is for.
 * @param {boolean} toAll - `true` if it goes to every group.
 * @returns {string} E.g. `'Séptimo 1 · Horario de salida'`.
 */
export function pushTitle(title, groupIds, toAll) {
  const label = groupLabel(groupIds, toAll);
  if (!label) return title;
  return `${label} · ${title}`;
}
