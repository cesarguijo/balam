/**
 * @file The outbox of reviews waiting to be sent (ADR 0028). Each save of
 * the teacher goes here first, by student, so nothing is lost if the
 * internet drops or the app is closed. A newer save of the same student
 * replaces the older one, because it already contains it. These functions
 * are pure: `teacher-progress.js` keeps the outbox in `localStorage`.
 */

/**
 * @typedef {import('../../progress/js/review-state.js').Review} Review
 * @typedef {import('./to-student.js').Student} Student
 */

/**
 * Reviews waiting to be sent, by child id, e.g.
 * `{ "child-1": { reviewedUpTo: "g7-c002-e2-b", wrongExercises: [] } }`.
 * @typedef {Record<string, Review>} Outbox
 */

/**
 * Puts a student's review in the outbox, replacing an older one.
 * @param {Outbox} outbox - The outbox now.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {Review} review - The review to send.
 * @returns {Outbox} A new outbox.
 */
export function addToOutbox(outbox, childId, review) {
  return { ...outbox, [childId]: review };
}

/**
 * Takes a review out of the outbox once the server saved it. If the teacher
 * saved a newer review of that student while it was being sent, the newer
 * one stays, so it is sent too.
 * @param {Outbox} outbox - The outbox now.
 * @param {string} childId - E.g. `'child-1'`.
 * @param {Review} sent - The review the server saved.
 * @returns {Outbox} A new outbox.
 */
export function removeSent(outbox, childId, sent) {
  if (!isSameReview(outbox[childId], sent)) return outbox;
  const rest = { ...outbox };
  delete rest[childId];
  return rest;
}

/**
 * Whether two reviews hold the same marks.
 * @param {Review | undefined} a
 * @param {Review} b
 * @returns {boolean}
 */
function isSameReview(a, b) {
  const sameList = (one = [], other = []) =>
    one.length === other.length && one.every((id, i) => id === other[i]);
  return (
    a !== undefined &&
    a.reviewedUpTo === b.reviewedUpTo &&
    sameList(a.wrongExercises, b.wrongExercises) &&
    sameList(a.notDone, b.notDone)
  );
}

/**
 * Gives the students with the reviews still in the outbox put over what the
 * server sent, so the screens show what the teacher marked, sent or not.
 * @param {Student[]} students - From the server or the copy on the phone.
 * @param {Outbox} outbox - The reviews waiting to be sent.
 * @returns {Student[]} New students; the ones without a waiting review are the same objects.
 */
export function applyOutbox(students, outbox) {
  return students.map((student) => {
    const review = outbox[student.id];
    if (!review) return student;
    return { ...student, progress: { ...student.progress, ...review } };
  });
}
