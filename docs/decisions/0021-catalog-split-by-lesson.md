# 0021. Catalog split by lesson

- **Date:** 2026-12-02
- **Status:** proposed

## Context

The lesson catalog has one file per grade (`public/js/catalog/grade-7.js`,
`grade-8.js`, `grade-9.js`). Each file holds the units, the lessons and, per
class, its short name, objective, book page and book exercises. Compressed,
each file weighs 12–15 KB. Only about 2.7 KB of that is names and counts. The
rest is class detail.

The path screen ("Camino de Ana") groups classes in `lesson-block`s. Only the
current lesson is open. Done lessons are closed and open only if the parent
taps them. Coming-soon lessons never open. Practice questions, worked examples
and illustrations will be added per class, so the detail will grow much more
than the names.

We want to work one lesson at a time, and a basic phone should download only
what it shows.

## Decision

Split the catalog in two levels, matching the `lesson-block`:

- **`public/js/catalog/grade-N.js`:** only units and lessons, with their titles
  and how many classes each lesson has. Loaded with the path screen.
- **`public/js/lessons/grade-N/unit-U-lesson-L.js`:** everything inside one
  `lesson-block`. That covers its classes (id, number, short name), objective,
  book page, book exercises and, later, practice questions, worked examples and
  the illustration each one uses. Loaded when that lesson is shown: the current
  lesson right away, a done lesson only when the parent opens it.

Help belongs to one class and walks through that class's exercises, in order,
one exercise per screen. Each exercise carries its own help: the skill it
trains, a worked example, the key idea and its practice questions. That way,
when a child gets one exercise wrong, the family sees only the help for that
exercise.

The "8 of 8 classes mastered" label needs no lesson file. The total comes from
the catalog and the mastered count from the child's progress.

The "What to do now" list (ADR 0019) shows the oldest pending task. It may
belong to an earlier lesson (for example, a class to fix in Lesson 1 while the
child is on Lesson 2). In that case the screen also loads that lesson's file.

The service worker caches every lesson file once loaded, so a lesson already
seen works offline.

## Alternatives considered

- **Keep one file per grade:** the phone would download every class's detail,
  and later every practice question, just to draw the path.
- **Catalog with every class name, detail per lesson:** smaller than today, but
  the path only shows class names for the open lesson, so the names of the
  other lessons are wasted bytes.
- **Separate files for book exercises and for practice:** more files to keep in
  step. One file per lesson means a class lives in exactly one place.

## Consequences

- A phone downloads a small catalog plus one or two lesson files instead of a
  whole grade.
- Each lesson can be written, reviewed and tested on its own.
- Opening a done lesson without internet works only if it was loaded before.
  That is the usual case, because every done lesson was once the current one.
- The screen needs a loading state while a lesson file arrives.
- `public/js/lessons/grade-N/index.js` lists the lesson files of a grade with
  their unit and lesson numbers, so screens import one list instead of each
  file. A new lesson file is added there once.
- 52 lesson files across three grades (19 + 16 + 17). Worth revisiting if that number
  becomes hard to manage.
