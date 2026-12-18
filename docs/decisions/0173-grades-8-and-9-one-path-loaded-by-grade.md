# 0173. Grades 8 and 9: one path, lessons loaded by grade, a release each month

- **Date:** 2026-12-18
- **Status:** accepted

## Context

Balam has practices only for 7.º. In February 2027 there will also be groups
of 8.º and 9.º. Some things are already decided:

- **One path for the three grades** (ADR 0018). The classes are one ordered
  list: after the last class of 7.º comes the first of 8.º. The catalog files
  (`public/js/catalog/grade-7.js`, `grade-8.js`, `grade-9.js`) already name
  the classes of the lessons (`g8-c001`, …) and count the exercise classes of
  each unit (`exerciseClasses`). Together they give the Guía's totals: 103 + 15
  = 118 in 8.º, 110 + 15 = 125 in 9.º.
- **The first class of a year is chosen when enrolling** (ADR 0049). A pupil
  can be in 8-1 and still be working on classes of 7.º. The earlier classes
  of someone who starts later count as known.

What is not decided yet:

1. **The code knows only 7.º.** Twelve files import
   `lessons/grade-7/index.js` or `catalog/grade-7.js` directly, and the
   partial grade uses the constant `GRADE_7_YEAR_END = 115`.
2. **The weight.** The lesson files of 7.º weigh 96 KB compressed. With 8.º
   and 9.º complete it would be about 300 KB, and a basic phone has to unpack
   and process all of it (about 1 MB of code). A family uses one grade, or two
   if their child is behind.
3. **How much to publish and when.** The teacher wants a release every month.
   The Programación anual of the Guía del Docente (front matter, page VIII)
   gives 4 classes a week from the second week of February, so 12 classes in
   February in each grade:
   - **8.º:** unit 1 complete (8 classes and 2 of exercises, `g8-c001` to
     `g8-c010`), unit 2 lesson 1 (`g8-c011`, 1 class) and the first class of
     lesson 2 (`g8-c012`, 1 of 14).
   - **9.º:** unit 1, lessons 1 and 2 (5 classes each) and the first two
     classes of lesson 3 (`g9-c001` to `g9-c012`).

The research for these classes is in `docs/investigacion.md`, section
"Octavo y noveno: un grado se apoya en el anterior". In short: the gaps of
the earlier grade weigh on the new one, the Guía's own diagnostic shows it
(32 % solved 5(2a + 3b)), and each topic has known typical mistakes.

## Decision

**The three grades stay one path. Each grade's lessons are a separate set of
files that the phone loads only when that grade is needed. Each month's
release publishes, before the month starts, the classes the Programación
anual puts in that month.**

1. **Same layout as 7.º.** `public/js/lessons/grade-8/` and `grade-9/`, each
   with lesson files (`unit-1-lesson-1.js`, `unit-1-exercises.js`, …) and an
   `index.js` that exports `LESSONS_8` (or `LESSONS_9`). The ids are the
   catalog's. Lesson 0 is the exercise classes of a unit (ADR 0128).
2. **One door to the lessons:** `public/js/lessons/load-lessons.js` exports
   `loadLessons(grades)`. It loads each grade's `index.js` and catalog with
   `import()` and returns their lessons in teaching order (7, 8, 9). The
   screens stop importing `grade-7/index.js` or `catalog/grade-7.js`.
3. **Which grades each app loads:**
   - **Families:** from the grade of the child's current class to the grade
     of the child's group. The grade of a class is in its id (`g7-…`). Luis,
     in 8-1 and on class 59 of 7.º, loads 7 and 8. Ana, in 9-1 and on class
     1 of 9.º, loads only 9.
   - **Teachers:** on each group screen, the grade of the group and the
     earlier ones its students are still on (point 12).
   - **Balam Admin:** the grade of the student or group on the screen.
4. **The year's end comes from the Guía, not from a constant per grade.**
   One constant with the classes of each grade, `{ 7: 115, 8: 118, 9: 125 }`
   (ADR 0018). The year of grade g ends at the sum of the grades up to g: 115,
   233, 358. It replaces `GRADE_7_YEAR_END`.
5. **Monthly releases follow the Programación anual.** February 2027:
   `g8-c001` to `g8-c012` and `g9-c001` to `g9-c012`. The next classes show
   as they do now after unit 5 of 7.º: their name from the catalog, closed. A
   pupil who finishes the published classes keeps practicing the earlier ones
   until the next release. The calendar expects 4 classes a week, so the
   expected class never passes what was published at the start of the month.
6. **What 7.º does, 8.º and 9.º do.** Templates with generated numbers,
   worked example → similar problem → less help, texts in Spanish in the
   lesson file, a review exam in the exercise classes of each unit (ADR 0129),
   and the screen checklist (ADR 0130). On top of that:
   - The first classes of each grade start with warm-ups (ADR 0052) that
     recall what they need from the grade before: signs, the distributive
     property, multiplying monomials.
   - The numbers of a template start simple and positive, then negatives and
     fractions come in (as the Guía itself asks).
   - Each typical mistake in the research table gets its own line with the
     why.
   - In the despeje, the texts say "the same to both sides", never "pass it
     to the other side".
   - **Design first with Stitch.** A screen or board that 7.º does not have
     yet is asked to Stitch first, and built only after the teacher confirms
     the design. Stitch can also review a screen that reuses 7.º. In the
     first 12 classes that means at least: the area rectangles of the Guía
     (distributive property, products, factoring) and the table of pairs
     that make an equation in two variables true.
   - The work of a month goes in this order: research → pure logic and its
     tests → Stitch → screen. So the Stitch step must start early enough for
     the release to be ready before the month begins.
