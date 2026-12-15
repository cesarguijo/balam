# 0142. Fractions with two terms on top: the hidden parenthesis

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.19 of unit 3 (page 77, Teacher's Guide page 97, Example 1.21)
has a fraction on each side with two terms on top:

```
Example 1.21: (x − 2)/3 = (x + 4)/6        x = 8
a) (x − 4)/2 = (x + 2)/4                    x = 10    l.c.m. 4
b) (2x − 7)/5 = (x − 5)/10                  x = 3     l.c.m. 10
c) (5x − 1)/6 = (x + 3)/2                   x = 5     l.c.m. 6
```

In the example and the three items the larger denominator is a multiple of
the smaller one, so the l.c.m. is the larger one and one side ends `× 1`.

The guide multiplies both sides by the l.c.m., simplifies
(`(x − 2)/3 × 6 = (x − 2) × 2`), and only on the next line applies the
distributive property (`2x − 4`). Then it moves, joins and divides as in 1.12.

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
fracciones de dos términos arriba"):

- Only one thing is new: **the fraction bar groups the two terms on top, like
  a parenthesis**, and that parenthesis must be written when the bar goes
  away. Everything else was practised: the l.c.m. (ADR 0140, 0141),
  multiplying the whole equation (ADR 0137), a number times two terms
  (ADR 0122, 0134) and move, join, divide (ADR 0135).
- Pupils react to how an expression looks more than to the rule (Kirshner and
  Awtry, 2004). Without the bar, `x − 4` looks like two loose terms and the
  number sticks to the first one.
- Typical mistakes: multiplying only the first term (`2x − 4` for
  `(x − 4) × 2`), multiplying by the l.c.m. without dividing
  (`(x − 4) × 4`), crossing out through a subtraction (`(x − 4)/2` →
  `x − 2`), losing the minus (`(2x − 7) × 2 = 4x − 7`), and cross
  multiplication, which works here but is misapplied in 1.20.
- The teacher sees that many pupils still struggle to find the l.c.m. ADR
  0141 showed both lists of multiples under the equation as help in 1.18.

## Decision

**The same rule as 1.18** (ADR 0140): multiply both sides by the l.c.m. No
cross multiplication. **The new step is written apart**, as the guide does:
first `(x − 2) × 2` (the parenthesis appears), then `2x − 4`.

**Key idea, in one line each:**

- The bar groups what is on top: `(x − 2)/3` is `(x − 2) ÷ 3`.
- The l.c.m. times the fraction: divide by the bottom first (`6 ÷ 3 = 2`),
  and the top keeps its parenthesis: `(x − 2) × 2`.
- The 2 multiplies both terms, each with its sign: `2x − 4`.

**The lists of multiples as help.** In the `lcm` screen of the first
practice, both lists of multiples (6 each, as in ADR 0141) are shown under
the equation, unmarked: the pupil finds the first common number. In the
second practice they are not shown: the help fades (ADR 0130). In both, a
wrong answer shows the lists with the first common number marked, as in ADR 0140.

**Notebook example:** Example 1.21 of the guide (not a task item). The l.c.m.
goes in front, as in 1.18 (ADR 0140), with the curved arrow (ADR 0134):

```
          (x − 2)/3 = (x + 4)/6
      6 × (x − 2)/3 = 6 × (x + 4)/6     1 Multiply by 6: the l.c.m. of 3 and 6
        (x − 2) × 2 = (x + 4) × 1       2 Simplify: 6 ÷ 3 = 2 and 6 ÷ 6 = 1.
                                          The bar grouped x − 2: now a parenthesis
             2x − 4 = x + 4             3 Remove parentheses: the 2 multiplies both terms
             2x − x = 4 + 4             4 Move
                  x = 8                 5 Join
```

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). The equation is `(px + q)/a = (rx + s)/b`.

1. First practice: each piece alone. The smaller denominator is on the left
   and divides the larger one, as in the example.
   1. `lcm`: "¿Por cuánto multiplicas los dos lados?", **with both lists of
      multiples under the equation**. Options as in ADR 0140 (the l.c.m. and
      two of: the product, the g.c.d., twice the l.c.m.).
   2. `simplify` (new): "6 × (x − 2)/3. ¿Qué queda?". The fraction has the
      focus outline; the 6 has the amber mark. Options: `(x − 2) × 2`
      (right), `x − 2 × 2` (no parenthesis), `(x − 2) × 6` (not divided).
      Right: "6 ÷ 3 = 2. La raya agrupaba x − 2: ahora va entre paréntesis.
      Del otro lado, 6 ÷ 6 = 1: queda x + 4."
   3. `expand`: reused from 1.13 (ADR 0134): `(x − 2) × 2`. Options:
      `2x − 4` (right), `2x − 2` (only the first term), `2x + 4` (minus
      lost).
   4. `solve`: move, join and divide in the notebook, and choose x, as in
      ADR 0137.
