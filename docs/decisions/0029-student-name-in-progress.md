# 0029. A copy of the student's name in the progress document

- **Date:** 2026-12-04
- **Status:** accepted

## Context

The teacher's progress screen (ADR 0028) lists the students of a group. It
reads the whole group with one query on `progress/*` (ADR 0024), one read per
student. But the progress document has no name: the name lives in
`families/{uid}`, inside `children`, and the rules do not let the teacher read
families.

Firestore charges per document read, so the list should come from one query.

## Decision

`progress/{childId}` keeps a copy of the child's name in `name`. The scripts
write it together with the family (`scripts/create-family.js`,
`scripts/seed-emulator.js`), so both copies are born the same. Neither app can
change it: the family rule only lets `markedUpTo` change, and the teacher rule
only `reviewedUpTo` and `wrongExercises` (ADR 0028).

## Alternatives considered

- **Let the teacher read `families`:** the name in one place, but about twice
  the reads (one per family on top of one per student), a harder rule (it
  cannot loop over `children`), and the teacher would see the family's
  username and the siblings in other groups.
- **One document per group with its student list (`groups/7-1`):** about the
  same reads, and an official class list, but it is a copy of the name too,
  and one more document to keep up to date when a student enrolls.

## Consequences

- Opening a group costs one read per student, with the names included.
- The teacher sees only the student's name, not the family's data.
- The name lives in two places. Fixing a typo means running
  `create-family.js` again, which writes both.
- The families' app does not use `name` from this document: `toProgress`
  leaves it out.
- Revisit if students are enrolled from an app instead of the script, or if
  there are many teachers: then a group document (the second alternative)
  may be worth it.
