# 0084. Times zero as a quiet walk

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.4 multiplies by 0: (+3) × 0, 0 × (-6). All eight answers in the book
are 0. The risks: mixing it up with times 1 (just seen in 3.3), and learning
"the answer is always 0" from the exercise, not from the rule.

## Decision

The practice uses the walk of class 1 (ADR 0080), template `repeat`, six
questions:

1. A quiet walker, 0 × (+2): the child taps two minutes and the dot never
   moves. This is the worked example.
2. No minutes, (+3) × 0: nothing to tap, the dot stays on 0.
3. The rule: times 0 gives 0 (not "the same number", not "the opposite").
4. The numbers, with the rule as a hint: (-8) × 0.
5. The numbers, alone: 0 × (-6).
6. Mixed in (interleaving, Rohrer): (-5) × (+1). It makes the child tell times
   0 from times 1, the likeliest mistake.

With a zero product the usual wrong options would repeat 0 (0 and -0). The
options are 0 and the other number with both signs, like (-8) and (+8): the
real mistakes. A quiet walker "before" does not rewind, since arrows of length
0 would pile up. And with a time of 1, two wrong options could be the same
number, so the repeated ones are dropped and adding is the last mistake.

## Alternatives considered

- **The mirror of 3.3:** it flips, it does not make things disappear.
- **Only the rule, in words:** the child would memorize "always 0".

## Consequences

Class 3 is done. The `repeat` template now accepts speed 0 and time 0.
