# 0139. Equations with fractions of equal denominator: the 1.12 steps (exercise 1.17)

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.17 of unit 3 (Teacher's Guide page 97, Example 1.19) brings
fractions into the equations:

```
Example 1.19: (2/3)x = (1/3)x − 1       x = −3
a) (3/7)x = (2/7)x + 2                  x = 14
b) (1/9)x − 1/5 = 4/5                   x = 9
```

The guide solves them **with the fractions**, with the steps of 1.12 (move,
join, divide): `(2/3)x − (1/3)x = −1` → `(1/3)x = −1` → `x = −3`. It does not
remove the denominators; that is exercise 1.18 (multiply by the l.c.m.),
where the guide asks to compare both ways.

In item b the denominators differ (9 and 5), but they are never operated
together: fifths join with fifths, `4/5 + 1/5 = 5/5 = 1`.

Exercises 1.15 and 1.16 (ADR 0137, 0138) used one rule: multiply first to
remove the decimals. The question is whether 1.17 follows that rule or the
guide.

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
fracciones de igual denominador"):

- Almost nothing is new: joining `(2/3)x − (1/3)x` is joining like terms
  with "thirds" as the unit (as `2x − x`), and dividing by `1/3` was
  practised in exercise 2.9 (ADR 0121). Few new elements, low intrinsic load.
- Multiplying first in item b needs the l.c.m. of 9 and 5 (45) and big
  numbers (`5x − 9 = 36`), which raise errors in other steps (Anderson, Reder
  and Lebiere, 1996), and it brings the idea of 1.18 too early.
- Comparing two methods helps when the pupil already knows one
  (Rittle-Johnson, Star and Durkin, 2009). The guide does this: one way in
  1.17, the comparison in 1.18.
- Typical mistakes: adding or subtracting the denominators too
  (`2/3 − 1/3 = 1/0`, `4/5 + 1/5 = 5/10`; Siegler, Thompson and Schneider,
  2011); dividing by the denominator instead of multiplying
  (`(1/3)x = −1` → `x = −1/3`); not seeing that `5/5 = 1`; not reading the
  hidden 1 on top (`(1/9)x` is "one ninth of x"); and the sign mistakes of
  1.10 to 1.12.

## Decision

**Follow the guide:** the steps and labels of 1.12 (ADR 0133), with
fractions. No multiplying first in 1.17; that comes in 1.18.

**Key idea, in one line each:**

- Fractions with the same denominator join like terms: the tops are added or
  subtracted, the bottom stays. "2 thirds − 1 third = 1 third."
- Dividing by `1/3` is multiplying by 3 (ADR 0121): `x = −1 ÷ (1/3) = −1 × 3`.

**Notebook example:** Example 1.19 of the guide (not a task item), with the
three step labels of 1.12:

```
     (2/3)x = (1/3)x − 1
(2/3)x − (1/3)x = −1        1 Move
         (1/3)x = −1        2 Join: 2 thirds − 1 third = 1 third
              x = −1 ÷ (1/3) 3 Divide: dividing by 1/3 is multiplying by 3
              x = −1 × 3
              x = −3
```

**What is marked** (ADR 0130): in Join, the tops that are operated; the
bottom that stays is not marked. In Divide, the ÷ that becomes × in amber and
`1/3` that becomes `3` in blue, as in ADR 0094. Nothing else.

**Practice** (numbers always generated; one problem per practice:
`sameNumbers`, ADR 0135). Two kinds of equation, as in the guide:

- **Kind A** (example, item a): `(a/d)x = (b/d)x + w`, with `a − b = 1`.
- **Kind B** (item b): `(1/d)x − p/q = r/q`, with `p + r = q`, so the
  numbers join to 1.

1. First practice, each new piece alone, then together:
   1. `join-fractions`: `(2/3)x − (1/3)x`. Options: `(1/3)x`, `(1/0)x`
      (the bottoms subtracted too), `x` (the bottom lost).
   2. `divide-fraction`: `(1/3)x = −1`. Options: `x = −3`, `x = −1/3`
      (divided by 3), `x = 3` (the minus lost). The feedback checks by
      substituting: `(1/3) × (−3) = −1`.
   3. `solve`: a kind A equation, move, join and divide in the notebook, as
      in 1.12.
2. Second practice, less help: `move`, `join`, `divide` and `check`, as in
   1.12 (ADR 0133). The equation is **at random kind A or kind B**. In kind
   B, `join` adds the numbers: options `1`, `5/10` (the bottoms added too),
   `3/5` (the sign not changed when moving).

**Numbers and edge cases:**

- Denominators from 3 to 9. In kind A, `a` and `b` are below `d` (proper
  fractions), so `b ≥ 1`, `a ≤ d − 1`, and the joined fraction is always
  `1/d`, as in every item of the guide.
- `w` from 1 to 6, either sign, never 0. The solution is `x = w × d`.
- In kind B, `p` and `r` are from 1 to `q − 1`, and `q` is from 3 to 9 and
  different from `d`, so the two denominators are never joined by mistake.
  The joined number is 1, or −1 in the shape `(1/d)x + p/q = −r/q`, so
  `x = d` or `x = −d`.
- The joined coefficient is always positive: no dividing by a negative
  fraction (the guide does not ask it; 1.12 already practised the negative).
- The task items and the example are never generated: no `(3/7)x = (2/7)x + 2`,
  no `(1/9)x − 1/5 = 4/5`, no `(2/3)x = (1/3)x − 1`.
- No wrong option equals the right one: `w ≠ 0`, so `x = w × d`,
  `x = w ÷ d` and `x = −w × d` always differ.
- Fractions are written as the app already writes them (ADR 0100:
  `(1/7)m`), and every expression keeps together: hard spaces and the
  `keepTogether` test. Checked at 320 px.

## Alternatives considered

- **Multiply first, as in 1.15 and 1.16:** one rule for decimals and
  fractions, but item b needs the l.c.m. (45) and big numbers, and that is
  the topic of 1.18. Two methods compared in one exercise is too much for a
  pupil who knows neither.
- **Show both ways in 1.17:** comparing helps only once one way is known
  (Rittle-Johnson, Star and Durkin, 2009). It is left for 1.18, as in the
  guide.
- **Joined fractions with a top other than 1 (`(3/7)x = 6`):** dividing by
  `3/7` adds two operations (multiply by 7, divide by 3). The guide never
  asks it in 1.17 (YAGNI).

## Consequences

- The 1.12 practice is reused: same steps, same labels, new number kind
  (fractions). Two new single steps: `join-fractions` and `divide-fraction`.
- After 1.15 and 1.16 ("multiply first"), the pupil now keeps the fractions.
  The two ways meet in 1.18, where the guide compares them; that ADR must say
  when each is used. Answered in ADR 0140: from 1.18 on, decimals and
  fractions are removed first.
- In kind B the answer is always `x = ±d`. If pupils start to guess "x is
  the bottom number", let the joined number be 2 as well (improper fractions,
  such as `7/5 + 3/5 = 2`).
