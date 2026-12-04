# 0018. Student progress is counted in classes of the teacher's guide

- **Date:** 2026-11-29
- **Status:** proposed

## Context

Students work through the math book at their own pace, and they may go ahead of the class. Families need to know where their child is, what comes next, and how far they are from the rest of the group. Many parents don't feel sure about math, so they need guidance to help at home without having to teach.

The Guía del Docente (2018) splits each grade into units → lessons → numbered classes (7.º: 115, 8.º: 118, 9.º: 125). Its annual plan uses 4 classes per week (out of 5 real ones, because one is usually lost) and leaves weeks without classes for holidays and tests. The index is the same every year.

## Decision

1. **The unit of progress is the class** as numbered in the Guía del Docente.
2. **The lessons live in one JSON file per grade**, not in Firestore. Each lesson has `id` (for example `g7-c042`), `title` and `bookPage`. A lesson may also have a **guided practice**; practices are added little by little.
3. **The family advances alone.** With a practice, the parent reads a worked example with the child, then asks similar questions with answer options. A wrong answer shows a short explanation and a new question. After a set number of correct answers the lesson is done. Without a practice, the app shows the book page and a "We finished it" button.
4. **Firestore stores only the last finished lesson** (`lastLessonDone` in the child's document). Its position in the catalog gives everything else. Lessons are in one ordered list, so after the last class of 7.º comes the first of 8.º.
5. **Homework is separate.** It does not change the family's progress and the teacher does not review lessons. The teacher stores the last lesson with checked homework (`lastLessonChecked` in the child's document), so families can see that homework is being reviewed. Security rules let the family change only `lastLessonDone` and the teacher only `lastLessonChecked`.
6. **The expected class is calculated from a calendar.** Each year the teacher sets `startDate` and `offWeeks` (planned holidays and test weeks) in a JSON file. Every finished week adds 4 classes, except off weeks, which add 0. The result never goes above the classes of the grade. Unplanned school closures are not off weeks: students keep working at home.
7. **The family screen shows one status line first** ("on time" / "N classes behind" / "N classes ahead"), then "Class 42 of 115" and the next lesson.
8. **Both apps show "Progress" instead of "Grades".** The `#/grades` section becomes `#/progress` (label "Avance") in the family and teacher apps, so the focus is on learning, not on pass or fail. "Grade" as school year (7.º, 8.º, 9.º) keeps its name.

## Alternatives considered

- **Count exercises instead of classes:** too many small numbers, and families don't know the book that way.
- **Keep the lessons in Firestore:** they never change, so every read would be a wasted cost.
- **The teacher reviews each lesson:** numbers would be more reliable, but it needs a review screen and extra states, and progress would wait for the teacher's time.
- **Store a list of finished lessons:** it grows every week; lessons go in order, so one id is enough.
- **Copy the guide's week-by-week table:** exact, but holidays like Semana Santa move every year. Marking off weeks by date is simpler.
- **Count 5 classes per week:** every lost class (the normal case) would show families a false "behind".
- **Keep the calendar in Firestore:** only useful if it changed often, and closures don't change it.

## Consequences

- Zero Firestore reads for lessons and calendar; one write each time a lesson is finished.
- The logic is a few pure functions, easy to test: `nextLesson`, `expectedLesson`, the difference for the status line, and the practice flow.
- The app works from day one with only titles and pages; each new practice improves it without changing code.
- The weeks after tests have 3 classes in the guide, so by the end of the year the expected class can be about 3 ahead of the guide. We accept this to keep one simple rule.
- Lesson ids must never change once published, or `lastLessonDone` would point to a lesson that doesn't exist.
- Families can mark lessons done without really doing them. Revisit if the numbers stop matching what the teacher sees in class.
