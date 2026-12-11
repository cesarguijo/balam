# 0126. A number times a fraction with two terms: simplify, then both terms

- **Date:** 2026-12-11
- **Status:** accepted

## Context

Exercise 2.15 of unit 2, lesson 2, multiplies a number by two terms over a
number. The pupil already knows that dividing splits a pile in layers (ADR
0120) and multiplying makes copies (ADR 0122). The typical mistakes are
changing only one of the two terms, and expecting the bottom number to always
disappear (item c leaves a 2).

## Decision

Simplify first, as the main solution of the Teacher Guide does. Seven
questions with the template `substitute`; the first five must be right:

1. Three layers of three: the whole pile comes back.
2. The division is given done; the pupil only multiplies (a worked step).
3. Only the first step: what stays in front of the parenthesis.
4. Simplify and distribute, with a minus.
5. The number behind, with two negative terms.
6. The bottom does not disappear. Hint: 4/8 = 1/2, and times 1/2 is divided by 2;
   the answer shows that middle step.
7. Review of exercise 2.14.

Only the first question has a drawing: a layer of an abstract pile cannot be
drawn with blocks.

## Alternatives considered

- **Distribute first, then divide** (the "other way" of the book): the numbers
  get bigger and there are more chances to fail.

## Consequences

Answers keep the stacked fraction, as in the book; −3x/2 − 5/2 is not offered.
