/**
 * @file Admin's student list (ADR 0040): keeps a copy of the students on the
 * device and asks the server only for what changed after the last time, so
 * each visit reads few documents. Same pattern as the notices (notices.js).
 */

import * as adapter from './students-adapter.js';
import { mergeStudents, newestUpdate } from './students.js';

/** @typedef {import('./students.js').Student} Student */

/** Name the copy is stored under in `localStorage`. */
export const STUDENTS_KEY = 'adminStudents';

/**
 * What `getStudents` returns: the students and where they came from.
 * @typedef {object} StudentList
 * @property {Student[]} students - Everyone in the copy, including those who left.
 * @property {boolean} offline - `true` if there is no internet and the copy may be out of date.
 */

/**
 * Returns the students, updated from the server. If there is no internet
 * but a copy exists, it gives the copy.
 * @returns {Promise<StudentList>}
 * @throws {import('./enroll.js').EnrollError} If the server refuses it, or there is no internet and no copy.
 */
export async function getStudents() {
  const saved = readSavedStudents();
  try {
    const changed = await adapter.getStudentsUpdatedSince(
      newestUpdate(saved ?? []),
    );
    const students = mergeStudents(saved ?? [], changed);
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    return { students, offline: false };
  } catch (error) {
    if (error.type !== 'offline' || saved === null) throw error;
    return { students: saved, offline: true };
  }
}

/**
 * Reads the copy saved on the device.
 * @returns {Student[] | null} The students, or `null` if there is no copy or it is damaged.
 */
function readSavedStudents() {
  const text = localStorage.getItem(STUDENTS_KEY);
  if (text === null) return null;
  try {
    const students = JSON.parse(text);
    return Array.isArray(students) ? students : null;
  } catch {
    return null;
  }
}

/**
 * Removes the copy. It runs when the admin logs out: it holds personal
 * data of minors, and the next person on the phone must not see it.
 */
export function clearStudents() {
  localStorage.removeItem(STUDENTS_KEY);
}
