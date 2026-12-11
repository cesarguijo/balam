# 0125. Two terms divided by a number: each term is divided

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.14 of unit 2, lesson 2, divides two terms by a whole number or a
fraction. The pupil already knows every step: layers (ADR 0120), the mirror
(ADR 0123), the reciprocal (ADR 0121) and a fraction times two terms (ADR
0124). The typical mistake is dividing only the first term.

## Decision

Seven questions with the template `substitute`; the first five must be right:

1. Three layers: one layer is a third of both terms.
2. Divided by −3: one layer and the mirror.
3. The rule with no drawing.
4. Turn a division by a fraction into a product, with the buttons of ADR 0121.
5. That kind of product.
6. A negative fraction, with no help.
7. Review of exercise 2.13.

`substitute` now accepts a case with `invert` instead of options.

## Alternatives considered

- **A practice with two parts:** more screens to learn the same single idea.

## Consequences

The whole-number half is short, as it is almost review.
