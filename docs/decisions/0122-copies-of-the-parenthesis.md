# 0122. A number times two terms: copies of the parenthesis

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.11 of unit 2, lesson 2, multiplies two terms by a number
((2x + 8) × 10, 2(6x − 4)). It is the first use of the distributive property.
The typical mistake is multiplying only the first term.

## Decision

Seven questions with the template `substitute`; the first five must be right:

1. 2(2x + 3): two copies, a stack of x blocks and a stack of ones.
2. 2(3x − 4): the same, with holes for the subtraction.
3. The rule with no drawing: the number multiplies both terms.
4. The number behind: (3x + 2) × 4.
5. With subtraction: 2 × 6x + 2 × (−4), the minus goes with its number.
6. One with no help.
7. Review of exercise 2.10.

`piles-and-holes` stacked with two kinds of blocks draws one stack for each,
sharing the ground. The drawn multiplier is 2, so it fits in 320 px.

## Alternatives considered

- **The book's rectangle (example 2.14):** it has no side of negative length.
- **The rectangle with a piece cut out:** a trick to learn on top of the rule.

## Consequences

Exercise 2.12 (negative multiplier) can reuse the blocks with the mirror.
