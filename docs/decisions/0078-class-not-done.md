# 0078. The teacher marks a class as not done

- **Date:** 2026-12-08
- **Status:** accepted (extends 0028)

## Context

A family can mark homework as done when it is not. The teacher could only leave
it unreviewed, and then the family did not see it again, or mark it wrong, which
says the student did it. A student may also skip one class and do the later
ones, and a single marker cannot leave a gap.

## Decision

A list `notDone` of class ids in `progress/{childId}`, written only by the
teacher with "No la hizo". It wins over every other mark: the class is not
reviewed, counts as behind, gives no homework points and does not go into the
quiz. The family sees it as "Falta hacerla" and cannot clear it.

## Alternatives considered

- **Move the family's mark back:** the later classes, done, would be pending too.
- **Use `wrongExercises`:** "wrong" and "not done" are different things.
- **Block the next class:** the student would wait for the teacher to go on; a
  correction does not block either (ADR 0028).

## Consequences

The document gets one short list, with no extra reads or writes. A class already
behind the marker cannot be marked as not done without taking the marker back.
