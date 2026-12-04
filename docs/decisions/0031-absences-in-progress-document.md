# 0031. Absences in the progress document

- **Date:** 2026-12-04
- **Status:** accepted

## Context

The teacher takes attendance at the start of each class, on a phone. Families
want to know when their child missed class. Two things mattered:

- **Few taps in class.** Almost everyone comes, so the teacher should only
  touch the students who are absent.
- **Few reads in Firebase.** Each family and each group would read attendance
  every school day, so a new collection would add many reads.

The teacher chose:

- **Only one mark: absent.** No "late" and no "excused".
- **No notification.** The family sees the absences when it opens the
  attendance section, so it does not silence the app (ADR 0015).

## Decision

Each student's progress document (`progress/{childId}`, ADR 0024) gets a list
with the dates the student missed class:

```js
// progress/{childId}
{
  absences: ['2026-12-02', '2026-12-04'], // days the student missed class
  updatedAt: Timestamp,
}
```

- **Everyone starts as present.** Taking attendance writes only the documents
  of the absent students: `arrayUnion(today)`. Present students cost no
  writes.
- **A mistake is undone** by removing that date: `arrayRemove(today)`.
- **The date is a `YYYY-MM-DD` text** in the school's local time, the same
  format as the school calendar (ADR 0025). It is easy to read and to compare.
- **Every write sets `updatedAt`** (ADR 0030), so "Actualizar lista" brings
  the absences to the other phones like any other change.
- **A new rule** lets the teacher change only `absences` and `updatedAt`, and
  only for the students of the teacher's groups.
- **Today's absent students** are the ones whose `absences` has today's date.
  The progress list uses them so the teacher does not call them
  (`callOrder`).

## Alternatives considered

- **One document per group and day** (`attendance/{groupId}_{date}` with the
  absent ids): one write per class, but each family would read one document
  per school day, and it would see the ids of the other students.
- **One document per absence** (`absences/{id}`): clear, but the family needs
  a new query and pays one read per absence, and the teacher's phone needs a
  new sync.
- **Marks for late and excused:** the teacher does not need them now (YAGNI).
  They can be added later as other lists in the same document.

## Consequences

- **Seeing absences is free for families:** they already read this document
  for the progress.
- **The teacher's phone needs no new sync:** the absences arrive with the
  progress documents (ADR 0030).
- **The list grows all year,** but only with absences: a few short dates per
  student, far from the 1 MiB limit of a document.
- **The document now holds progress and attendance.** Its name says
  "progress"; we accept it because a second document per student would double
  the family's reads.
- **Revisit** if the school asks for late or excused marks, or for a report
  of the whole group by day.
