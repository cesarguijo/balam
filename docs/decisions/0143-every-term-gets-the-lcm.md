# 0143. Several fractions and a number alone: every term gets the l.c.m.

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Exercise 1.20 of unit 3 (page 78, Teacher's Guide page 98, Example 1.22)
has several terms on a side: fractions with one or two terms on top, and
numbers alone.

```
Example 1.22: (x − 2)/4 − 1/2 = (x − 1)/3    x = −8    l.c.m. 12
a) (x + 4)/7 + (x − 8)/2 = 3                 x = 10    l.c.m. 14
b) 5/3 − x/3 = (1 − x)/2                     x = −7    l.c.m. 6
c) x/2 − 4 = (x − 6)/3                       x = 12    l.c.m. 6
```

The guide writes `× 12` after **each term**, simplifies
(`(x − 2) × 3 − 1 × 6 = (x − 1) × 4`), removes the parentheses, **joins
like terms on the same side** (`3x − 12 = 4x − 4`), and then moves, joins
and divides as in 1.12. Only the example has three different denominators;
the three items have two.

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
varias fracciones y números sueltos"):

- Only one thing is new: in 1.19 each side was one fraction; now **the
  l.c.m. must reach every term**, also the number with no fraction bar
  (`3 → 42`, `4 → 24`). It is the distributive property of 1.13 applied to a
  whole side. The rest was practised: the l.c.m. (ADR 0140, 0141), the
  hidden parenthesis (ADR 0142), two parentheses (ADR 0127), move, join,
  divide (ADR 0135).
- Pupils react to how an expression looks (Kirshner and Awtry, 2004): when
  every term but one has a bar, the number alone "does not look like" it
  needs the `× 14`. It is mistake 1 of 1.15 (ADR 0137), now stronger.
  Checking finds it: in item a it gives `9x − 48 = 3`, not a whole x.
- Other mistakes: the product instead of the l.c.m. (`3 × 3 × 2 = 18` in
  item b), only the first term of a parenthesis multiplied, not dividing by
  the bottom, signs (`−1/2 × 12 = −6`; pupils read the minus only as
  "subtract", Booth and Koedinger, 2008), and terms lost when five of them
  are joined on one line (Anderson, Reder and Lebiere, 1996).
- The guide never puts a minus in front of a fraction with two terms on top
  (`− (x − 8)/2`), the hardest sign mistake when clearing fractions. ADR
  0142 expected it in 1.20; it is not there.

## Decision

**The same rule as 1.18 and 1.19**: multiply both sides by the l.c.m. **The
new thing is said and asked on its own**: which terms get the l.c.m.

**Key idea, in one line each:**

- The l.c.m. multiplies every term of both sides, also the number alone: so
  both sides are multiplied by the same number (property 3).
- Count the terms: each one gets its own `× 12`.

**Notebook example:** Example 1.22 of the guide (not a task item). The l.c.m.
goes in front of each term, in amber, as in 1.18 and 1.19 (ADR 0140, 0142):

```
                   (x − 2)/4 − 1/2 = (x − 1)/3
    12 × (x − 2)/4 − 12 × 1/2 = 12 × (x − 1)/3   1 Multiply every term by 12:
                                                   the l.c.m. of 4, 2 and 3
          (x − 2) × 3 − 1 × 6 = (x − 1) × 4      2 Simplify: 12 ÷ 4 = 3,
                                                   12 ÷ 2 = 6, 12 ÷ 3 = 4
                  3x − 6 − 6 = 4x − 4            3 Remove parentheses
                     3x − 12 = 4x − 4            4 Join on the same side
                     3x − 4x = −4 + 12           5 Move
                          −x = 8                 6 Join
                           x = −8                7 Divide by −1
```

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). The help fades: the first practice asks the new
decision and the number alone on their own screens; the second does not.

1. First practice: shape of item c, `px/a ± n = (rx + s)/b` (a fraction with
   one term, a number alone, a fraction with two terms). Example:
   `x/2 − 4 = (x − 6)/3`.
   1. `lcm`: reused, **without the lists** (they faded in 1.19). A wrong
      answer shows them with the first common number marked (ADR 0140).
   2. `which-terms` (new): "¿Qué términos multiplicas por 6?". The number
      alone has the focus outline. Options: "Todos, en los dos lados"
      (right), "Solo las fracciones", "Solo los del lado izquierdo".
      Right: "Cada término recibe su × 6, también el 4. Así los dos lados se
      multiplican por lo mismo." Wrong ("Solo las fracciones"): "Si el 4 no
      se multiplica, el lado izquierdo no quedó multiplicado por 6 y la
      igualdad se rompe."
   3. `whole`: reused from 1.15: `6 × (−4)`. Options: `−24` (right), `−4`
      (not multiplied), `24` (minus lost).
   4. `multiply`: reused, the whole equation at once. Options:
      `3x − 24 = 2x − 12` (right), `3x − 4 = 2x − 12` (number alone
      forgotten), `3x − 24 = 2x − 6` (only the first term of the parenthesis).
   5. `solve`: move, join and divide in the notebook, and choose x.
