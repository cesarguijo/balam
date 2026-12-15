# 0141. Find the l.c.m. with lists of multiples before exercise 1.18

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.18 (ADR 0140) starts with "¿Por cuánto multiplicas los dos
lados?": the pupil must find the l.c.m. of the two denominators. ADR 0140
assumed the pupil already knows how; the lists of multiples only appear in
the explanation after a wrong answer.

The teacher has seen in class that many pupils do not know how to find the
l.c.m. Asking for it at once, inside an equation, asks for two new things at
the same time: the l.c.m. and what to do with it.

- With high element interactivity, the elements are learnt first alone and
  then together (Ayres, 2006; Pollock, Chandler and Sweller, 2002).
- The guide finds the l.c.m. with lists of multiples ("2: 2, 4, 6 · 3: 3,
  6"), so the practice uses the same way.
- Typical mistakes: multiples mixed up with divisors, counting by ones
  instead of by the number, doubling (2, 4, 8, 16) instead of adding, and
  taking any common multiple instead of the first one.

## Decision

**A new first practice, before the two of ADR 0140**: three screens that
build the l.c.m. from lists of multiples, with no equation. Exercise 1.18
then has three practices ("Práctica 1 de 3"). The two practices of ADR 0140
stay the same, with one help: the `lcm` screen of the second practice shows
both lists, unmarked, under the equation, so the pupil connects them with the
question (seen on the phone: without the lists the link is not clear). The
third practice does not show them: the help fades (ADR 0130).

The pupil writes each list in the notebook and then chooses it among three,
as in the other practices: no typing on the phone and no new component.

```
Pair 2 and 3

1. multiples-a   Escribe en tu cuaderno los primeros 6 múltiplos de 2.
                 ¿Cuál es tu lista?
                 [2, 4, 6, 8, 10, 12]  2, 3, 4, 5, 6, 7  2, 4, 8, 16, 32, 64

2. multiples-b   The same with 3.
                 [3, 6, 9, 12, 15, 18]  3, 4, 5, 6, 7, 8  3, 6, 12, 24, 48, 96

3. common        2: 2, 4, 6, 8, 10, 12
                 3: 3, 6, 9, 12, 15, 18
                 ¿Qué números están en las dos listas?
                 [6 y 12]  2 y 3  12 y 18
                 Right: "El más pequeño, 6, es el m.c.m. de 2 y 3."
```

**Key idea, in one line each:**

- The multiples of 2 are 2 × 1, 2 × 2, 2 × 3…: add 2 each time.
- The l.c.m. is the smallest number that is in both lists.

**Screens** (one pair per practice: `sameNumbers`, ADR 0135):

1. `multiples-a`: the first 6 multiples of the smaller denominator. Wrong
   options: counting by ones from the number, and doubling. The hint:
   "Los múltiplos de 2 son 2 × 1, 2 × 2, 2 × 3…".
2. `multiples-b`: the same with the larger denominator.
3. `common`: both lists are shown on this screen (independent questions:
   nothing is "as before"). Wrong options: the two denominators, and the
   last number of each list. The explanation marks the common numbers in
   both lists with the amber `<mark>`, and the feedback names the smallest
   as the l.c.m.

**Numbers and edge cases:**

- The pair comes from the seven of ADR 0140 (`2, 3` · `2, 5` · `3, 4` ·
  `2, 4` · `2, 6` · `3, 6` · `4, 6`), the smaller one first. A pair alone is
  not a task item, so every pair may come out; the equations of the example
  and the task stay excluded only in the practices of ADR 0140.
- Each list has 6 multiples. Then every pair has at least one common number,
  and some have two or three (`4, 6` → 12 and 24; `3, 6` → 6, 12 and 18), so
  the pupil sees that the l.c.m. is the **first** one, not any one.
  `2, 5` has only one: 10.
- No wrong option equals the right one: the numbers are 2 or more, so
  counting by ones and doubling differ from the list from the third number
  on; the smaller denominator is never a common multiple (the two always
  differ), so "a y b" is never right; the last number of the larger list is
  never in the smaller list, so "6a y 6b" is never right.
- The common numbers are written as the guide does: "6 y 12", "4, 8 y 12".
- Each list keeps together (hard spaces after the commas and the `:`) and
  fits 320 px: the longest is `6: 6, 12, 18, 24, 30, 36`.
- No timer, as in every practice.

## Alternatives considered

- **Type each list on the phone:** the pupil writes it in full, but typing
  six numbers on a simple phone is slow, and checking a typed list needs
  rules for spaces and commas. The notebook does the writing.
- **Tap the multiples on a strip from 1 to 36:** active and visual, but a
  new component and more JavaScript for one exercise (YAGNI).
- **Only better help in the `lcm` step:** no new screens, but the pupil
  still meets the l.c.m. for the first time inside an equation.
- **Prime factorisation:** the guide uses lists, and the denominators are
  small (ADR 0140).

## Consequences

- Exercise 1.18 grows from two practices to three. Pupils who know the
  l.c.m. answer the three screens quickly.
- New steps `multiples-a`, `multiples-b` and `common`, with a pure function
  for the lists and their options, tested first.
- The same practice can be reused in 1.19 and 1.21 (`(x − 2)/3 = (x + 4)/6`)
  if pupils still struggle with the l.c.m. there.
- Revisit if the teacher sees pupils who choose the right list without
  writing it: then the tapping strip may be worth its cost.
