/**
 * @file Teacher's attendance: pure functions to know who is absent
 * (ADR 0031).
 */

/**
 * Gives the ids of the students absent on a day.
 * @param {{ id: string, absences?: string[] }[]} students - The group. A
 *   student without `absences` (a document from before ADR 0031) is present.
 * @param {string} today - The day, as `YYYY-MM-DD`.
 * @returns {string[]} Ids of the absent students.
 */
export function absentIds(students, today) {
  return students
    .filter((student) => {
      if (student.absences) {
        return student.absences.includes(today);
      }
      return false;
    })
    .map((student) => student.id);
}

/**
 * Toggles a student's absence on a day: adds it if the student was present,
 * removes it if the student was absent.
 * @param {string[]|undefined} absences - The student's `absences` array.
 * @param {string} today - The day, as `YYYY-MM-DD`.
 * @returns {string[]} The new `absences` array.
 */
export function toggleAbsent(absences, today) {
  if (!absences) {
    return [today];
  }
  if (absences.includes(today)) {
    return absences.filter((day) => day !== today);
  }
  return [...absences, today];
}

/**
 * One tap of the teacher waiting to be sent.
 * @typedef {object} AttendanceTap
 * @property {string} childId - E.g. `'child-1'`.
 * @property {string} day - As `YYYY-MM-DD`.
 * @property {boolean} absent - `true` marks the absence, `false` undoes it.
 */

/**
 * Taps waiting to be sent, by `childId/day`, e.g.
 * `{ "child-1/2026-12-04": { childId: "child-1", day: "2026-12-04", absent: true } }`.
 * @typedef {Record<string, AttendanceTap>} AttendanceOutbox
 */

/**
 * Puts a tap in the outbox. A newer tap of the same student and day
 * replaces the older one; other days stay apart.
 * @param {AttendanceOutbox} outbox - The outbox now.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {string} day - As `YYYY-MM-DD`.
 * @param {boolean} absent - Whether the student is absent.
 * @returns {AttendanceOutbox} A new outbox.
 */
export function queueAttendance(outbox, childId, day, absent) {
  return {
    ...outbox,
    [`${childId}/${day}`]: { childId, day, absent },
  };
}

/**
 * Takes a tap out of the outbox once the server saved it. If the teacher
 * tapped the same student again while it was being sent, the newer tap
 * stays, so it is sent too.
 * @param {AttendanceOutbox} outbox - The outbox now.
 * @param {AttendanceTap} sent - The tap the server saved.
 * @returns {AttendanceOutbox} A new outbox.
 */
export function removeSentAttendance(outbox, sent) {
  const key = `${sent.childId}/${sent.day}`;
  const newOutbox = { ...outbox };
  if (outbox[key]?.absent !== sent.absent) return outbox;
  delete newOutbox[key];
  return newOutbox;
}

/**
 * Applies a tap to the group copy on the phone, so the list shows it
 * before it is sent. A student without `absences` (a copy saved before
 * ADR 0031) counts as having none.
 * @template {{ id: string, absences?: string[] }} S
 * @param {S[]} students - The group copy.
 * @param {AttendanceTap} tap - The tap to apply.
 * @returns {S[]} A new list: only the tapped student changes.
 */
export function applyAttendance(students, tap) {
  return students.map((student) => {
    if (student.id !== tap.childId) return student;
    const absences = student.absences ?? [];
    if (!tap.absent) {
      return {
        ...student,
        absences: absences.filter((day) => day !== tap.day),
      };
    }
    if (absences.includes(tap.day)) return student;
    return { ...student, absences: [...absences, tap.day] };
  });
}
