# Plan: lessons by grade (ADR 0173)

Work plan for [ADR 0173](decisions/0173-grades-8-and-9-one-path-loaded-by-grade.md).
One step at a time. ✅ = done.

Read the file of each step in the order listed. Tests are in `tests/`.

## Step 1: prepare the code ✅

| File                                                                          | What it does                                 |
| ----------------------------------------------------------------------------- | -------------------------------------------- |
| [public/js/lessons/grades-to-load.js](../public/js/lessons/grades-to-load.js) | Pure: which grades each app loads            |
| [public/js/lessons/load-lessons.js](../public/js/lessons/load-lessons.js)     | `loadLessons(grades)`, loads with `import()` |
| [public/progress/js/year-end.js](../public/progress/js/year-end.js)           | Classes per grade and where each year ends   |

## Step 2: connect the screens to `loadLessons` ✅

Replace the direct imports of `grade-7` with `loadLessons` or `loadClasses`. `review.js` and `lesson-block.js` only read the catalog, so they did not change.

Pending for step 3: the screens ask for `[7]`, most of them once when the file loads.

- [public/families/js/family-grades.js](../public/families/js/family-grades.js) ✅
- [public/families/screens/path/path.js](../public/families/screens/path/path.js) ✅
- [public/families/screens/practice/practice.js](../public/families/screens/practice/practice.js) ✅
- [public/families/screens/progress/progress.js](../public/families/screens/progress/progress.js) ✅
- [public/families/screens/guide/guide.js](../public/families/screens/guide/guide.js) ✅
- [public/families/js/child-task.js](../public/families/js/child-task.js) ✅
- [public/teachers/js/grade-classes.js](../public/teachers/js/grade-classes.js) ✅
- [public/admin/screens/grades/grades.js](../public/admin/screens/grades/grades.js) ✅
- [public/admin/screens/personality/personality.js](../public/admin/screens/personality/personality.js) ✅
- [public/admin/screens/re-enroll/re-enroll.js](../public/admin/screens/re-enroll/re-enroll.js) ✅
- [public/review/review.js](../public/review/review.js) ✅
- [public/components/lesson-block/lesson-block.js](../public/components/lesson-block/lesson-block.js) ✅

## Step 3: each app loads only its grades

Use `familyGradesToLoad` (families) and `teacherGradesToLoad` (teachers) before showing the path.

## Step 4: grade 8 lessons (February 2027)

Order for each topic: research → pure logic with tests → Stitch design if there is a new screen (wait for the teacher's confirmation) → screen.

- Unit 1 complete (`g8-c001` to `g8-c010`), plus `g8-c011` and `g8-c012`.

## Step 5: grade 9 lessons (February 2027)

- `g9-c001` to `g9-c012`.

## Step 6: monthly release

Publish before each month starts, the classes the Programación anual gives for that month.

## Done by the teacher, not by Claude

- Test on a real phone, also without internet.
- `firebase deploy`.
