# 0114. Practice for the hidden −1

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 1.23 of unit 2 asks for expressions in a and b with a = 3 and b = −6
(Teacher's Guide, class 11). Most of it repeats exercise 1.22. What is easy to
miss is that in a − b the letter b is multiplied by −1, which is not written.

## Decision

Reuse the `substitute` template (ADR 0108) with its two drawings. The practice
centers on the hidden −1, with help that fades: name the number, find −y, find
x − y, then x − 2y, a review sum and the fraction (see
[the screen plan](../design/exercise-1-23.md)). The minus goes with its number,
so the pupils never subtract a negative.

## Alternatives considered

- **Center the practice on the fraction (1/2)b:** exercise 1.22 already
  practices a fraction times a letter.

## Consequences

No new template or drawing.
