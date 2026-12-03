# Work plan: the path and practice

Build **one lesson end to end** first (7th grade, Unit 1, Lesson 1), then grow
to the rest of 7th, 8th and 9th grade. Building one lesson shows which data and
illustrations the screens really need, so the later review of the other grades
knows what to look for.

| #   | Stage                                                                                                                                                                                                                    | Done when                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ✅ **Close the design.** Export the Figma tokens and add the Style Dictionary transform for colors with alpha (TODO in `sd.config.mjs`).                                                                                 | `npm run tokens` writes `tokens.css` with no `[object Object]`.                                                                                   |
| 2   | ✅ **Data for one lesson.** Split the catalog (ADR 0021): `catalog/grade-7.js` with units and lessons, `lessons/grade-7/unit-1-lesson-1.js` with its classes. List what each screen needs and compare with the book PDF. | The lesson file has everything the path, help and practice screens need for its 8 classes, and every item in `public/review/checks.json` is `ok`. |
| 3   | ✅ **Pure logic with tests.** Class state, oldest pending task (ADR 0019), weekly quiz rules (ADR 0020), lesson-block state.                                                                                             | `npm test` passes.                                                                                                                                |
| 4   | ✅ **Components in code.** `status-label`, `class-marker`, `path-row`, `lesson-block`, `progress-bar`.                                                                                                                   | The path screen works with test data at 320 px.                                                                                                   |
| 5   | ✅ **Help and practice screens.** `exercise-block`, `answer-option`, `callout`, worked example, `illustration` (clock).                                                                                                     | The "Movimiento y tiempo" practice works with test data.                                                                                          |
| 6   | ✅ **Firebase adapter.** Read progress with few reads (`getDoc`/`getDocs`, `limit()`, cache).                                                                                                                               | The screens show real data.                                                                                                                       |
| 7   | **Real phone and deploy.** Before families use it, set `startDate` in `public/js/school-year.js` back to `'2027-02-08'` (it is `'2026-11-23'` for testing) and deploy again.                                                                                                                                                                                               | The first lesson is in families' hands.                                                                                                           |
| 8   | **Grow.** Fill the lesson files and list the illustrations, one unit at a time, from 7th to 9th grade.                                                                                                                   | All 52 lessons are ready.                                                                                                                         |

Mark a stage with ✅ when it is done. The next stage is the first one without it.

**Lesson review.** `npm run review` opens a page that shows each class next to
the book. Every item you check (objective, exercise, example, idea, question) is
saved in `public/review/checks.json` as `ok` or `wrong`. Look there to see what
is still `wrong` or not checked yet.

## Ideas for later

- ~~**Question templates.**~~ Decided in ADR 0022 (practice from templates,
  mistakes retried at the end).
- **Summary: "needs help with" and "recent activity".** The Figma summary
  shows the parts of an exercise the child got wrong and a history ("Clase 3
  revisada · ayer"). The progress document keeps neither, so the summary
  shows only the current class and the task to do now. Add them when the
  teacher app can record the wrong parts, and only if the extra reads pay
  off.
  The same data would let "Cómo ayudar" list the parts to fix (b and d);
  today it sends the family to the marks in the notebook.
- **Phones keep old files after a deploy.** Firebase Hosting sends
  `Cache-Control: max-age=3600`, so for up to an hour a phone keeps the old
  JS (seen with `school-year.js`), and it may mix old and new modules. Fix:
  add `headers` in `firebase.json` with `no-cache` for `**/*.@(html|js|css)`
  (the browser asks each time and gets a cheap `304` if nothing changed).
  When the service worker starts caching the static files, give the cache a
  version name and show "new version, reload" when it changes.
