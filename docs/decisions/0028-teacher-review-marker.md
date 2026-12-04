# 0028. Teacher review: a marker up to the last reviewed item

- **Date:** 2026-12-04
- **Status:** accepted; replaces the progress fields of 0024

## Context

The teacher reviews in class, on a phone. After taking attendance, students
open their book where they left off and work. The teacher calls first the
student who is most behind, explains with the worked example, checks the
notebook and marks what is right and what is wrong. Then the teacher calls
each student again to see how far they got.

What the teacher said shaped the model:

- **"Done" and "reviewed" are different marks.** The family's mark only helps
  the family find the next task. The teacher's mark is the real progress, and
  the teacher may review a class the family never marked.
- **Class and home are one path.** What is not finished in class is finished
  at home.
- **The teacher reviews exercises and items, not classes.** A class can be
  half reviewed ("in progress"). That state is only needed until the class is
  reviewed.
- **Students follow the book order** and fix corrections first. The teacher may
  review three exercises and only the first one is wrong, so a class to fix can
  sit behind the class the student is on.
- **Whom to call:** the most classes behind first, then the most items to fix.
- The teacher sometimes closes the app, and the classroom internet may drop.
  Nothing may be lost.

The lists of ADR 0024 (`notReviewed`, `needsFixing`) work by class, so they
cannot say "half reviewed".

## Decision

The teacher's progress is **a marker**: the id of the last item reviewed.
Students work in book order, so everything up to the marker is reviewed.
The wrong items keep their list (ADR 0026, 0027).

```js
// progress/{childId}
{
  groupId: '7-1',
  familyUids: ['abc123'],
  markedUpTo: 4,                     // family: done up to class 4
  reviewedUpTo: 'g7-c005-e3-b',      // teacher: reviewed up to here
  wrongExercises: ['g7-c003-e1-b'],  // teacher: what is wrong
}
```

**Review points.** Each class gives its points in book order: one per item
(`g7-c003-e1-b`), one per exercise without items (`g7-c003-e2`), or the class
itself when its exercises are not in the lesson files yet (`g7-c005`). The
marker is one of these ids, or `null` when nothing is reviewed.

**The state of each class** is calculated (`review-state.js`):

| State         | How it is known                                       |
| ------------- | ----------------------------------------------------- |
| `needsFixing` | Some of its points are in `wrongExercises`.           |
| `reviewed`    | All its points are up to the marker.                  |
| `inProgress`  | Some of its points are up to the marker, not all.     |
| `notReviewed` | None reviewed, and the family marked it.              |
| `pending`     | None reviewed or marked, and it is due by the date.   |

**Marking, in one screen per student.** At the top, the items to fix; below,
the next exercises, each item with its answer key. The teacher:

- taps **the last item the student did**: everything up to it is reviewed and
  right;
- taps an item to mark it **wrong** (if it is after the marker, the marker
  moves to it first);
- taps a wrong item to mark it **fixed**: it leaves the list;
- saves once per student: one write.

Moving the marker back (to undo a wrong tap) drops the wrong items after it.

**Whom to call.** Only the students present. Sorted by classes behind (the
date's expected class minus the classes fully reviewed, counting those to
fix), then by items to fix, then by name. Who was already seen today is
kept only on the phone and does not change the order.

**Without internet.** Each save first goes to an outbox in `localStorage`,
by student: `{ "child-1": { reviewedUpTo, wrongExercises } }`. A newer save
of the same student replaces the older one, because it already contains it.
The outbox is sent when the app opens and when the internet comes back, and
each student leaves it only when the server confirms. The screen shows how
many changes are waiting. The group list is kept on the phone too and is
the normal source, like the notices: the server is read when there is no
copy, or when the teacher taps "Actualizar lista" in the menu (decided
2026-12-04, so a class costs no reads). This lives in the logic layer, not in Firestore's own
cache, so it works the same with another server (ADR 0008).

**Who writes what.** The family only writes `markedUpTo`; the teacher only
writes `reviewedUpTo` and `wrongExercises`. Writes that arrive late never
overwrite the other's fields. The family's mark only moves forward, and it
may jump classes the teacher already reviewed in class.

**Corrections are information for the family** (decided 2026-12-04). The
family sees "Lo que hay que corregir" first in the summary, with the items
to fix, but it has no button to clear them: the teacher marks them fixed in
class. The family's current task is the first class that is pending or in
progress, so a correction never blocks the next class.

**Lesson content.** Each exercise gets `answers`, one short answer per item,
and optionally `steps`, hidden behind "Ver paso a paso". The answers come from
the Guía del Docente, starting with lesson 1 of 7th grade.

## Alternatives considered

- **Keep `notReviewed` and `needsFixing` by class (ADR 0024):** they cannot
  say "half reviewed", and the teacher's review would depend on the family's
  mark.
- **A list of reviewed items:** grows all year. The book order makes one id
  enough.
- **Firestore's offline cache for the writes:** it also survives closing the
  app, but it is tied to Firebase, and a write the rules reject fails
  silently. Our own outbox can be tested in Node and shown on screen.
- **One tap per item:** slower; most items are right, so the teacher only taps
  where the student stopped and what is wrong.
- **One screen per exercise:** more taps and more back and forth; one list
  with "requires fixing" labels is faster.

## Consequences

- The document stays small: one number, one id and a short list.
  "In progress" needs no cleanup: the marker moves on.
- `notReviewed` and `needsFixing` disappear; they are calculated. The family's
  `classTasks`, `markDone`, `toProgress`, the rules, the rule tests and the
  seed data must change. There is no real data yet, so no migration.
- The family rule becomes simpler: only `markedUpTo`, only forward.
- The "Ana corrigió la tarea" button disappears; the task and the practice
  of a class to fix say that the teacher checks it in class.
- Lesson ids, exercise numbers and the number of items must never change once
  published, or the marker and the wrong items would point to the wrong place.
  Adding exercises to a class that only had the class point moves that class
  from one point to many; a marker on the class id still means "whole class
  reviewed".
- It depends on the book order. If students ever work out of order, one marker
  is not enough.
- Answer keys are new content work per lesson.
- Mastered (ADR 0020) is still out of this document.
- The 1025 px two-pane layout (ADR 0013) is secondary: this screen is designed
  for phones first.
