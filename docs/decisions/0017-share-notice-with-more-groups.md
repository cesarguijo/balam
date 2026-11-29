# 0017. Share a notice as a copy for other groups

- **Date:** 2026-11-29
- **Status:** accepted

## Context

The teacher sometimes writes a notice for one group and later wants other
groups to see it too, without typing it again.

A notice shows its date, and the phones keep it for 7 days counted from that
date. If the other groups saw the same notice, it would show the old date
(which looks false: for them it arrived today) and could disappear before
its 7 days.

## Decision

"Compartir" in the notice menu publishes a new notice with the same text for
the chosen groups, with today's date. It is created like any notice, so the
existing Cloud Function sends the push to those families.

## Alternatives considered

- **Add the groups to the same notice (`arrayUnion`):** one document and edits
  change it everywhere, but it keeps the old date and the 7 days count from
  it.
- **One date per group in the same notice:** keeps both benefits, but the
  order, the 7-day cutoff and siblings in two groups all need extra code.
- **Keep the old date with a "Compartido el…" label:** simple, but the notice
  still disappears early.

## Consequences

- No new server code: the copy uses `publishNotice` and the push on create.
- Editing or deleting the original does not change the copy; the teacher
  edits each one.
- The menu still offers "Compartir" on the original for those groups, so the
  teacher could send the same copy twice.
