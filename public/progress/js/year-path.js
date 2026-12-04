/**
 * Numbers that partialGrade needs, from counts of mastered classes (ADR 0032).
 * Mastered classes are never lost (ADR 0020), so each count is a subtraction.
 * @param {{ masteredAtStart: number, masteredNow: number, yearEndPosition: number }} input
 *   masteredAtStart: classes mastered when the student was enrolled this year.
 *   masteredNow: classes mastered now.
 *   yearEndPosition: position of the last class of the current year.
 * @returns {{ finished: number, pathLength: number }}
 */
export function yearPath({ masteredAtStart, masteredNow, yearEndPosition }) {
  return {
    finished: masteredNow - masteredAtStart,
    pathLength: yearEndPosition - masteredAtStart,
  };
}
