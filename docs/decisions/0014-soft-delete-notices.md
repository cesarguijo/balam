# 0014. Mark notices as deleted instead of erasing them

- **Date:** 2026-11-29
- **Status:** accepted

## Context

Each phone keeps a copy of the recent notices and only asks the server for
the ones whose `updatedAt` is newer than the newest one in its copy. This
saves Firestore reads, but an erased document is never returned by that
query: the families' phones would keep showing a notice the teacher deleted.

## Decision

Deleting a notice sets `deleted: true` and a new `updatedAt` on the document
instead of erasing it. The next "what changed?" download brings the mark, and
the screens leave out deleted notices with `withoutDeleted`. The Firestore
rules forbid erasing notices.

The phone's copy keeps deleted notices too. If it dropped them, the newest
`updatedAt` in the copy would go back in time and every visit would download
the same deleted notice again. They leave the copy with the normal cutoff
(`RECENT_DAYS`), like any other old notice.

## Alternatives considered

- **Download every recent notice on every visit:** simple, but spends one
  read per notice every time, which is what the incremental sync avoids.
- **A separate `deletions` collection:** one more query on every visit and
  one more place to keep in sync, for the same result.
- **Drop deleted notices from the phone's copy:** the copy would be smaller,
  but the same deletion would be downloaded again on every visit.

## Consequences

- Families stop seeing a deleted notice on their next visit with internet,
  at the cost of one read.
- Deleted notices stay in Firestore. Each one is small and none is ever read
  again after every phone has synced it. If they ever add up, a scheduled
  Cloud Function can erase the ones older than `RECENT_DAYS`, when no phone
  needs them anymore.
- Every new read of notices must use `withoutDeleted` (or `mergeNotices`
  plus `withoutDeleted`) before showing them.
