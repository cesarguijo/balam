# 0018. Student progress is counted in classes of the teacher's guide

- **Date:** 2026-11-29
- **Status:** proposed

## Context

Students work through the math book at their own pace. Families need to know where their child is, what comes next, and how many classes are left (in the year, the tercer ciclo, the month and the week). The teacher needs to know who to review first and how to group students for the weekly progress test.

The Guía del Docente (7.º, 8.º, 9.º, 2018) already splits each grade into units → lessons → numbered classes (7.º: 7 units, 115 classes) and has an annual plan with classes per week. That index is the same every year.

## Decision

1. **The unit of progress is the class** as numbered in the Guía del Docente.
2. **The book index lives in the code**, not in Firestore. It holds only titles and numbers, never the book's exercises.
3. **A class goes through these states:** pending → done (marked by the family) → correct, or → to fix (back to the family) → correct. **Only correct classes count as progress.** The family's mark is a notice; the teacher can review any class, marked or not.
4. **The teacher reviews the students who are most behind first.**
5. **The weekly progress test (every Monday) groups students by lesson:** the last lesson whose classes are all correct.
6. **The expected pace follows the guide's annual plan strictly.** Each year the teacher enters only the start date; the year closes in October. The app counts weeks from the start date and follows the guide's week sequence. Being behind, on time or ahead are all valid results.
7. **The family screen shows one status line first** ("on time" / "N classes behind" / "ahead") and the next class. The counts for year, ciclo, month and week go on a second screen.
8. **Both apps show "Progress" instead of "Grades".** The `#/grades` section becomes `#/progress` (label "Avance") in the family and teacher apps, so the focus is on learning, not on pass or fail. "Grade" as school year (7.º, 8.º, 9.º) keeps its name.

## Alternatives considered

- **Count exercises instead of classes:** too many small numbers, and families don't know the book that way.
- **Keep the index in Firestore:** it never changes, so every read would be a wasted cost.
- **Student or family marks progress alone:** faster, but families would see numbers that may not be real.
- **Group the test by unit:** fewer groups, but within one unit two students can be 20 classes apart.
- **Teacher's own weekly calendar, or entering every holiday week:** more control, but more work every year. The guide's plan already includes holidays and test weeks.

## Consequences

- Zero Firestore reads for the index; only per-student class states are stored.
- The expected class for a date is a pure function of (start date, today, guide plan), easy to test.
- Moving holidays (Semana Santa) can shift the expected class by about a week. We accept this to keep setup to one date per year.
- The guide's weekly table must be transcribed by hand for each grade (pdftotext does not read it cleanly).
- Revisit if the school stops using the 2018 books, or if a single start date proves too imprecise.