2. Second practice, less help:
   1. `lcm`, **without the lists**.
   2. `needs-parenthesis` (new): `6 × (1/3)x` and `6 × (x − 2)/3`, one above
      the other. "¿Cuál necesita paréntesis al quitar la raya?". Options: the
      one with two terms (right), the one with one term, both. Right: "Arriba
      hay dos términos: la raya los agrupa. Con un solo término no hace
      falta." It compares with 1.18 so the pupil decides when the parenthesis
      is needed (Rittle-Johnson, Star and Durkin, 2009).
   3. `multiply`: the whole equation at once. Options: right, only the first
      term multiplied, and multiplied by the l.c.m. without dividing.
   4. `solve` and `check`: substituting finds most of the mistakes above.

**Numbers and edge cases:**

- First practice, pairs where the smaller denominator divides the larger:
  `2, 4` · `2, 6` · `3, 6` · `4, 8` · `5, 10`. One side is `× 1`.
- Second practice: those plus the pairs of ADR 0140 where neither divides the
  other (`2, 3` · `2, 5` · `3, 4` · `4, 6`), in either order. Then both
  sides get a parenthesis, and `lcm` is a real choice (Rohrer).
- `p` and `r` from 1 to 5; `q` not 0, from −9 to 9; x whole, not 0, from −12
  to 12. `s` is computed from the rest; it must be whole, not 0, from −9 to
  9; if not, the numbers are chosen again.
- After multiplying, the x terms of both sides must differ (else there is no
  single solution) and no number is above 60; if not, chosen again.
- `1x` is written `x` (hidden 1, ADR 0114). The final division may be by a
  negative number or by −1, as in 1.12.
- No wrong option equals the right one: the multiplier `m = l.c.m. ÷ a` is 2
  or more on the asked side, and `q` is not 0, so `mpx + mq`, `mpx + q` and
  `mpx − mq` differ; `m` is never the l.c.m., so `(x − 2) × 2` and
  `(x − 2) × 6` differ.
- In the second practice both sides must also give a whole number, not 0, so
  `check` can be worked out without fractions.
- The example and the three task items are never generated.
- Fractions are written as the app writes them (ADR 0100); the top is never
  shown with parentheses, so the hidden parenthesis is real. Every
  expression keeps together (hard spaces and the `keepTogether` test) and
  fits 320 px; the longest is the `multiply` option with both sides
  multiplied.
- Colours as in ADR 0130: amber for the l.c.m., outline for the part the
  question talks about. No new colour. No timer.

## Alternatives considered

- **Cross multiplication** (`4(x − 4) = 2(x + 2)`): works here, but bigger
  numbers and a second rule that pupils misapply in 1.20
  (`(x + 4)/7 + (x − 8)/2 = 3`). One rule for 1.18 to 1.20.
- **The full lists practice of ADR 0141 before 1.19:** three more screens
  the pupil already did in 1.18. The lists inside the `lcm` screen are
  enough; revisit if the teacher still sees pupils who cannot find the
  l.c.m.
- **The lists in every `lcm` screen:** help that never fades (ADR 0130).
- **Go straight to `2x − 4`, without `simplify`:** two new things at once,
  and the pupil cannot see where the mistake came from.
- **The copies drawing of ADR 0122 in `expand`:** more JavaScript for a rule
  already practised in 2.11 and 1.13; the text explanation is enough.
- **Only pairs like the guide in both practices:** the l.c.m. would always be
  the larger denominator, so the choice would not be real.

## Consequences

- New steps `simplify` and `needs-parenthesis`, with pure functions and
  tests first. `lcm`, `expand`, `multiply`, `solve` and `check` are reused;
  `lcm` gets an option to show the lists of multiples (the function of ADR
  0141 builds them).
- A new template generates `(px + q)/a = (rx + s)/b`; it must return the
  marked versions each screen needs (ADR 0130).
- The seed (`scripts/seed-emulator.js`) gets exercise 1.19.
- 1.20 (fractions plus a whole number, `(1 − x)/3`) adds a minus in front of
  the fraction; its ADR can reuse `simplify` and `needs-parenthesis`.
