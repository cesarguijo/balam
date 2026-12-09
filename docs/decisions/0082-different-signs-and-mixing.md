# 0082. Different signs, with one same-sign product mixed in

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2 of class 2 multiplies numbers with different signs. The child
already knows the story of exercise 1 (ADR 0081): the side where somebody is
comes from the direction she walks and the time (after or before). Only the
combinations are new: East × before and West × after.

## Decision

Exercise 2 has a practice of template `signs`, the same one as exercise 1, with
seven questions (two fewer, since the child already knows the line):

1. The line: East and before, must be right.
2. The line: West and after.
3. The bridge: "María goes East (+). Before (-) she was West (-). Which law
   explains this?" (must be right).
4. Only the law: (-) × (+) = ?
5. The numbers, with the law as a hint: (+4) × (-3).
6. The numbers, alone: (-5) × (+2).
7. **The numbers, with the same signs: (-7) × (-2).**

The last question is mixed in on purpose (interleaving, Rohrer). If every
question has different signs, the child learns to answer "-" without looking.
Now she has to look at the signs, and its solution closes the whole rule: same
sign gives +, different sign gives -.

No code changed: the template of ADR 0081 already supports it. The numbers are
not in the notebook task.

## Alternatives considered

- **Only different signs:** easier, but she could answer "-" every time.
- **Repeating the nine questions of exercise 1:** longer, and the line is old
  knowledge now.

## Consequences

Exercises 3.3 to 3.5 can reuse the same template.
