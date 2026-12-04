# 0033. Weekly quiz marker

- **Date:** 2026-12-04
- **Status:** accepted

## Context

ADR 0020 says a class goes into the weekly quiz when it was reviewed **at
least 7 days before**. The progress document does not keep a date per class:
the teacher's review is one marker, `reviewedUpTo` (ADR 0028). Without a
date, the app cannot tell which classes are ready for the quiz.

## Decision

On the day of each quiz the app saves the student's `reviewedUpTo` as
`lastQuizReviewedUpTo`, in the same write as the mastered classes
(`saveQuizResult`).

The next quiz takes the classes fully reviewed by that marker that are not
mastered and have nothing to fix (`quizClasses`). With one quiz a week, those
classes were reviewed at least a week ago. A failed class is not mastered, so
it comes back by itself.

**Before the first quiz** there is no marker. The first quiz takes every
class reviewed so far (today's `reviewedUpTo`), not mastered and with
nothing to fix: the school year is already under way, and waiting a week
for a first quiz with classes makes no sense. Some of them may have been
reviewed only days before; it happens once, and a failed class comes back.

### Worked example

| Monday | `reviewedUpTo` | Quiz takes                    | Saved as `lastQuizReviewedUpTo` |
| ------ | -------------- | ----------------------------- | ------------------------------- |
| Dec 1  | class 10       | classes 1–10 (first quiz)     | class 10                        |
| Dec 8  | class 15       | classes 1–10 not mastered yet | class 15                        |

Classes 11–15 were reviewed this week, so they wait for Dec 15.

## Alternatives considered

- **A review date per class:** exact, but one more field per class, more
  rules and a write for each class the teacher reviews.
- **The list of classes of the last quiz:** it can be calculated from the
  marker and `masteredClasses`, so it adds nothing.
- **The teacher picks the classes by hand:** no new field, but the app could
  not suggest the quiz.

## Consequences

- One short field per student, saved in a write the teacher already makes.
  No extra reads.
- The first quiz of a student takes no classes: it only starts the marker.
- If a Monday has no quiz, the next one uses the older marker: fewer classes,
  but never one reviewed less than a week ago.
- The rules only check the marker is a text or `null`, not that it equals
  `reviewedUpTo`: with the offline outbox the review may reach the server
  after the quiz.
- The rule "7 days" becomes "by the last quiz". Revisit if quizzes stop
  being weekly.
