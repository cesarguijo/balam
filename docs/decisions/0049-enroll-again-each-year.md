# 0049. Students enroll again each school year

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Each year families come to enroll, and only then is it known who stays, in which grade and section. Some students leave for a year and come back: in Balam in 7.º in 2027, in another school in 2028, back in 9.º in 2029. For them "next grade" and "the class where they stopped" may both be wrong.

Other conditions:

- A student's group is repeated in `students`, `progress` and `families`. If it is not cleared, last year's 7-1 families read the new 7-1's notices.
- Enrolling a returning student as new would lose their progress and make a duplicate (ADR 0040).
- New enrollments may start before last year is closed.

## Decision

1. **The action is called "Matricular"**, not "Promover": it is the same for a student who moves up, repeats or comes back. The admin searches the student, sees the last enrollment ("7-1 · 2027") and taps "Matricular".
2. **One short form** (none if the student is already enrolled in that school year and not withdrawn: saving again would restart their year), with suggestions the admin can change:
   - **Grade and section:** the next grade, if the last enrollment was the year before. After a longer absence, the admin chooses.
   - **Date:** today.
   - **First math class:** the one where the student stopped: the first class the teacher has not fully reviewed (`reviewedUpTo`), not the one after the last mastered in a quiz. Quizzes come days after the review, so using them would repeat reviewed classes. Only special cases change it, and only forward.
3. **Saving reuses the same student**, in one transaction:
   - `students` and `progress`: new `groupId`, `enrolledOn`, and `withdrawnOn: null`. `students` also gets `schoolYear` (e.g. `2028`).
   - `progress`: `yearStartMastered` = length of `masteredClasses`.
   - `families`, if there is one: the child's grade and group, and `groupIds`.
4. **A later first class counts the earlier ones as already known.** They are added to `masteredClasses` before counting `yearStartMastered`, `reviewedUpTo` moves to the end of the class before, and their wrong items are cleared. They give no points and are not asked in quizzes.
5. **A script closes the year** after the last report. For every student whose `enrolledOn` is not after `SCHOOL_YEAR.lastDay`, it sets `groupId` to `null` and keeps the old one in `students.lastGroupId`. It takes their groups out of `families.groupIds` and empties `pushIds`. Nothing else is deleted. Students already enrolled for the new year are skipped, and running it twice changes nothing.
6. **A student with no group is "Sin matrícula":** only the admin's search shows them. Their family can still log in and practice, but gets no notices.
7. **Phones start the year clean.** The first time an app opens on or after the new `startDate`, it reads its account again, and the teacher's app downloads its groups from zero. Unsent work is kept.

### Worked examples

| Student                                     | Suggested              | The admin                                 |
| ------------------------------------------- | ---------------------- | ----------------------------------------- |
| Luis, 7-1 in 2027, reviewed up to class 58  | 8-1, class 59 of 7.º   | accepts                                   |
| Ana, 7-1 in 2027, back in 2029              | no grade, class 59 of 7.º | chooses 9-1, and class 1 of 9.º        |
| Pedro, 7-1 in 2027, does not come           | —                      | does nothing                              |

Ana's 7.º and 8.º classes count as known. Her path for the year is the 125 classes of 9.º, so her grade is fair.

## Alternatives considered

- **Move whole groups up when the year ends** (first version of this ADR): the sections are not known yet, those who do not come back must be marked one by one, and it does not cover those who return.
- **A new student record each year:** loses the progress and repeats personal data.
- **Close the year from a screen:** it is done once a year, and emptying `pushIds` needs the Admin SDK.

## Consequences

- One form covers moving up, repeating and returning. It costs a few reads and three writes per student.
- A student nobody enrolls disappears from the lists, with nothing to do.
- The rules need two more cases for admins: in `progress`, the fields above; in `families`, changing `children` and `groupIds` without adding or removing children. An admin can also read one family by its id (not list them): the transaction needs it.
- The apps must use `families.groupIds`, not the children's groups, for notices and notifications: a sibling may not be enrolled yet.
- The families' attendance screen must show only absences since `startDate`.
- Last year's reports can no longer be seen by group after closing, so they must be printed first. SACE keeps the official record.
- Families get no push notifications until they open Balam again.
- The known classes look the same as classes mastered in a quiz.
- **8.º and 9.º math must be ready first:** today the apps load only 7.º.
- A new student from another school who enters 8.º or 9.º needs the same "first class" question. It can be added to "Inscribir" later.
