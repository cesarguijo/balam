# 0140. Equations with fractions of different denominator: multiply by the l.c.m. (exercise 1.18)

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.18 of unit 3 (page 77, Teacher's Guide page 97, Example 1.20)
brings fractions with different denominators:

```
Example 1.20: (1/2)x − 5 = −(1/3)x      x = 6
a) (1/2)x − 3 = (1/5)x                  x = 10    l.c.m. 10 (the product)
b) (1/4)x + 2 = (1/2)x                  x = 8     l.c.m. 4 (the larger one)
c) (1/3)x − 1 = (1/2)x                  x = −6    l.c.m. 6, ends in −x = 6
```

The guide multiplies the whole equation by the **l.c.m. of the
denominators**, so every number becomes whole: `3x − 30 = −2x`. Then it
moves, joins and divides as in 1.12. Next to it, it shows the other way
(keeping the fractions, as in 1.17: `(1/2)x + (1/3)x = 5` → `(5/6)x = 5`) and
asks "what is the difference?". It finds the l.c.m. with lists of multiples
and asks to write it "in another colour".

ADR 0139 left one question open: 1.17 keeps the fractions, 1.15 and 1.16
remove the decimals first. This ADR must say when each way is used.

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
fracciones de distinto denominador"):

- The new part is one choice, as in 1.16 ("10 or 100?"): "by how much do I
  multiply?". Everything else was practised in 1.12 and 1.15.
- Typical mistakes: the product of the denominators instead of the l.c.m.
  (`4 × 2 = 8` in item b); l.c.m. mixed up with the g.c.d.; multiplying top
  and bottom (`6 × (1/2) = 6/12`, the whole-number bias); forgetting the
  whole number or one side (the 1.15 mistake); and the signs
  (`−(1/3)x × 6 = −2x`, `−x = 6` → `x = −6`).
- Comparing two methods helps when the pupil already knows one
  (Rittle-Johnson, Star and Durkin, 2009). The pupil now knows both. The
  comparison works best with both examples in view at once and a question
  that asks for the difference.
- The fraction way needs `1/2 + 1/3 = 5/6`, adding unlike fractions. That
  step loads working memory and raises errors in the other steps (Anderson,
  Reder and Lebiere, 1996). With the l.c.m. every number is whole.

## Decision

**One rule for decimals and fractions, from 1.18 on:** "Si hay decimales o
fracciones, primero quítalos multiplicando los dos lados." Decimals: by 10
or 100 (ADR 0137, 0138). Fractions: by the l.c.m. The 1.17 way stays only
in 1.17 and in the comparison screen below. The same rule serves 1.21.

**Key idea, in one line each:**

- The l.c.m. is the first number that is in both lists of multiples
  ("2: 2, 4, 6 · 3: 3, 6"), as the guide finds it.
- The l.c.m. times a fraction: divide by the bottom first. `6 × (1/2)x`:
  `6 ÷ 2 = 3`, so `3x`.
- The whole number is multiplied too: `6 × (−5) = −30`.

**The l.c.m. goes in front, as a parenthesis**, as the 10 and the 100 did
(ADR 0137, 0138): `6((1/2)x − 5) = 6(−(1/3)x)`. The curved arrow of ADR 0134
is reused. The "other colour" of the guide is the amber `<mark>` that
already means "the operation done on both sides" (ADR 0130); no new colour.

**Notebook example:** Example 1.20 of the guide (not a task item), with the
five step labels of 1.15:

```
         (1/2)x − 5 = −(1/3)x
      6((1/2)x − 5) = 6(−(1/3)x)   1 Multiply by 6: the l.c.m. of 2 and 3
            3x − 30 = −2x          2 Remove parentheses: the 6 multiplies every term
            3x + 2x = 30           3 Move
                 5x = 30           4 Join
                  x = 30 ÷ 5       5 Divide
                  x = 6
```

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). The equation is `(1/a)x + w = ±(1/b)x` (or with the
sides swapped): one fraction with x on each side, a whole number on one side,
as in the guide.