2. Second practice, less help: shape of item a,
   `(px + q)/a + (rx + s)/b = n` (two parentheses on one side, the number
   alone on the other side). Example: `(x + 4)/7 + (x − 8)/2 = 3`.
   1. `lcm`, as above.
   2. `multiply`: options `(x + 4) × 2 + (x − 8) × 7 = 42` (right),
      the same `= 3` (number alone forgotten), and `(x + 4) × 14 + (x − 8) ×
      14 = 42` (not divided by the bottom).
   3. `join`: reused from ADR 0127, the prompt says "Quita los paréntesis y
      junta los términos semejantes de cada lado". Options: `9x − 48 = 42`
      (right), `9x − 4 = 42` (only the first term of each parenthesis), and
      the second number with the opposite sign (minus lost).
   4. `solve` and `check`: substituting finds the forgotten number.

**Numbers and edge cases:**

- Denominator pairs: `2, 3` · `2, 5` · `2, 7` · `3, 4` · `4, 6` (l.c.m. is
  not the larger one) and `2, 4` · `3, 6` (it is), in either order. The
  l.c.m. is a real choice (Rohrer). **A fraction with two terms on top never
  has the l.c.m. as its bottom** (else it ends `× 1` and "only the first
  term" equals the right option): in the first practice, with `2, 4` or
  `3, 6`, the larger one goes under `px`; the second practice uses only the
  pairs where neither divides the other. Two different denominators only, so the
  lists of ADR 0141 work as they are; three are only in the example.
- **A minus goes only in front of a whole number or a one-term fraction.**
  In the second practice the two fractions are always joined by `+`. No
  `− (x − 8)/2`, as in the guide.
- `p` and `r` from 1 to 5; in `px/a`, `p` and `a` share no factor (no
  `2x/4`). `1x` is written `x` (ADR 0114); `x/2`, not `½x` (ADR 0102).
- x whole, not 0, from −12 to 12. `q`, `s` and `n` are not 0, from −9 to 9.
  First practice: `s` is computed from the rest. Second practice: `q` and
  `s` are chosen so that each fraction is a whole number at x, and `n` is
  their sum. If a number does not fit, all are chosen again.
- Each side must give a whole number at x, so `check` needs no fractions.
- After multiplying, the x terms of both sides must differ (else there is no
  single solution) and no number is above 60. The final division may be by
  a negative number or by −1, as in 1.12. In the second practice the number
  that crosses in the last step is a sum of two numbers of 60 or less, so it
  may reach 120 (the guide's item a gives `9x = 90`).
- No wrong option equals the right one: `n` is not 0 and the l.c.m. is 2 or
  more, so `n` and `n × l.c.m.` differ; the multiplier `l.c.m. ÷ b` on the
  parenthesis is 2 or more, so "only the first term" differs; the multiplier
  is never the l.c.m. itself, so "not divided" differs.
- The example and the three task items are never generated.
- Every expression keeps together (hard spaces, `keepTogether` test) and
  fits 320 px; the longest is the right `multiply` option of the second
  practice.
- Colours as in ADR 0130: amber for the l.c.m., outline for the term the
  question talks about. No new colour. No timer.

## Alternatives considered

- **Shape of item b** (`5/3 − x/3 = (1 − x)/2`, a repeated denominator):
  its only new thing is that the repeated 3 counts once, and the `lcm`
  screen with two different denominators already asks that. The pupil does
  item b in the notebook. Revisit if the teacher sees `3 × 3 × 2`.
- **Three different denominators in the practice:** the lists of ADR 0141
  would need a third list and the items do not ask it (YAGNI).
- **A minus in front of a two-term fraction:** the hardest sign mistake, and
  the guide leaves it out in grade 7.
- **Write a whole number as `3/1`** so it "has a bar": one more notation to
  learn; saying "also the number alone" is enough.
- **The `fraction-term`, `simplify` and `expand` screens again:** practised
  in 1.18 and 1.19; more screens without anything new.
- **Writing `× 12` after each term, as the guide:** in front keeps the same
  look as 1.18 and 1.19 (ADR 0134).

## Consequences

- New step `which-terms`, with its pure function and tests first. `lcm`,
  `whole`, `multiply`, `join`, `solve` and `check` are reused; `join` gets a
  prompt that also joins the x terms.
- Two new templates: `px/a ± n = (rx + s)/b` and
  `(px + q)/a + (rx + s)/b = n`; they return the marked versions each screen
  needs (ADR 0130).
- The seed (`scripts/seed-emulator.js`) gets exercise 1.20.
- 1.21 can reuse these templates if it mixes more terms.
