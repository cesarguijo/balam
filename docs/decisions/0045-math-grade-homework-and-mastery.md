# 0045. The math grade is half homework, half mastery

- **Date:** 2026-12-06
- **Status:** accepted (amends ADR 0032, points 4 and 6)

## Context

The school's evaluation policy splits each grade in two: 50 points for doing the homework and 50 for knowing the topic. ADR 0032 gave the whole grade from mastered classes only, so a student who did every homework well but had not passed the weekly quizzes yet got a low grade.

Families saw the grade of the current partial (ADR 0032, point 6). When a new partial starts, more classes are expected, so the number drops all at once (for example from 100 to 50). Families find this confusing. A number may go up; it must not go down.

## Decision

_Point 3 changed by ADR 0055: families also see the open partial, "so far"._

1. **Two halves, same path.** The path and the classes expected by each partial stay as in ADR 0032. Each half is `finished ÷ expected × 50`, never above 50 and rounded to a whole number. The grade is the sum of the two rounded halves, so the breakdown always adds up.
   - **Homework:** classes reviewed by the teacher **with nothing wrong**. A class with a wrong item does not count until the student fixes it and the teacher reviews it again; otherwise students would not care about quality.
   - **Mastery:** classes mastered in a weekly quiz, as before.
2. **Homework comes from data the app already has.** A class is reviewed when the teacher's marker (`reviewedUpTo`, ADR 0028) has passed all its points; it is wrong while one of its points is in `wrongExercises` (ADR 0027). Classes are counted by their number, so classes whose exercises are not loaded yet also count. Finished homework this year = clean reviewed classes − `yearStartMastered`, never below 0. No new field, no extra read.
3. **Families see only finished partials**, each with its breakdown, e.g. "Parcial 1: 75 (tarea 45 · dominio 30)". A partial is finished when its exam week has ended (`currentPartial`); the 4th, which has no exam week, when the school year's last day has passed. While the first partial is open, they see "La nota se publica al terminar el parcial."
4. **The teacher** still sees the current partial live, with the breakdown, to fill the report card.
5. **Balam Admin's math suggestion** (ADR 0044) uses the same function.

### Worked example

By partial 1 Luis should have finished 30 classes. The teacher reviewed 27 of them with nothing wrong, and he mastered 18.

| Half      | Calculation  | Points |
| --------- | ------------ | ------ |
| Homework  | 27 ÷ 30 × 50 | 45     |
| Mastery   | 18 ÷ 30 × 50 | 30     |
| **Grade** |              | **75** |

With ADR 0032 alone he would have 60 (18 ÷ 30).

## Why a finished partial only goes up

The expected classes of a partial never change, and both counts only grow: wrong items are written when the teacher reviews a class, so a class reviewed clean does not become wrong later, and mastered classes are never lost. The only way down is the teacher removing a class marked by mistake (ADR 0035), which fixes an error.

## Alternatives considered

- **Count a reviewed class even with wrong items:** students would hand in homework without caring if it is right.
- **Freeze each partial's grade when it closes:** more writes and a "close partial" step; not needed, since the grade of a finished partial only goes up, and going up is acceptable.
- **Keep showing the current partial to families:** the number drops when a new partial starts.
- **A new `reviewedClasses` list in the progress document:** the marker and `wrongExercises` already tell it.

## Consequences

- One pure function gives both halves; the teacher, families and Balam Admin all use it.
- A finished partial's grade in the app may end up higher than the one on the paper report card, if the student kept working. The report card is written once and does not change.
- Clean reviewed classes from an earlier year that were not mastered count as homework this year: the homework is done; what is missing is the mastery.
- Classes are counted by their number, which matches the position in the catalog only in 7.º. Revisit when 8.º is added (as for `yearEndPosition`).
- Families no longer see a grade during the first partial.
