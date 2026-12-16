# 0154. Choose the midpoint and say why (class 72, exercise 4)

- **Date:** 2026-12-16
- **Status:** accepted

## Context

Exercise 4 of class 72 shows a segment PT with points Q, R and S. Three parts
have a length (PQ = 1, RS = 2, ST = 3), QR has none, and PT = 10. The pupil
must say which point is the midpoint and explain why.

The figure is to scale, so R *looks* like the middle: a pupil can guess right
and still not explain. The usual mistakes are guessing by eye, adding only the
numbers shown, counting one part of a side, and giving one condition only
("it is on PT"). The plan is in [midpoint-choice-plan.md](../midpoint-choice-plan.md).

## Decision

One way to solve it, always the same three steps: half of the whole; the side
that has all its numbers, adding its parts; the other side, the whole minus
that side. The part with no number is never needed.

The practice has five screens, each step alone first (ADR 0152), then the
whole problem with fading help (ADR 0151):

| # | Screen | Input |
| - | ------ | ----- |
| 1 | Half of the whole: `BF ÷ 2 = □` | number |
| 2 | The side: `DF = DE + EF` with tiles, then `DF = □` | tiles, number |
| 3 | The other side: `BD = BF − DF`, then `BD = □` | number |
| 4 | «Is E the midpoint?» with both halves on the figure | options |
| 5 | Which point, the three steps, and why | choice, numbers, choice |

- **Numbers** (`choiceNumbers`): the whole is 8, 12 or 14 (never the 10 of the
  task). The midpoint is any of the three inner points, and a point next to it
  is 1 away, so the eye cannot decide. The part with no number changes side on
  each try. When the midpoint is next to an end, the part with no number is
  the one between them, so the other side still has parts to add.
- **The answer is two steps.** At level 3 a problem shows only its answer. Here
  the answer is the point *and* why, so both steps carry `isAnswer` and
  `stepsForLevel` keeps them.
- **The figure** (`segmentPointsFigure`): braces with the lengths, as in the
  book; «?» on the part with no number; the whole and other segments under it.
  The green card shows the same tick mark on both halves and their length.
- **`<guided-steps>`** got three small, data-driven additions: an
  `illustration` instead of its own three-point figure, steps that bring their
  own tiles (`keys`) and line of boxes (`line`), and a `choice` input that works
  like a practice question: tapping an option checks it.
- **Each wrong point says why**: from the end with all its numbers, what that
  point measures (`EF = 5, but half of BF is 6`), or that the part with no
  number is in the way.
- The notebook example now hides AB, so it models the hidden part too.

## Alternatives considered

- **The midpoint always in the middle (R), as in the book:** then "the middle
  letter" is always right, and level 3 can be passed without measuring.
- **Asking for the point last, after the three steps:** the steps name the
  point (`RT = …`), so they would give the answer away.
- **The sliding ruler (ADR 0150):** reading positions mixes position and length,
  a second way to solve it.
- **Typing the explanation:** hard on a simple phone and impossible to check;
  tiles, numbers and a short list of reasons say the same.

## Consequences

- The pupil practices the explanation the homework asks for, one condition at a
  time, and each mistake has its own feedback.
- A wrong pick in the first step can still be fixed with the feedback, and a
  fixed step counts as solved alone (ADR 0151). The steps after it, and the
  reason, still need the measures.
- `<guided-steps>` now has two ways of drawing the problem. If a third exercise
  needs another figure, it should also come as an `illustration`.
- On a 320 px phone, points 1 cm apart are about 20 px apart: readable, but
  close. Check it on a real phone.
