# 0036. Offline cache: saved copy first, fresh copy for next time

- **Date:** 2026-12-04
- **Status:** accepted (the "no update button" part changed by 0037)

## Context

The teacher uses Balam Docentes every day in the classroom, where the signal
often fails. ADR 0012 planned a manifest and a service worker for each app,
but neither app kept any file on the phone: without internet the app did not
open. Reviews already wait in an outbox (ADR 0028), but the screens
themselves need the app's files.

The project has no build step (ADR 0001), so there is no tool that writes the
list of files to precache. A list kept by hand breaks silently when a file is
added and forgotten.

## Decision

Each service worker saves every app file it serves (our own origin and the
Firebase CDN at `www.gstatic.com`) and answers with the **saved copy first**,
while it asks the network for a **fresh copy for next time** ("stale while
revalidate"). Firestore and login requests are never saved. Only the start
page (`./` and `./index.html`) is saved at install time. The shared code lives
in `public/js/offline-cache.js`; the teachers' app uses it first.

Hosting sends the code files (`html`, `js`, `css`, `json`) with
`Cache-Control: no-cache` (`firebase.json`). By default the browser keeps
them for one hour without asking, so an installed app, which has no reload
button, showed an old version after a deploy. With `no-cache` the browser
asks "did it change?" every time; an unchanged file costs a short 304
answer. Fonts and images keep the default. There is no "update app" button:
closing and opening the app is enough, and the family has one less decision.

## Alternatives considered

- **Precache a hand-written list of files:** works offline from the first
  visit, but someone must remember to update the list and bump a version on
  every change.
- **Cache first with a version name:** saves the most Hosting transfer, but a
  forgotten version bump leaves the phone on an old app forever.
- **Network first, cache as backup:** always fresh, but slow with poor signal,
  which is the usual case.

## Consequences

- No list and no version to maintain: a new file is saved the first time the
  app asks for it.
- After a `firebase deploy`, the phone shows the new version on the **second**
  opening, not the first. For a moment it can mix old and new files; opening
  again fixes it.
- A file is saved only after one visit with internet. The teachers' router
  imports every screen at start, so one online visit is enough.
- Every opening with internet still asks Hosting for the files. With one
  teacher this costs little. Revisit before using it in the families' app,
  where many phones would multiply the transfer.
- The app opens offline, but screens that read Firestore still need internet
  for new data.

## Update (families' app)

The families' app now uses the same cache (`families/sw.js`, cache
`balam-families`), the step this ADR asked to revisit. Many phones multiply
the Hosting transfer, so the families' cache is worth watching in the
Firebase console; if it costs too much, revisit this decision.
