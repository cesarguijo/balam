# 0030. The teacher's group lists download only what changed

- **Date:** 2026-12-04
- **Status:** accepted

## Context

The teacher's progress list keeps each group on the phone (ADR 0028). The
first version of "Actualizar lista" read every student of every group again:
with two groups of about 22, that is 44 reads to learn that maybe one family
marked a class. Firestore charges per document read.

The notices already solve this (ADR 0014): the phone asks only for the
documents whose `updatedAt` is newer than the newest one it has, and a
deleted notice is marked instead of erased, so the next download brings the
deletion too.

## Decision

Each progress document gets three dates, all set by the server:

```js
// progress/{childId}
{
  createdAt: Timestamp,      // when the student was enrolled
  updatedAt: Timestamp,      // every write: the family's mark, the teacher's review
  deletedAt: null,           // a Timestamp when the student is taken out
}
```

- **Every write sets `updatedAt`** to the server's time. The rules check it
  (`request.time`), so a phone cannot set an old date and hide a change.
- **The copy of a group** on the teacher's phone keeps its students and
  `syncedUpTo`, the newest `updatedAt` it has downloaded.
- **"Actualizar lista"** asks for `groupId == id`, `updatedAt > syncedUpTo`,
  ordered by `updatedAt`, in pages of 60 (`startAfter`). A changed student
  replaces the old one; one with `deletedAt` leaves the copy (`mergeChanges`).
- **The first time** a group has no copy, the same query with
  `syncedUpTo = 0` downloads the whole group.
- **Only the button downloads changes**, as the teacher chose: opening the
  list costs no reads. The families' new marks arrive when the teacher taps
  "Actualizar lista".
- **A student taken out is not written any more**: the rules refuse writes
  to a document with `deletedAt`.
- `deletedAt` (a date) instead of the notices' `deleted: true`: it also says
  when, which helps to check a problem later. The notices may move to it.

## Alternatives considered

- **Read the whole group again on refresh:** simple, but one read per
  student every time.
- **Download changes when the list opens, like the notices:** always fresh,
  but at least one read per group each time the list opens; the teacher
  preferred to decide when.
- **`deleted: true` like the notices:** the same pattern everywhere, but it
  does not say when.

## Consequences

- A refresh with nothing new costs one read per group (Firestore counts a
  query with no results as one read), plus one per student that changed.
- One more composite index: `progress` by `groupId` and `updatedAt`.
- The scripts must set the three dates when they create a student
  (`create-family.js` and the seed do).
- **Moving a student to another group** must not just change `groupId`: the
  old group's teachers would never download it again, because it no longer
  matches their query. Until a script for it exists, the way is to set
  `deletedAt` on the old document and enroll the student again in the new
  group.
- Documents without `updatedAt` (the emulator's old data) are not
  downloaded: run `npm run seed` again.
