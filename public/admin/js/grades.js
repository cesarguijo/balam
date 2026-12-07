/**
 * @file Pure logic of the grades of all subjects (ADR 0044): checks a typed
 * grade, averages the partials, and counts students by ranges. It does not
 * know Firebase or the screen.
 */

/** The nine subjects, always the same. Their names are `t('subject.<key>')`. */
export const SUBJECTS = [
  'spanish',
  'math',
  'socialStudies',
  'science',
  'english',
  'technology',
  'arts',
  'civics',
  'physicalEducation',
];

/** The four partials of the school year (ADR 0032). */
export const PARTIALS = [1, 2, 3, 4];

/**
 * The grades of one student: subject → partial → grade.
 * @typedef {Record<string, Record<string, number>>} StudentGrades
 * @example { math: { p1: 80, p2: 90 }, science: { p1: 70 } }
 */

/**
 * A range typed by the admin for a report.
 * @typedef {object} Range
 * @property {number} from - Lowest grade in the range, e.g. `70`.
 * @property {number} to - Highest grade in the range, e.g. `79`.
 * @property {string} name - e.g. `Bueno`.
 */

/**
 * Turns what the admin typed in the grade field into a grade.
 * @param {string} text - e.g. `'85'`.
 * @returns {number | null} A whole number from 0 to 100, or `null` if the text is not one.
 */
export function parseGrade(text) {
  const clean = text.trim();
  if (!/^\d{1,3}$/.test(clean)) return null;
  const grade = Number(clean);
  return grade <= 100 ? grade : null;
}

/**
 * Average of the four partials of one subject, rounded as on the report card.
 * @param {Record<string, number> | undefined} partials - e.g. `{ p1: 70, p2: 75, p3: 80, p4: 82 }`.
 * @returns {number | null} The average, or `null` if any partial is missing.
 */
export function subjectAverage(partials) {
  if (partials === undefined) return null;
  const grades = PARTIALS.map((partial) => partials[`p${partial}`]);
  if (grades.some((grade) => grade === undefined)) return null;
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return Math.round(sum / PARTIALS.length);
}

/**
 * Average of the nine subject averages of one student. Each subject average
 * is already rounded, as on the report card.
 * @param {StudentGrades | undefined} grades
 * @returns {number | null} The average, or `null` if any subject has a missing partial.
 */
export function finalAverage(grades) {
  if (grades === undefined) return null;
  const averages = SUBJECTS.map((subject) => subjectAverage(grades[subject]));
  if (averages.some((average) => average === null)) return null;
  const sum = averages.reduce((total, average) => total + (average ?? 0), 0);
  return Math.round(sum / SUBJECTS.length);
}

/**
 * Reads the ranges the admin typed, one per line.
 * @param {string} text - e.g. `'0-69 Insuficiente\n70-79 Bueno'`.
 * @returns {Range[] | null} The ranges sorted from lowest, or `null` if a line is wrong or two ranges overlap.
 * @example parseRanges('0-69 Bajo\n70-100 Alto')
 */
export function parseRanges(text) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');
  if (lines.length === 0) return null;
  /** @type {Range[]} */
  const ranges = [];
  for (const line of lines) {
    const match = /^(\d{1,3})\s*-\s*(\d{1,3})\s+(.+)$/.exec(line);
    if (match === null) return null;
    const from = Number(match[1]);
    const to = Number(match[2]);
    if (from > to || to > 100) return null;
    ranges.push({ from, to, name: match[3].trim() });
  }
  ranges.sort((a, b) => a.from - b.from);
  for (let index = 1; index < ranges.length; index += 1) {
    if (ranges[index].from <= ranges[index - 1].to) return null;
  }
  return ranges;
}

/**
 * Counts how many averages fall in each range.
 * @param {(number | null)[]} averages - One per student; `null` means grades are missing.
 * @param {Range[]} ranges - Already checked with `parseRanges`.
 * @returns {{ counts: number[], noRange: number, missing: number }}
 *   counts: students in each range, in the same order as `ranges`.
 *   noRange: students whose average is in no range.
 *   missing: students left out because a grade is missing.
 */
export function countByRanges(averages, ranges) {
  const counts = ranges.map(() => 0);
  let noRange = 0;
  let missing = 0;
  for (const average of averages) {
    if (average === null) {
      missing += 1;
      continue;
    }
    const index = ranges.findIndex(
      (range) => average >= range.from && average <= range.to,
    );
    if (index === -1) noRange += 1;
    else counts[index] += 1;
  }
  return { counts, noRange, missing };
}

/**
 * Percentage of the group inside one range: the length of its bar.
 * @param {number} count - Students in the range.
 * @param {number} total - Students in the group.
 * @returns {number} From 0 to 100.
 */
export function rangeShare(count, total) {
  return total === 0 ? 0 : (count / total) * 100;
}

/**
 * Which color a range takes, by its place from lowest to highest.
 * @param {number} index - Place of the range, starting at 0.
 * @param {number} total - How many ranges there are.
 * @returns {'low' | 'middle' | 'high'}
 */
export function rangeTone(index, total) {
  if (index === total - 1) return 'high';
  return index === 0 ? 'low' : 'middle';
}
