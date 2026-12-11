# 0109. Practice for the numeric value with a negative number

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.18 of unit 2 asks for 10 − 2x with x = 6 and x = −6 (Teacher's
Guide, class 9). It adds to exercise 1.17 the hidden ×, the order of the
operations, parentheses for a negative number and negative results.

## Decision

Reuse the `substitute` template (ADR 0108) with other numbers. Six steps:
a positive x first, then a negative x. Two short reviews come just before they
are needed: the V for the order of the operations (ADR 0096) and the law of
signs, written in the hints. With a negative x the minus goes with its number,
as in the Teacher's Guide: (−2) × (−6) = +12, then 10 + 12. The last question has no hint.

The number going in is shown with the expression and one spot marked
(`slot-expression`); the computation is drawn with the V.

## Consequences

Exercises 1.19 to 1.23 can use the same drawings.
