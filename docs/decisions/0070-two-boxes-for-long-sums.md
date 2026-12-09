# 0070. Two boxes for long sums

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.6 asks to add four numbers with the commutative and associative
properties. The book rewrites the whole operation three times, and signs get
lost while copying.

## Decision

The child copies each number into a positive or a negative box (drag, or tap the
number and then the box), adds each box and then both totals. The boxes are
built one new thing per question, on the same operation: count the positives,
count the negatives, move the positives (only that box is shown), move the
negatives, add each box, add both totals. The last question does it all with a
new order of signs. The number stays in the sum, with a check under it.

## Alternatives considered

- **Start with the boxes already added:** the child did not know yet what a box
  is, too much at once.
- **Multiple choice only:** checks the result, not the grouping.
- **Follow the book's rewriting:** many steps with nothing to decide.

## Consequences

A number in the wrong box goes back with a hint and does not count as a mistake;
a wrong total does. The names of the properties are learned in class, with the
book. Check with real students that dragging works on simple phones.
