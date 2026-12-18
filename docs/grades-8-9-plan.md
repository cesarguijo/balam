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

## Step 3: each app loads only its grades ✅

Families: `loadChildPath(child, progress)` (uses `earliestOpenClass` + `familyGradesToLoad`). Teachers: `loadGroupLessons(groupId, students)` (uses `teacherGroupGradesToLoad`). Positions in the whole path with `offset` (`pathStart`). `reviewedCount` compares the grade too. Titles come from the catalog of each grade (`loadUnits`), so `UNITS_7` left `path.js` and `lesson-block.js`.

## Step 3b: what step 3 found (before February)

- ✅ **Admin** loads the grades on screen. Grades and personality: `groupGradesToLoad` (the group's grade plus the grades of its students' markers); the year's end is the group's grade, not 7. Re-enroll: `reEnrollGradesToLoad` (from the marker's grade to the grade after the last group).
- ✅ **Positions when a grade is not complete.** 7.º has lesson files for 82 of its 115 classes. Positions now come from the id (`pathPositionOf`, `classesUpTo`) and the known classes of a re-enrollment from the counts (`classIdsBeforeClass`), never from the place in the loaded list.
- ✅ **Grades (notas) in 8.º and 9.º**: `cleanReviewedClasses` now counts path positions (`pathPositionOf`, ADR 0173 point 10). Before: `cleanReviewedClasses` counts by the class number inside its grade (`g8-c005` → 5), while `yearStartMastered` counts every class of the path. A pupil who comes from 7.º would get a wrong homework half. Fix the pure logic with tests.
- ✅ **New pupil enrolled straight into 8.º or 9.º**: earlier classes are written as mastered and reviewed (ADR 0173 point 9). Before: `enroll.js` saves `yearStartMastered: 0` and nothing known, so the mastery half divides by 233 or 358 classes. ADR 0049 says the earlier classes count as known: decide how (Opus).
- ✅ **Teacher with a pupil behind** (in 8-1, still on 7.º): the group screens load the grade before only in that case (`teacherGroupGradesToLoad`, ADR 0173 point 12).
- ✅ **Homework of earlier years**: `yearStartReviewed` (ADR 0173 point 11). Needs `firebase deploy` of the rules.

## Step 4: grade 8 lessons (February 2027)

Order for each topic: research → pure logic with tests → Stitch design if there is a new screen (wait for the teacher's confirmation) → screen.

- Unit 1 complete (`g8-c001` to `g8-c010`), plus `g8-c011` and `g8-c012`.
- ✅ `g8-c001` and `g8-c002` (pure logic in `public/progress/js/polynomials.js`).
- ✅ `g8-c003` and `g8-c004` (pure logic in `public/progress/js/polynomial-sums.js`).

## Step 5: grade 9 lessons (February 2027)

- `g9-c001` to `g9-c012`.

## Step 6: monthly release

Publish before each month starts, the classes the Programación anual gives for that month.

## Done by the teacher, not by Claude

- Test on a real phone, also without internet.
- `firebase deploy`.
