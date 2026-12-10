# 0104. Practice for the volume of a box

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.13 of unit 2 asks for the volume of a box of 20 cm, b cm and b cm
(answer 20b² cm³, Teacher's Guide). It joins three new ideas: multiply the
three measures, b × b = b² (not 2b), and the unit cm³.

## Decision

A new template type, `volume`, with one idea per step: the volume of the drawn
box (unit already written), which unit it has, and a box with other letters, in
metres and without a drawing (the guide's extra exercise). The drawing is a new
illustration, `rectangular-box`. The notebook example is a cube, so it does not
give the answer away.
The length (10 to 40) and the height (2 to 5) are random, so the answer cannot
be learned by heart.

## Alternatives considered

- **Asking number and unit in one question:** two ideas at once.

## Consequences

The practice shows one hint for any mistake, not one per mistake. "40b" stands
for both adding and taking b × b as 2b.
