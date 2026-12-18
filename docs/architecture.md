# Architecture

How Balam's files connect. The ADRs in `decisions/` explain **why**; this
page shows **what talks to what**. Update it when a flow changes.

## The layers

Every data flow goes through the same four layers. Each one only knows the
one below it.

```mermaid
flowchart TD
  S[Screen<br/>public/screens/name/] --> L[App logic<br/>public/js/name.js]
  L --> A[Adapter<br/>public/js/firebase/name-adapter.js]
  A --> F[(Server<br/>Firebase today, PHP tomorrow)]
```

- **Screen**: draws. Never imports Firebase.
- **App logic**: the rules (dates, the copy on the phone). It is the same
  with Firebase or PHP.
- **Adapter**: only talks to the server and turns its errors into the app's
  errors. Moving to PHP means writing a new adapter with the same functions
  (ADR 0008).
- **Pure files** (`family.js`, `notice.js`, `list-state.js`, `tabs.js`):
  check and transform data. Any layer can use them; they are tested in Node.

## Offline files (service worker)

`teachers/sw.js` asks `js/offline-cache.js` whether a request is an app file
(`isCacheable`). If it is, `savedThenFresh` answers with the copy on the phone
and saves a fresh one for next time. Firestore and login always go to the
network (ADR 0036). `families/sw.js` uses the same cache, `balam-families`,
and `admin/sw.js` too, `balam-admin`. Balam Admin opens without internet,
but only to show the login's "no internet" message (ADR 0038).

After a deploy, `<balam-update-banner>` (both apps) compares the stamp in
`/version.txt` it is running (`readVersion(false)`) with the server's
(`readVersion(true)`, which `teachers/sw.js` lets through to the network).
If `isNewVersion` says yes, the banner offers "Actualizar" (`updateApp`
deletes the saved files and reloads). The deploy writes the stamp
(ADR 0037).

## Session (the family)

```mermaid
flowchart TD
  Login[screens/login/login.js] -- "logIn()" --> Session[js/session.js]
  Notices[screens/notices/notices.js] -- "getSession()" --> Session
  Session -- "saves / reads the copy" --> LS[(localStorage<br/>key: family)]
  Session --> Adapter[js/firebase/session-adapter.js]
  Adapter --> Auth[(Firebase Auth + Firestore<br/>families/uid)]
  Session -. "toFamily()" .-> Family[js/family.js]
  Adapter -. "toFamily()" .-> Family
```

Screens never pass the family to each other: they all ask `getSession()`.
That way a screen works the same whether the parent just logged in or opened
the app the next day.

## Notices

```mermaid
flowchart TD
  Screen[screens/notices/notices.js] -- "getRecentNotices(groupId)" --> Notices[js/notices.js]
  Screen -. "getListState()" .-> State[screens/notices/list-state.js]
  Screen -. "getNoticeTabs()" .-> Tabs[screens/notices/tabs.js]
  Notices -. "getCutoffDate()" .-> Notice[js/notice.js]
  Notices -- "getNoticesUpdatedSince(groupIds, since)" --> Adapter[js/firebase/notices-adapter.js]
  Adapter -. "toNotice()" .-> Notice
  Adapter --> Firestore[(Firestore<br/>notices)]
```

The screen gets the groups from the session and asks for the notices of
all of them in one query. `getRecentNotices` keeps a copy on the phone and
only downloads the notices whose `updatedAt` is newer than the newest one in
the copy (`newestUpdate`), then joins them with `mergeNotices`. With no
internet it returns the copy with `offline: true`.

Deleting a notice does not erase it: it is marked `deleted: true` with a new
`updatedAt`, so the next download brings the deletion to every phone. The
copy keeps the mark; `withoutDeleted` hides it from the screens (ADR 0014).

The groups come from the account saved on the phone. If they changed on the
server, Firestore refuses the whole query (`not-allowed`), so the screens use
`getRecentNoticesRetrying`: it reads the account again with the session's
`refresh` and tries once more.

## Lessons by grade (ADR 0173)

- `public/js/lessons/grades-to-load.js` (pure) says which grades each app
  needs: a family, from the grade of the child's current class to the grade of
  the group; a teacher, the grades of their groups.
- `public/js/lessons/load-lessons.js` is the door: `loadLessons(grades)`
  downloads each grade with `import()` and returns its lessons in teaching
  order; `loadClasses(grades)` returns their classes as one list. The screens
  get the lessons only through this door. Only 7th grade has lesson files.
  Each lesson brings its titles from the grade's catalog (`loadUnits`).
