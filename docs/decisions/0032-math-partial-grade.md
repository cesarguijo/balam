# 0032. The math grade of each partial comes from cumulative progress

- **Date:** 2026-12-04
- **Status:** accepted; points 4 and 6 amended by ADR 0045

## Context

The school year has 4 partials. Each partial is worth 100 points and all weigh the same. A class is passed with a sum of 280 points or more, so a student can pass even after failing one partial. For subjects other than math the teacher just types the grade.

The grades are written by hand on a paper report card (boleta). Once a partial is written, it cannot change, and no partial can go above 100.

In math, each student goes at their own pace (ADR 0018). A student who is behind in the first partial and catches up during the second one should see that effort in the report card. If each partial only measured its own classes, the time spent catching up would lower the next partials, and a student who ends the year knowing almost everything could still fail.

For legal reasons the teacher does not fail anyone: every student moves to the next school year. A student who did not finish the classes of a year continues next year from the class where they stopped.

## Decision

1. **Grade and progress are two different things.** The grade is the number for the report card. A class counts as finished when it is **mastered**: the student remembered it in a weekly quiz (ADR 0020). Mastered classes are never lost and the catalog is one ordered list, so after the last class of 7.º comes the first of 8.º.
2. **Each student has a path for the year:** the classes left from earlier years plus all the classes of the current year.
3. **The path is split into 4 equal parts**, one per partial. The classes expected by partial _k_ are `round(path × k / 4)`.
4. **The grade of a partial is cumulative:** classes finished since the start of the path ÷ classes expected by that partial × 100, rounded to the nearest whole number and never above 100. The teacher reads it when filling the report card; the app does not store it.
5. **Everyone moves to the next year.** The 4 partials are the regular grades. A student below 280 takes a recovery exam, which is a fifth grade on the report card. It only covers the classes still missing. Classes the student masters in it move their progress forward; it never decides whether they pass. The recovery grade is always 70 if the student shows up, so the teacher types it by hand, as in other subjects; the app does not calculate it.
6. **Families can see the grades** of their child, next to the progress.
7. **Two new fields in the student's progress document:**
   - `masteredClasses` (list of class ids): written by the teacher when grading the weekly quiz.
   - `yearStartMastered` (number): how many classes were mastered at enrollment, written by the enrollment script.

   Mastered classes are not in order (a failed class comes back in the next quiz), so the grade counts them instead of looking for the last one. With counts, everything is a subtraction:
   - path = classes up to the end of the current grade − `yearStartMastered`
   - finished = `masteredClasses.length` − `yearStartMastered`

### Worked example

Luis finished 7.º up to class 58, so 57 classes of 7.º are left (59–115). 8.º has 118 classes, so his path in 8.º is 57 + 118 = 175 classes.

| Partial | Expected (cumulative) | Finished | Grade |
| ------- | --------------------- | -------- | ----- |
| 1       | 44                    | 35       | 80    |
| 2       | 88                    | 70       | 80    |
| 3       | 131                   | 105      | 80    |
| 4       | 175                   | 140      | 80    |
| **Sum** |                       |          | 320   |

Luis passes 8.º with 320. He finished all of 7.º and 83 classes of 8.º, so he starts 9.º with 35 classes left instead of 57.

## Alternatives considered

- **Each partial measures only its own classes:** catching up on an earlier partial does not count anywhere, because the earlier grade is already written on paper and the next one cannot go above 100.
- **Recalculate earlier partials:** the report card is filled by hand and cannot change.
- **Count only the classes of the current year in 8.º:** a student finishing 7.º classes would get very low grades for months while working well.
- **Fail students who do not reach 280:** not allowed for legal reasons.

## Consequences

- One pure function gives the grade from three numbers: classes finished, path length and partial number. Easy to test.
- No extra Firestore reads: the grade comes from the progress document, which the app already reads. The document grows by one list of class ids (at most a few hundred short strings).
- The grade measures each student against their own path, not against the group. The report card does not show how far behind a student is; the progress screen does.
- A grade can also go down: a student who stops practicing gets a lower cumulative grade.
- A student who is behind must work faster than the group (Luis: 175 classes instead of 118). If they cannot, the classes left can grow every year. Revisit if many students end a year with more classes left than they started with.
- The grade depends on the teacher's weekly quiz, not on the family's mark, so marking lessons without doing them does not raise it.
- The enrollment script starts `yearStartMastered` at 0. Moving a student to the next year (copying `masteredClasses.length` into `yearStartMastered`) still needs a script.
- The rules let only a teacher of the student's group write `masteredClasses`, and only add to it: a class is never taken away and never saved twice, because the grade counts the list. No app writes `yearStartMastered`. If the teacher marks a class by mistake, the app cannot undo it; a script (Admin SDK, which skips the rules) fixes it.