7. **Loading by grade changes nothing in Firestore.** The grade is already in the group id and
   in the family document (`children[].grade`), and the class id says which
   grade it belongs to. No new field and no extra read (point 11 adds one field, for the grade).
8. **A test per grade** checks that the ids of its lesson files exist in its
   catalog, in order, with no gaps.

9. **A student enrolled straight into 8.º or 9.º** (ADR 0049) starts as if
   they had finished the grades before: every earlier class is mastered and
   reviewed, with nothing to fix. `enroll.js` writes, for 9.º,
   `masteredClasses` = `g7-c001` … `g8-c118` (233 ids, built from
   `CLASSES_PER_GRADE` with `classIdsBefore`, no lesson loaded),
   `reviewedUpTo: 'g8-c118'` and `yearStartMastered: 233`. It is the same
   thing re-enrolling does when the admin picks a later first class
   (`startYearAt`), so the grade needs no special case.
10. **The grade counts positions in the whole path.** `cleanReviewedClasses`
    counts `g8-c005` as 115 + 5 = 120 (`pathPositionOf`), not 5. Both halves
    then subtract what was known at the start: Ana, new in 9-1 with 10 clean
    classes by partial 1, gets 10 of 31 expected (125 ÷ 4), not 10 of 90.

11. **This year's homework starts where the reviews stopped.** Re-enrolling
    saves `yearStartReviewed`, the classes reviewed with nothing wrong that
    day (enrolling writes it too), and the homework half subtracts it instead
    of `yearStartMastered`. Luis finished 7.º with 115 classes reviewed and
    100 mastered: subtracting 100 gave him 15 classes of homework in 8.º
    without doing anything. A class still wrong that day is not in the number,
    so fixing it this year counts. Older documents have no field and use
    `yearStartMastered`.
12. **The teacher's group screens load the earlier grades only if a student
    is still there** (`teacherGroupGradesToLoad`), so nobody's pending
    classes are hidden. "Behind" and "ahead" compare positions in the whole
    path, as the families' app does.

### Worked example

| Pupil | Group | Current class                             | The phone loads | Path                                    |
| ----- | ----- | ----------------------------------------- | --------------- | --------------------------------------- |
| Luis  | 8-1   | `g7-c059`                                 | 7 and 8         | finishes 7.º, then `g8-c001`            |
| Ana   | 9-1   | `g9-c001` (enrolled at class 1, ADR 0049) | 9               | `g9-c001` to `g9-c012`, the rest closed |
| Sara  | 7-2   | `g7-c001`                                 | 7               | as today                                |
13. **A position comes from the class id, never from its place in the loaded
    list.** A grade may not have all its lessons yet, so the list can have a
    gap. `classTasks` uses `pathPositionOf`, and a re-enrollment counts as
    known every earlier class of the path (`classIdsBeforeClass`).

## Alternatives considered

- **Import the three grades in every screen, as 7.º is now:** the least code
  today, but each family would download and process about 300 KB of lessons
  when the grades are complete, mostly of grades their child does not use.
  The screens must change anyway, because they name 7.º.
- **Load only the grade of the group:** breaks Luis. A pupil in 8.º who is
  still behind would lose the 7.º classes they still have to do (ADR 0049).
- **A separate path per grade that starts at class 1 each year:** contradicts
  mastery (ADR 0018). A pupil behind would skip what they did not learn, and
  the research says that gap costs most in the new grade.
- **Publish whole units:** fewer releases, but some months with nothing new,
  and a long unit (unit 2 of 8.º has 20 classes) would wait more than a month.

## Consequences

- `firestore.rules` changes (point 11): deploy the rules before
  re-enrolling with the new code.
- **We gain:** a family downloads only its child's grades; 8.º and 9.º start
  in February with the classes of February; adding a month is adding lesson
  files, without touching the screens again.
- **We accept:**
  - The screens wait for `loadLessons` before showing the path. They already
    wait for Firestore, so the user sees no new step.
  - The first time a grade is needed, the phone must be online. After that
    the service worker keeps it (`savedThenFresh`).
  - Two places say the size of a grade: the constant and the catalog
    (classes with an id plus `exerciseClasses`). The test of point 8 also
    checks that they agree.
  - `docs/architecture.md` must describe the new door when this is built.
  - A new student in 9.º carries 233 class ids in `masteredClasses` (about
    3 KB in the document). Still one read; and the Firestore rules already ask
    that the list only grows and that `yearStartMastered` matches its size.
- **Revisit when:** a grade is published complete and its lessons alone pass
  about 150 KB compressed (then split them by unit), or the school changes the
  Programación anual.