- No screen loads lessons when its file opens. Families: each screen calls
  `loadChildPath(child, progress)` (`families/js/child-task.js`) and passes
  the result to `buildTasks`, `findLearn`, `markClassDone`… Teachers: each
  screen reads the group and then calls `loadGroupLessons(groupId, students)`
  (`teachers/js/grade-classes.js`), which adds the earlier grades only if a
  student is still there.
- The progress counts **positions in the whole path** (`markedUpTo`,
  `expected`): 8th grade starts at 116. A class's position comes from its id
  (`pathPositionOf`), never from its place in the loaded list, so a grade
  that is not complete leaves no wrong count.
- `public/progress/js/year-end.js` has the classes of each grade and where
  each year ends.

## Progress (the path)

```mermaid
flowchart TD
  Path[families/screens/path/path.js] -- "getChildProgress(childId)" --> Progress[js/progress.js]
  Screen[families/screens/progress/progress.js] -- "getSavedProgress(childId)" --> Progress
  Path -. "classTasks()" .-> Tasks[progress/js/task-state.js]
  Path -- "listenBubbles()<br/>tap on a class (ADR 0057)" --> Bubble[families/screens/path/bubble.js]
  Path -. "bubbleKind()" .-> Learn[families/js/learn.js]
  Screen -. "currentPartial(), studentGrade()" .-> Grade[progress/js/current-partial.js<br/>progress/js/student-grade.js]
  Tasks -. "classPoints(), reviewedCount()" .-> Review[progress/js/review-state.js]
  Progress -. "markDone()" .-> Tasks
  Progress -- "getProgressData(childId)<br/>saveMarkedUpTo(childId, n)" --> Adapter[js/firebase/progress-adapter.js]
  Progress -. "toProgress()" .-> Convert[progress/js/to-progress.js]
  Adapter --> Firestore[(Firestore<br/>progress/childId)]
```

Each child has one document (ADR 0024) with two marks (ADR 0028): the
family's `markedUpTo` (a class number, only to find the next task) and the
teacher's `reviewedUpTo` (the last item reviewed in class) with the wrong
items in `wrongExercises` and the classes not done in `notDone` (ADR 0078).
`classTasks` turns them into a state per class:
not done, to fix, reviewed, not reviewed, in progress or pending. Each app writes only
its own fields.

The "Avance" tab is the path (`#/path`, ADR 0055) and costs one read per
child. Coming back to it from an inner screen (`#/path?child=<id>`) uses the
copy on the phone, with no read. Tapping the lesson's banner opens the progress
screen (`#/progress?child=<id>`): the course bar, the grade of each finished
partial and of the open one so far (ADR 0055) and what the teacher asked to fix. The banner's book opens the
guide (`#/guide?child=<id>`), which needs no data. The progress and the practice
screens use the copy with `getSavedProgress`, so they cost no read. `getChildProgress` saves a copy
on the phone; with no internet it returns the copy with `offline: true`. The
attendance tab (`#/attendance`) reads the same document with
`getChildProgress` and shows its `absences` (ADR 0031) newest first, with
`absenceDays` (`families/js/absences.js`); it costs one read, like the
path. The document is created empty by `scripts/create-family.js`: the rules refuse a
missing document, because there is no `familyUids` to check. Logging out
erases the copy.

Every class on the path, except the future ones, and each class to fix in the
progress screen open the task screen (`#/task?child=<id>&class=<id>`; without `class`, the
oldest pending task). It shows one exercise at a time (ADR 0054): the first
time it goes to its practice (`#/practice`), which comes back with `step=do`
and costs no read. The pure `families/js/learn.js` decides which exercise is
next; `progress/js/practice.js`, the questions (on a number line,
`progress/js/number-line.js` says where the point goes, ADR 0064; drawing one, `progress/js/draw-line.js` makes
the line straight, ADR 0065). What was practiced and done is
saved only on the phone (`families/js/saved-steps.js`), and so are the mistakes,
which put the most missed exercise first in a review (ADR 0063; the route keeps
that order in `order`).

"Ya lo hizo" (`families/screens/task/mark-done.js`) is shown only on the oldest
pending task (`canMarkDone`). On the last exercise it reads the progress again,
`markDone` moves `markedUpTo` to that class, and the adapter saves it (one
read, one write). Without internet it fails right away with a message. The
other classes open just to review them (ADR 0050), and a class to fix shows
what to fix: the teacher checks it in class.

## Teacher's progress (review in class)

