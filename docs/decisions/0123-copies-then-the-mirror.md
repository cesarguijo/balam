# 0123. A negative number times two terms: copies, then the mirror

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.12 of unit 2, lesson 2, multiplies two terms by a negative number
((4x − 1) × (−8), −2(2x + 4)). The typical mistake is changing only the first
sign.

## Decision

Multiplying by −2 is shown as two steps the pupil already knows: two copies
(ADR 0122) and then the mirror, which is times −1 (ADR 0083, 0118). Seven
questions with the template `substitute`; the first five must be right:

1. −2(ax + b): copies and mirror, the piles become holes.
2. −2(cx − d): the holes become piles.
3. The rule with no drawing: the number goes with its minus to both terms.
4. The number behind: (ax − b) × (−k).
5. Times −1: only the mirror.
6. One with no help.
7. Review of exercise 2.11, with a positive number: look before flipping.

The wrong options change only the first sign, or none.

`piles-and-holes` stacked with two kinds of blocks can now be mirrored.

## Alternatives considered

- **Draw the holes directly, with no mirror:** the pupil would not see why
  both signs change.

## Consequences

A mirrored question with two stacks is taller than the others on small phones.
