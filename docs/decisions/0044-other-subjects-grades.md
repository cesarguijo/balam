# 0044. Grades of all subjects in Balam Admin

- **Date:** 2026-12-06
- **Status:** accepted

## Context

The homeroom teacher fills the report card with the grades of every subject, not only math. On paper this is one big table per subject: the list of students and one column per partial. On a small phone a big table is easy to get wrong: a finger lands on the wrong row or column.

The school also asks for statistics: how many students have an average below 70, between 70 and 80, and so on, each range with a name. The ranges and the names change from one request to the next.

The subjects are always the same nine: Spanish, Math, Social Studies, Natural Sciences, English, Technology, Arts, Civics and Physical Education.

By school policy, families must not see these grades in the app. Math is the exception: it is the teacher's own class, and its grade is already shown to families (ADR 0032).

## Decision

1. **The subjects live in the code**, as a fixed list of keys (`spanish`, `math`, `socialStudies`, `science`, `english`, `technology`, `arts`, `civics`, `physicalEducation`). Their names come from `t('subject.<key>')`. No reads.
2. **Only Balam Admin** writes and reads these grades (ADR 0038). Families and teachers cannot read them.
3. **One grade at a time.** The admin picks the group, the subject and the partial once. Then the screen shows one student and one field (a whole number from 0 to 100), with "3 of 28" and "Next". Wrong values are rejected before saving.
4. **Math is a suggestion.** Its field comes filled with the grade calculated from progress (ADR 0032, ADR 0045); the admin can change it. What is saved is what the admin confirms.
5. **One document per group and year:** `grades/{groupId}_{year}` with `updatedAt` and `grades.{studentId}.{subject}.p1` … `p4`. Each confirmed grade is written by itself (field path), so nothing is lost if the admin stops halfway. Opening the screen or a report costs one read.
6. **Reports by ranges.** The admin types the ranges and their names each time, one per line in a single box (for example `0-69 Insuficiente`); they are not saved. Ranges must not overlap. Two reports:
   - **By subject:** each student's average of the 4 partials, counted by range. One table per subject.
   - **Final:** each student's average of the 9 subject averages, counted by range.
7. **Averages are rounded to a whole number**, as on the report card. The final average uses the rounded subject averages, as the report card does.
8. **Students with missing grades** are left out of the report and counted in a note, so the admin knows what to fill in. A student whose average falls in no range is counted as "no range".
9. The logic is pure: `subjectAverage`, `finalAverage` and `countByRanges`, with their tests.

### Worked example

Ana has 70, 75, 80 and 82 in Science: (70 + 75 + 80 + 82) ÷ 4 = 76.75 → **77**. With the ranges 0–69 "Insuficiente", 70–79 "Bueno" and 80–100 "Muy bueno", she counts in "Bueno".

## Alternatives considered

- **One document per student:** needed if families could read their own grades, but they cannot. It would cost one read per student (about 30) for each report instead of one.
- **One document per subject and partial:** 36 documents per group per year, and the final report would read them all.
- **Subjects in Firestore:** reads for a list that never changes.
- **Save the ranges:** they change from one request to the next; typing them is quicker than keeping them up to date.
- **A table on screen, like the paper:** too easy to type in the wrong row on a small phone.

## Consequences

- About 1 000 writes per group per year (28 students × 9 subjects × 4 partials), far below the free limit.
- The document stays small (about 1 000 numbers), far below 1 MB.
- The math suggestion needs the group's `progress` documents (one query, `limit(100)`, already allowed for admins by ADR 0042), so only the math screen costs those reads.
- The recovery grade (ADR 0032) is not included. Add it if the admin needs to type it here.
- If families must see these grades some day, the document per group has to be split per student, with new rules.
