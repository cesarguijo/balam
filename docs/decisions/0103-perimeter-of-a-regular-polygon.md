# 0103. Practice for the perimeter of a regular polygon

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.12 of unit 2 asks for the perimeter of a regular pentagon with side
y. The Teacher's Guide warns against writing y + y + y + y + y = 5y, because
students have not seen like terms yet, and stresses that 4a ≠ a⁴.

## Decision

A new template type, `perimeter`, with three cases: count the sides on a
drawing, write the perimeter (`y × 5 = 5y`), and a hexagon with no drawing and
no help. The drawing is a new illustration, `regular-polygon`. The notebook
example is a triangle, so it does not give the answer away.

## Alternatives considered

- **Showing the repeated sum:** it uses an idea the class has not seen.

## Consequences

Only 5 and 6 sides are used, so 1 and 2 never go before the letter. The
difference between cm, cm² and cm³ is left for exercise 1.13.