1. First practice, each piece alone, then the known steps at once. The term
   being multiplied is marked, with the curved arrow from the l.c.m.
   1. `lcm`: "¿Por cuánto multiplicas?". Options: the l.c.m. and two wrong
      ones, the first two different from the l.c.m. and from each other in
      this list: the product, the larger denominator, the g.c.d., twice the
      l.c.m. (`2, 3` → `6, 3, 12`; `2, 4` → `4, 8, 2`; `4, 6` → `12, 24, 6`).
      The explanation shows the two lists of multiples with the first common
      one marked.
   2. `fraction-term`: `6 × (1/2)x`. Options: `3x`, `(6/12)x` (top and
      bottom multiplied), `12x` (multiplied by the bottom). The explanation:
      "6 ÷ 2 = 3, so 3x".
   3. `whole`: `6 × (−5)`. Options: `−30`, `−5` (forgotten), `30` (sign
      lost).
   4. `solve`: move, join and divide in the notebook, and choose x, as in
      ADR 0137.
   5. `compare`: the notebook example solved both ways, one above the other
      (two columns do not fit 320 px), each in three lines:
      `3x + 2x = 30 → 5x = 30 → x = 6` and
      `(1/2)x + (1/3)x = 5 → (5/6)x = 5 → x = 6`. Question: "¿En qué camino
      hay que sumar fracciones de distinto denominador?". Options: "Con las
      fracciones" (right), "Con el m.c.m.". Feedback: "Con el m.c.m. todos
      los números son enteros: no hay fracciones que sumar."
2. Second practice, less help: `lcm`, `multiply` (the whole equation at once;
   wrong options: the whole number not multiplied, and only one side
   multiplied), `solve` and `check`. The pair of denominators is chosen at
   random from the whole list, so `lcm` is a real choice.

**Numbers and edge cases:**

- Numerators are always 1, as in the guide (YAGNI).
- Denominator pairs, l.c.m. 12 or less: `2, 3` · `2, 5` · `3, 4` (the
  l.c.m. is the product) · `2, 4` · `2, 6` · `3, 6` (the larger one) ·
  `4, 6` (neither: 12). Either order. The two denominators always differ
  (equal ones are 1.17).
- x is a multiple of the l.c.m., not 0, from −36 to 36, so every term
  becomes whole. The whole number `w` is computed from x and must be whole,
  not 0, from −9 to 9; if not, x is chosen again.
- After multiplying, every number is whole and none is above 108 (12 × 9).
- First practice: the right fraction is positive, the left denominator is
  the smaller (bigger fraction on the left), and x is positive. So the
  joined number and x are positive, as in the example and item a.
- Second practice: the right fraction may be negative (as in the example)
  and x any sign. The joined number may be 1 or −1: `x = 6` comes directly,
  or `−x = 6` → `x = −6`, as in item c (hidden 1, ADR 0114).
- The example and the three task items are never generated.
- No wrong option equals the right one: the `lcm` list skips repeats; `3x`,
  `(6/12)x` and `12x` always differ; `w` is never 0, so `−30`, `−5` and `30`
  differ.
- Fractions are written as the app writes them (ADR 0100), and every
  expression keeps together: hard spaces and the `keepTogether` test. The
  equation with the l.c.m. in front is written at body size, on one line;
  checked at 320 px.

## Alternatives considered

- **Keep the fractions, as in 1.17:** no new step, but unlike denominators
  need `1/2 + 1/3 = 5/6`, the step that loads memory and raises errors.
  It stays as the comparison, not as a practised way.
- **Let the pupil choose either way:** two methods to practise at once is too
  much; one rule, and the comparison shows why it was chosen.
- **Accept the product (8 in item b) as right:** it works, but bigger
  numbers, and the guide asks for the l.c.m. It is a wrong option whose
  explanation says it works but gives bigger numbers.
- **Prime factorisation for the l.c.m.:** the guide uses lists of multiples;
  with denominators up to 6 the lists are short.
- **Mix in decimal equations (1.15, 1.16) in the second practice:** the same
  rule, but `lcm` would then need decimal options too. Left out (YAGNI).

## Consequences

- The 1.16 template shape is reused: `lcm` takes the place of `factor`;
  `solve` and `check` are reused. New single steps: `lcm`, `fraction-term`,
  `compare`.
- Answers ADR 0139: from 1.18 on, decimals and fractions are removed first.
- 1.21 (`(x − 2)/3 = (x + 4)/6`) follows the same rule; its ADR adds only the
  parenthesis around the top.
