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

## Progress (the path)

```mermaid
flowchart TD
  Screen[families/screens/summary/summary.js] -- "getChildProgress(childId)" --> Progress[js/progress.js]
  Path[families/screens/progress/progress.js] -- "getSavedProgress(childId)" --> Progress
  Screen -. "classTasks()" .-> Tasks[progress/js/task-state.js]
  Progress -. "markDone()" .-> Tasks
  Progress -- "getProgressData(childId)<br/>saveProgressData(childId, progress)" --> Adapter[js/firebase/progress-adapter.js]
  Progress -. "toProgress()" .-> Convert[progress/js/to-progress.js]
  Adapter --> Firestore[(Firestore<br/>progress/childId)]
```

Each child has one document (ADR 0024), so the progress tab costs one read
per child. The tab shows a summary (`#/progress`): the current class, the one
task to do now and "Ver camino". The path (`#/path?child=<id>`) and the help
screen use the copy with `getSavedProgress`, so they cost no read; the path
goes back to the summary if there is no copy. `getChildProgress` saves a copy on the phone; with no internet it
returns the copy with `offline: true`. The document is created empty by
`scripts/create-family.js`: the rules refuse a missing document, because
there is no `familyUids` to check. Logging out erases the copy.

The task in the summary and the current class on the path open the task screen
(`#/task?child=<id>`), which shows the oldest pending task. "Ana terminó
esta tarea" (`families/screens/task/mark-done.js`) is shown wherever the task or
its correction is shown: the task screen and the end of the practice. It
reads the progress again, `markDone` gives the new one, and the adapter saves
it (one read, one write); then the path shows the next task. Without
internet it fails right away with a message.
