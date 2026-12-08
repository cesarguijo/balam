# 0063. A review starts with the most missed exercise

- **Date:** 2026-12-07
- **Status:** accepted

## Context

A review walked through the exercises of a class in book order, so the child
reached what was hard for them only at the end, or left before. The help is for
the child; the teacher does not need to see it. Every Firestore read counts.

## Decision

Count the mistakes of each exercise on the phone (`localStorage`), per child,
and order the review by that count, highest first.

- A wrong first try adds one. A question that comes back does not count.
- A whole practice without mistakes takes one away (never below zero), so an
  exercise does not stay marked forever. A skipped practice takes nothing away.
- Only the order changes. The child sees no list or count of mistakes.
- The order is fixed when the review starts and travels in the route
  (`order=8-9-5`), so a new mistake does not move the exercises halfway.

## Alternatives considered

- **Save in Firestore:** the teacher could see it and it would survive a new
  phone, but it costs reads and writes, and was not needed.
- **Ask only the missed exercises:** shorter, but loses the mixed practice of
  the rest.
- **Show the child a list of mistakes:** one more screen, and it points at the
  person more than at the task.

## Consequences

The data stays on one phone and is erased on logout, like the other saved
steps. It orders the exercises inside one class; a review that mixes classes
would be a new decision.
