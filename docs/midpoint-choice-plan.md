# Plan: choose the midpoint and explain why (class 72, exercise 4)

Proposed on 2026-12-16. Approved on 2026-12-16.

- Lesson: `public/js/lessons/grade-7/unit-4-lesson-2.js`, class `g7-c072`,
  exercise 4 (it has a notebook example but no practice yet).
- Research: [investigacion.md](investigacion.md), «Elegir el punto medio y
  explicar por qué».
- Model to follow: the midpoint practice of exercise 3
  ([midpoint-practice-plan.md](midpoint-practice-plan.md)) and ADR 0151, 0152,
  0153.

## Why

The book's figure: PQ = 1, RS = 2, ST = 3, PT = 10, and **QR has no number**.

```
 P  1  Q       ?        R   2   S    3     T
 0     1                5       7          10
```

- The figure is to scale and R *looks* like the middle: a pupil can guess
  right and still not explain.
- The short way never needs QR: RT = 2 + 3 = 5 is half of 10, then
  PR = 10 − 5 = 5.
- Likely mistakes: guessing by eye; adding only the numbers shown
  (1 + 2 + 3 = 6, half is 3, «S because ST = 3»); reading a length as a
  position; counting one part only (RT = 3, PR = 1); explaining with one
  condition only.

## One way to solve it

Always the same three steps (one rule, as in ADR 0137):

1. Half of the whole.
2. The side that has all its numbers: add its parts.
3. The other side: the whole minus that side.

## Screens (one thing per screen)

| # | Screen | Mistake it answers |
| - | ------ | ------------------ |
| 1 | «¿Cuánto mide cada mitad de PT?» → number | — |
| 2 | Step alone: «¿Cuánto mide RT?» Build RT = RS + ST with tiles, then the number | One part only (3) |
| 3 | Step alone: «¿Cuánto mide PR?» PR = PT − RT. The part without a number has a brace with «?» | Only PQ (1); forgot the hidden part |
| 4 | Step alone: «¿Es R el punto medio?» Reuses the `check` screen of exercise 3, with PR and RT on the figure | One condition only |
| 5 | Whole problem: choose Q, R or S, then the explanation with steps 1–3, with fading help | Guessing by eye |

In every screen:

- Generated numbers: PT even and not 10 (8, 12, 14). The side with the hidden
  part changes on each try.
- A wrong point is 1 away from the middle, so the eye alone cannot decide;
  the figure stays to scale.
- When right, the green card shows the same tick mark on both halves and their
  number, as in exercise 3.
- A mistake shows in the purple panel; «Ver el paso resuelto» after two
  mistakes or «No sé». Each feedback says why («RT tiene dos partes: RS y ST»).
- The explanation is built with tiles, numbers and a short list of reasons;
  no typing.

## Notebook example (fix)

Today it shows every length (AB = 6 is read directly), so it does not model
the hidden part. Change it to hide AB and show BC = 1, CD = 3, DE = 2:

- Statement: «Si AE = 12, ¿cuál punto es el punto medio de AE? Explique por
  qué.»
- Lines: `La mitad de AE: 12 ÷ 2 = 6` → `BE = 1 + 3 + 2 = 6` →
  `AB = 12 − 6 = 6` → `B es el punto medio: está sobre AE y AB = BE.`

## Tools

No new tool. Reuse `<guided-steps>`, the `check` screen and answer options.
Extend `segmentPointsFigure` (`public/components/illustration/illustration.js`)
to draw:

- braces with the lengths, as in the book;
- one part with «?»;
- the same tick mark on both halves (green card).

Left out: the sliding ruler (ADR 0150). Reading positions mixes position and
length and would be a second way to solve it.

## Build rules

- Pure logic and its tests first (numbers, checks, mistakes).
- Templates with generated numbers that avoid the homework ones.
- Expressions never break (non-breaking spaces, with a test).
- Seed data to try it, and an ADR when it is built.
