/**
 * @file Pure logic of the "order and presentation" tags (ADR 0046). While
 * reviewing homework the teacher can tag a class B, MB or S. Tapping the tag
 * the class already has takes it off.
 */

/** The three tags, from the lowest to the highest. */
export const ORDER_TAGS = ['B', 'MB', 'S'];

/**
 * Gives the tag a class has after the teacher taps a button.
 * @param {string | null} current - The tag the class has now, or `null`.
 * @param {string} tapped - The button the teacher tapped.
 * @returns {string | null} `null` when the tapped tag was already set.
 */
export function nextTag(current, tapped) {
  return current === tapped ? null : tapped;
}

/**
 * The id of a tag in the phone's database. One tag per student and class, so
 * tagging again replaces the old one, and importing a backup never doubles it.
 * @param {string} studentId
 * @param {string} classId
 * @returns {string}
 */
export function tagId(studentId, classId) {
  return `${studentId}:${classId}`;
}
