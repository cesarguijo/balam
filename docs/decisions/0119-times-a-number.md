# 0119. An expression times a number: copies, then the mirror

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.8 of unit 2 multiplies a term by a number (5m × 3, 8t × (−2),
−a × (−7)). The typical mistakes are adding instead of multiplying, losing the
letter or the sign, and not seeing the 1 in −a.

## Decision

Seven questions with the template `substitute`:

1. 4a × 3 drawn as three copies of the blocks.
2. The rule with no drawing: multiply the numbers, keep the letter.
3. 4a × (−2): two copies, then the mirror of ADR 0118 turns blocks into
   potholes.
4. A table: −3x × 2, 1, 0, (−1), (−2). Each result goes up 3x, so the last
   two are positive. It gives the sense of minus times minus before the
   mirror draws it.
5. −3x × (−2): two copies of potholes, which the mirror turns into blocks.
6. −a × (−6), with no drawing.
7. Review: 5a + 3a, to contrast joining with multiplying.

The first five must be right to go on.

## Alternatives considered

- **"−2 copies":** it has no meaning with blocks. A negative number is read as
  copies plus a mirror (−2 = 2 × (−1)).
- **The rule only:** shorter, but the child does not see why minus times minus
  gives plus.

## Consequences

The copies are stacked (`isStacked` in the piles drawing): × 2 makes a pile
twice as tall or a hole twice as deep, as in an area. Side by side was the
first version; it hid the times and got wide. The drawings multiply by 2 or 3
only.
