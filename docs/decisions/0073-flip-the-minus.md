# 0073. Turning a subtraction into an addition by tapping

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.10 turns sums and subtractions of several numbers into an addition
and names its terms. The usual mistake is making only one of the two changes:
the operation, or the sign of the number after it.

## Decision

Four questions: convert a sum with one subtraction, name its terms, convert one
with two subtractions, and name the terms without help. Converting is done by
tapping each operation or number, so the child makes both changes by hand. Only
the first question must be right to go on, because the second one uses it. A
mistake in converting says which change is wrong or missing, and what was right.

## Alternatives considered

- **Multiple choice only:** the child would recognize the answer, not make it.
- **One hint for any mistake:** the child could not tell which of the taps was
  wrong.

## Consequences

A new `flip` template and input. Every operation and number can be tapped, also
the ones that do not change.
