# 0071. Subtracting is undoing, one step at a time

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.7 turns a subtraction into an addition. The book sees that both give
the same result and takes the rule from there, which does not say why. The
teacher wants the child to understand it, not only to follow it.

## Decision

Subtracting a number is undoing its arrow: undoing 4 to the right is going 4 to
the left, which is adding -4. The steps depend on each other, so each question
must be right to go on (`mustBeRight`): a mistake shows a hint, not the answer,
and the same question again.

In the notebook lines only what changes is highlighted, one color per kind of
change: the operation (amber) and the sign of the number (blue). A number that
stays the same is not highlighted.

## Alternatives considered

- **Flip the minus by tapping:** practices the rule, without its reason.
- **Send mistakes to the end, as in the other practices:** the next step would
  use an idea the child does not have yet.

## Consequences

The bulb still shows the question solved, so nobody gets stuck. "Skip" still
leaves the whole practice. Exercise 2.8 can use the same idea with negatives.
