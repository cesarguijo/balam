# 0164. The review exam of unit 4

- **Date:** 2026-12-17
- **Status:** accepted

## Context

Units 1 to 3 end with exam classes on the phone (ADR 0128, 0129, 0148). Unit 4
(class 74, `g7-c074`) is the last one: the book gives the unit exercises one
class, with twelve exercises (Student's Book pp. 97–98). The plan is in
`docs/unit-4-review-plan.md`. The five gaps it found (ray, distance, congruent
segments, lines through four points, several groups) were closed first, in
classes 71 to 73 (ADR 0158, 0161, 0162, 0163).

## Decision

- One exam of ten single-choice questions, one per topic, in a new file
  `public/js/lessons/grade-7/unit-4-exercises.js`. Same rules as ADR 0129: no
  hint before answering, a mistake does not bring the question back, one line
  with the why after, no timer, a practice score out of 50.
- The numbers, points and options come from `progress/js/review-exam.js`
  (topics `rayFigure`, `endlessFigure`, `figureWithMiddle`, `shortestWay`,
  `missingPart`, `sameLength`, `wholeFromHalf`, `lineCount`, `pairsCount`,
  `groupInLine`). The first option is the right one; the others are the
  typical mistakes: a segment for a ray, a ray for a line, a line for the
  middle, the broken way that «looks» short, adding instead of subtracting,
  the right length one square off, half instead of the whole, one line per
  point, AB and BA as two lines.
- **No new drawings.** The plan expected two (three ways, segments on a
  grid). Both already existed from classes 71 and 72, so the exam reuses
  `rayNumbers`, `congruentNumbers`, `pairsNumbers` and `groupsNumbers`. One
  new generator, `inLineNumbers` (four points on one line), for question 8.
- **The exam can bring a board.** `examValues` may return a `boardFigure` and
  `optionKinds`, and `fillExamTemplate` passes them on. The screen already
  drew them. `optionKinds` turns with the options, so each way keeps its
  colour (ADR 0130: one meaning per colour).
- Questions 8 and 9 use the `loose-points` drawing, with the board's crossings
  (1 to 7) scaled to its 240 × 120 box.
- Question 10 has two options (the two groups), the only one with fewer than
  three.
- Each mistake sends the pupil to a class of the unit to review: 70, 71, 72
  or 73. Exercise 2 of the book (drawing) is not asked: it is not single
  choice, as exercise 2 of unit 1.
- The texts are in Spanish in the lesson file, as in units 1 to 3.
- To try it: pupil Tania (`practice-u4-3-1`) in `scripts/seed-emulator.js`.

## Alternatives considered

- **Two new drawings, as the plan said:** they already existed; a second copy
  would have to be kept in step with the first.
- **Three options in question 10:** a third group of three points would
  crowd the 320 px board.
- **Fixed points and lengths like the book:** practices always use templates,
  so a retry never repeats the question.

## Consequences

- Question 5 uses «AC longer than AB by 3 to 12», so BC is never tiny; PO is
  always even, so its half is a whole number.
- The exam does not ask for five points (10 lines) or other group sizes.
- Not tried on a real phone yet: the board with the ruler (question 10) and
  the three coloured ways (question 4) at 320 px.
