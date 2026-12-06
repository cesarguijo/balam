/**
 * @file Pure logic of the personality backup (ADR 0046): one file holds the
 * order and presentation tags and the anecdotal notes of the phone. Importing
 * adds what is missing and never deletes, so two phones can be joined.
 */

import { ORDER_TAGS } from '../../teachers/js/order-tags.js';
import { DAY_FORMAT } from './notes.js';

/** @typedef {import('../../js/personality-store.js').OrderTag} OrderTag */
/** @typedef {import('./notes.js').Note} Note */

/** Identifies a backup file of tags and notes. */
const BACKUP_KIND = 'balam-personality';

/** Message of the error for a file that is not a backup. */
const NOT_A_BACKUP = 'not a Balam personality backup';

/**
 * Turns the tags and notes into the text of a backup file.
 * @param {{ tags: OrderTag[], notes: Note[] }} data
 * @returns {string}
 */
export function buildBackup({ tags, notes }) {
  return JSON.stringify({ kind: BACKUP_KIND, version: 1, tags, notes });
}

/**
 * Tells whether a value is text with at least one character.
 * @param {unknown} value
 * @returns {boolean}
 */
function isText(value) {
  return typeof value === 'string' && value !== '';
}

/**
 * @param {any} item
 * @returns {boolean}
 */
function isTag(item) {
  return (
    isText(item?.id) &&
    isText(item.studentId) &&
    isText(item.classId) &&
    Number.isInteger(item.partial) &&
    item.partial >= 1 &&
    item.partial <= 4 &&
    ORDER_TAGS.includes(item.tag)
  );
}

/**
 * @param {any} item
 * @returns {boolean}
 */
function isNote(item) {
  return (
    isText(item?.id) &&
    isText(item.studentId) &&
    isText(item.text) &&
    typeof item.day === 'string' &&
    DAY_FORMAT.test(item.day)
  );
}

/**
 * Reads the text of a backup file. Damaged entries are skipped, so an edited
 * file cannot put anything else in the lists.
 * @param {string} text
 * @returns {{ tags: OrderTag[], notes: Note[] }}
 * @throws {Error} If the text is not a Balam personality backup.
 */
export function readBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(NOT_A_BACKUP);
  }
  if (
    data?.kind !== BACKUP_KIND ||
    !Array.isArray(data.tags) ||
    !Array.isArray(data.notes)
  ) {
    throw new Error(NOT_A_BACKUP);
  }
  return {
    tags: data.tags.filter(isTag),
    notes: data.notes.filter(isNote),
  };
}

/**
 * The items of a backup that the phone does not have yet.
 * @template {{ id: string }} Item
 * @param {Item[]} saved - What the phone has.
 * @param {Item[]} incoming - What the backup has.
 * @returns {Item[]} Only the incoming items with an id the phone lacks.
 */
export function onlyMissing(saved, incoming) {
  const known = new Set(saved.map((item) => item.id));
  return incoming.filter((item) => !known.has(item.id));
}
