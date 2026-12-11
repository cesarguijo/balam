# 0111. Practice for a fraction with a letter under the line

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 1.20 of unit 2 asks for 12/x and −14/x with x = −2 (Teacher's Guide,
class 10, Example 1.22). The one new idea is that the line of a fraction
divides, and the signs work as when multiplying.

## Decision

Reuse the `substitute` template (ADR 0108) with the screen order of ADR 0110.
Five steps: the meaning of the line, the number goes in, the result; then, with
a minus on top, the number goes in and the result. All five stay until they are
right.

As in the Guide, a negative number under the line has no parentheses: the line
already keeps it apart. The success message says so, because exercise 1.19
asked for parentheses next to a × sign.

x goes from −3 to −5, never −2, so the practice does not solve the task.

## Alternatives considered

- **Parentheses, (12)/(−2):** one rule for every case, but not how the book
  writes it.
- **Reuse `slot-expression` with ÷:** the child would not see the fraction of
  the book.

## Consequences

A new drawing, `slot-fraction`: a number on top and the marked spot under the
line.
