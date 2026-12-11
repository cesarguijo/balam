# 0124. A fraction times two terms: split in layers, then take some

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.13 of unit 2, lesson 2, multiplies two terms by a fraction
(2/3 (12x − 6), (−4x + 6) × 1/2). The typical mistakes are changing only the
first term and forgetting the bottom or the top of the fraction.

## Decision

The pupil already knows both halves: dividing splits the pile in layers (ADR
0120) and multiplying makes copies (ADR 0122). So a fraction splits by its
bottom and takes as many layers as its top. Seven questions with the template
`substitute`; the first five must be right:

1. 1/3 of two terms: one layer of three.
2. 2/3: two layers.
3. The same with holes.
4. The rule with no drawing.
5. The fraction behind, with a negative term.
6. One with no help.
7. Review of exercise 2.12.

Dividing first keeps the numbers small, as the cross simplification of the
Teacher Guide does. The stacked drawing of ADR 0122 is reused as it is.

## Alternatives considered

- **Cross simplification from the start:** a rule with no meaning yet.

## Consequences

Only thirds are drawn, so the layers fit in 320 px.