```mermaid
flowchart TD
  Screen[teachers/screens/progress/] -- "getGroup(groupId)<br/>saveReview(childId, review)" --> Logic[teachers/js/teacher-progress.js]
  Screen -. "classTasks(), callOrder(), reviewUpTo()…" .-> Pure[progress/js/task-state.js<br/>progress/js/review-state.js]
  Logic -. "toStudent()" .-> Student[teachers/js/to-student.js]
  Logic -. "addToOutbox(), removeSent(), applyOutbox()" .-> Outbox[teachers/js/outbox.js]
  Logic -- "saves the copy and the outbox" --> LS[(localStorage<br/>teacher-groups, teacher-outbox)]
  Logic -- "getGroupProgressData(groupId)<br/>saveReviewData(childId, review)" --> Adapter[js/firebase/progress-adapter.js]
  Adapter --> Firestore[(Firestore<br/>progress/childId)]
```

`getGroup` gives a group from the copy on the phone, like the notices. It
reads the server (one read per student, with the copied `name`, ADR 0029)
only when there is no copy yet. "Actualizar lista" in the ⋮ menu
(`refreshGroups`) downloads only the documents whose `updatedAt` is newer
than the copy's `syncedUpTo`, and `mergeChanges` replaces them or takes out
the ones with `deletedAt` (ADR 0030). `saveReview` never waits for the
internet: it puts the review in the outbox and in the copy, then tries
`sendOutbox`. Each review leaves the outbox only when the server saves it; a
newer review of the same student replaces the older one. `teachers/app.js`
sends the outbox when the app opens and on the `online` event. Logging out
erases the copies but keeps the outbox, so no review is lost (ADR 0028).

The review screen also shows three buttons per class (B, MB, S) for order and
presentation (ADR 0046). `nextTag()` in `teachers/js/order-tags.js` decides the
new tag; `js/personality-store.js` saves it in the phone's IndexedDB
(`balam-personality`). It never goes through the outbox or Firebase.

Balam Admin reads the same database. In the student search, "Anotaciones"
opens `admin/screens/notes/`, where the admin writes notes (`newNote()` in
`admin/js/notes.js`). The backup screen has two more buttons: one file with
all tags and notes (`admin/js/personality-backup.js`). Importing adds only
what the phone lacks (`onlyMissing()`); it never deletes or replaces.

In the same place, "Retirar" opens `admin/screens/withdraw/` (ADR 0048).
`suggestLastDay()` in `admin/js/withdraw.js` suggests the last day attended;
the admin confirms it and `saveWithdrawal()` sets `withdrawnOn` in
`students` and `progress`. The student stays in every list of names with
`withdrawnLabel()`; reports count only students who pass `isActive()`.
The monthly report is different: `monthReport()` in
`admin/js/attendance-report.js` receives the withdrawn students too and uses
`enrolledOn` and `withdrawnOn` to know in which months and days they count.

There too, "Matricular" opens `admin/screens/re-enroll/` (ADR 0049).
`readReEnroll()` reads `students` and `progress` (two reads); if
`isEnrolled()` says the student is already in that year, there is no form.
Otherwise
`suggestGroup()` and `firstClassChoices()` in `admin/js/re-enroll.js` fill
the form and `checkPlacement()` checks it. `reEnroll()` saves `students`,
`progress` and the family in one transaction. For now the screen passes only
the 7.º classes.

Once a year, after the last report, `scripts/close-year.js` closes the school
year (ADR 0049); `scripts/close-year-plan.js` decides what changes. The apps
must handle students without a group before it is run for real.

To close a partial, "Cerrar parcial: personalidad" opens
`admin/screens/personality/`. It reads the tags and notes from the phone, the
progress of the group (absences and the homework half of the math grade) with
`readMathProgress()`, and `suggestTraits()` in `admin/js/personality.js` turns
them into five suggestions per student. The admin confirms or changes them and
`savePersonality()` writes `personality.{studentId}.p{partial}` in
`grades/{groupId}_{year}` (ADR 0046).

The honor roll ("Cuadro de honor") opens `admin/screens/honor-roll/`. The admin
picks a group and a partial; `honorRoll()` in `admin/js/partial-reports.js`
averages every grade from partial 1 up to that partial and keeps the students
with 91 or more. One read of `grades/{groupId}_{year}`, nothing saved (ADR 0047).

The failing list ("Lista de reprobados") opens `admin/screens/failing-list/`.
`failingList()` in the same file averages each subject from partial 1 up to the
chosen partial and lists the students with a subject below 70, most failing
subjects first. Same single read, nothing saved (ADR 0047).

