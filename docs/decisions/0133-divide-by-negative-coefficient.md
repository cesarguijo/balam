# 0133. Exercise 1.12: the full procedure and dividing by a negative coefficient

- **Date:** 2026-12-12
- **Status:** proposed

## Context

Exercise 1.12 of unit 3 (`9x − 3 = 5x + 9`, page 74) closes the transposition
series. Moving two terms and joining them was practised in 1.11 (ADR 0132).
Three things are new (Teacher's Guide, page 94, Example 1.14):

1. After joining, the number glued to x can be **negative**
   (`2x − 4x = −3 − 5` → `−2x = −8`), so the pupil must **divide by a
   negative**. Items b and c.
2. The term with x is not always where it was before: `4x + 8 = 20 + 2x`
   (items e and f).
3. The guide sums up the method in three steps: move, join, divide.

Typical mistakes with `−2x = 26`: losing the minus (`x = 13`), adding instead
of dividing (`x = 26 + 2`), dividing the wrong way (`x = −2 ÷ 26`), and
believing a negative coefficient always gives a negative answer. The research is in
[investigacion.md](../investigacion.md) ("El procedimiento completo y el
número negativo pegado a la x").

## Decision

Reuse the 1.11 practice (`transposition-two`) with less help on what pupils
already know and an explanation only on the new step.

**Notebook example** (fixed, not one of the task items), with the three step
labels from the guide:

```
3x − 2 = 7x + 10
3x − 7x = 10 + 2       1 Move
   −4x = 12            2 Join
     x = 12 ÷ (−4)     3 Divide: the −4 moves with its sign
     x = −3
```

**Practice:**

1. **Move:** pick the resulting equation from options (no tapping): the help
   fades after 1.11 (Kalyuga; ADR 0117).
2. **Join:** as in 1.11.
3. **Divide:** the new step. The number glued to x is shown in parentheses,
   `x = 26 ÷ (−2)`. The wrong options are the real mistakes listed above. The
   feedback says why: "26 ÷ (−2): different signs give a negative, x = −13."
4. **Check:** as in 1.11.

**Numbers** (templates, never fixed):

- About 2 of every 3 equations end with a negative number glued to x.
- The sign of the solution is mixed, so a negative coefficient does not
  predict a negative answer.
- Some equations put the term with x last on the right (`20 + 2x`).
- The class rule stays: x to the left, numbers to the right.

## Alternatives considered

- **Move x to the side with the larger coefficient** to avoid the negative:
  more flexible (Rittle-Johnson and Star), but a second rule in the same
  exercise, and it skips the step the guide wants practised (Example 1.14).
- **A new practice type:** more code for a change that fits in the 1.11
  template (YAGNI).
- **Keep tapping to move, as in 1.11:** the help would not fade, and the screen
  would spend the pupil's attention on a step they already know.

## Consequences

- Almost no new screen code: new number ranges, term order and the wrong
  options of the divide step, each with its tests first.
- The divide step needs `keepTogether` to cover `÷ (−4)` so it never breaks.
- To check on a real phone: do pupils still make the sign mistake on the move
  step without the tap? If many do, bring the tap back for the first practice
  and update this ADR.
