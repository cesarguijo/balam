# 0024. Task progress: one small document per student

- **Date:** 2026-12-03
- **Status:** accepted; the progress fields were replaced by 0028 (one
  document per student and its rules for reading stay)

## Context

ADR 0019 left open where to save the state of each child's tasks. The family
app needs, per child, the oldest pending task, the counters ("1 task pending ·
1 not reviewed") and the state of each class on the path.

Saving one record per class would grow all year (115 classes in 7th grade) and
would cost reads on every visit. Firestore charges per document read, and the
free plan has a daily limit. Firebase should keep only what the family needs
now; everything else should be calculated.

Two facts make this possible:

- **Tasks are done in order.** The app always shows the oldest pending task
  (ADR 0019), so the classes the family marked form one block starting at
  class 1.
- **Which classes are due comes from the date.** `expectedLesson` (in
  `public/js/lessons.js`) gives how many classes the group should have
  finished by today.

## Decision

Each student has **one document** with one number and two short lists:

```js
{
  markedUpTo: 4,              // the family marked classes 1 to 4
  notReviewed: ['g7-c004'],   // marked, waiting for the teacher
  needsFixing: ['g7-c002'],   // the teacher asked to fix it
}
```

The state of each class is calculated by a pure function:

| State            | How it is known                                      |
| ---------------- | ---------------------------------------------------- |
| `needsFixing`    | It is in `needsFixing`.                              |
| `notReviewed`    | It is in `notReviewed`.                              |
| `reviewed`       | It is up to `markedUpTo` and in neither list.        |
| `pending`        | It is after `markedUpTo` and up to `expectedLesson`. |
| no task (future) | It is after `expectedLesson` and after `markedUpTo`. |

Each event of ADR 0020 changes the document like this:

- **familyMarkedDone** on a pending class: `markedUpTo` goes up by one and the
  class enters `notReviewed`.
- **familyMarkedDone** on a class that needs fixing: it leaves `needsFixing`
  and enters `notReviewed`.
- **teacherApproved:** the class leaves `notReviewed`.
- **teacherAskedFix:** the class leaves `notReviewed` and enters
  `needsFixing`.

## Alternatives considered

- **One record per class with its state:** easy to read, but it grows all
  year and keeps history the family does not need.
- **Saving pending tasks:** they change every day with the calendar, so the
  app would have to write them daily. The date already tells which classes
  are due.
- **Saving only on the phone:** the teacher app could not mark tasks as
  reviewed, and the data would be lost with the phone.

## Consequences

- The document does not grow: the lists empty when the teacher reviews or the
  family fixes a task. Showing the path costs one read per child.
- **Mastered** (ADR 0020) is not in this document. It comes from the weekly
  quiz, which is the teacher's data; the family does not need it for today's
  task. Until it is decided, the path shows those classes as reviewed. Revisit
  when the teacher's quiz screen is built.
- It depends on tasks being done in order. If the app ever lets the family
  choose a task out of order, `markedUpTo` is no longer enough.

## Where it lives in Firestore (stage 6)

The document lives in its own collection, `progress/{childId}`, with two extra
fields for the security rules:

```js
// progress/{childId}
{
  groupId: '7-1',             // the teacher reads the whole group at once
  familyUids: ['abc123'],     // the families that can read it
  markedUpTo: 4,
  notReviewed: ['g7-c004'],
  needsFixing: ['g7-c002'],
}
```

- **A family** can read it if its `uid` is in `familyUids`. One read per
  child, saved on the phone.
- **A teacher** can read it if `groupId` is one of their groups. The teacher
  app reads a whole group with one query: `where('groupId', '==', id)` with
  `limit()`.
- **A family** can update it only as `markDone` does: one class more in
  `notReviewed`, and either `markedUpTo` up by one or one class out of
  `needsFixing`. It cannot jump classes or change `groupId`/`familyUids`.
  The teacher's writes are decided with the review screen.

**Alternative considered:** saving it inside the family,
`families/{uid}/progress/{childId}`. The family rule is simpler, but the
teacher would need a collection group query over every family to see one
group, with its own index and harder rules.

Writing (family marks a task, teacher reviews it) is decided when those
screens are built.