### Weekly quiz

```mermaid
flowchart LR
  Screen[teachers/screens/quiz/] -- "getGroup(groupId)<br/>saveQuiz(childId, result)" --> Logic[teachers/js/teacher-progress.js]
  Screen -. "studentQuiz(), ungradedCount(), quizResult()" .-> Pure[teachers/js/quiz-grading.js]
  Pure -. "quizClasses()" .-> Weekly[progress/js/weekly-quiz.js]
  Logic -- "saveQuizResult(childId, quiz)" --> Adapter[js/firebase/progress-adapter.js]
```

"Quiz semanal" in the ⋮ menu of the progress list opens
`#/progress/quiz?group=7-1` over the list (ADR 0034). One student at a
time, in name order; the arrows go to the previous or next one. Each quiz
class (`studentQuiz`) has "Correcta" and "Por repasar"; "Guardar" works
when `ungradedCount` is 0. `saveQuiz` puts the result in its own outbox and
in the copy, marks the student as quizzed today (`teacher-quiz-done`) and
tries `sendOutbox`, which sends reviews, then quizzes, then taps. Without
internet, the next student shows "Ana: guardado en el celular".

### Attendance

```mermaid
flowchart TD
  Screen[teachers/screens/attendance/] -- "getGroup(groupId)<br/>saveAttendance(childId, absent)" --> Logic[teachers/js/teacher-progress.js]
  Screen -. "absentIds()" .-> Pure[teachers/js/attendance.js]
  Logic -. "queueAttendance(), removeSentAttendance(), applyAttendance()" .-> Pure
  Logic -- "saves the copy and the outbox" --> LS[(localStorage<br/>teacher-groups, teacher-attendance-outbox)]
  Logic -- "saveAbsent(childId, day)<br/>savePresent(childId, day)" --> Adapter[js/firebase/progress-adapter.js]
  Adapter --> Firestore[(Firestore<br/>progress/childId: absences)]
```

The attendance screen (`#/attendance?group=7-1`) reuses the group tabs of
the progress list (`drawTabs`) and draws one switch per student: on means
absent today (ADR 0031). It works like the reviews: `saveAttendance` puts
the tap in its own outbox and in the copy, then tries `sendOutbox`, which
sends the reviews first and then the taps. A tap says how the student must
end up (`absent: true/false`), not "switch it", so applying it twice does
no harm. `getGroup` lays the taps still in the outbox over the copy, so an
"Actualizar lista" before they are sent does not hide them. A copy saved
before ADR 0031 has students without `absences`: they count as present.
`pendingCount` counts reviews and taps. Logging out keeps this outbox too.

### Partial grades

```mermaid
flowchart TD
  Screen[teachers/screens/finals/] -- "getGroup(groupId)" --> Logic[teachers/js/teacher-progress.js]
  Screen -. "currentPartial(today, offWeeks)" .-> Partial[progress/js/current-partial.js]
  Screen -. "studentGrade(student.progress, options)" .-> Grade[progress/js/student-grade.js]
  Grade -. "yearPath(), partialGrade()" .-> Pure[progress/js/year-path.js<br/>progress/js/partial-grade.js]
```

The grades screen (`#/finals?group=7-1`) reuses the group tabs and the
carousel of attendance. It reads the same copy of the group, so the grade
costs no reads (ADR 0032). The partial is the one whose exam week has not
ended yet; after the third exam week it is the 4th. Each student's grade
comes from `masteredClasses`, `yearStartMastered` and `yearStartReviewed`,
which live inside `student.progress` (`toProgress` reads them); a copy
without them counts as 0. Students are sorted by name, like the report card.

A late student is expected less (ADR 0048): `student.progress.enrolledOn`
makes `entryPoint` lower the grade's expected classes, and makes
`expectedLesson` count only the weeks since entering. A partial that ended
before entering has no grade (`studentGrade` returns `null`).

The list (`teachers/screens/progress/`) shows one tab per group and a
carousel with one panel per group (CSS scroll snap: the browser does the
swipe; `panelIndex` marks the tab in view). Each panel has the students
sorted by `callOrder`. A row opens the review
(`#/progress/student?group=7-1&child=<id>`, `teachers/screens/review/`),
drawn from the same copy, so it costs no read. The review keeps the saved
marks (which decide the exercises on screen) and a draft the taps change
(`tapPoint` in `teachers/js/review-view.js`); "Guardar" calls `saveReview`
once and goes back to the list. `review-draw.js` only builds HTML, so the
playground page `playground/teacher-review.html` draws it with sample data.
