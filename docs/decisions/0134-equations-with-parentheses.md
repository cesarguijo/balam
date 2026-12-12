# 0134. Exercise 1.13: equations with parentheses

- **Date:** 2026-12-12
- **Status:** proposed

## Context

Exercise 1.13 of unit 3 (page 75, Teacher's Guide page 94, Example 1.15) adds
one new step before the procedure of 1.12 (ADR 0133): **remove the
parentheses** with the distributive property.

```
a) 3(5x − 4) = 10x + 8     x = 4
b) 3(x − 2) = −x + 6       x = 3
c) 4x − 2 = 3(x + 1)       x = 5   (the guide prints it as "b) x = 5")
```

The number outside is always positive. A negative number outside
(`−5(x − 5)`) and parentheses on both sides come later (Example 1.16,
exercise 1.14).

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
paréntesis"):

- Sign errors cluster in the **second** product of the bracket. They come from
  working memory overload, not from not knowing the rule (Ayres, 2001).
- Practising each product on its own lowers the load and helps pupils with low
  prior knowledge. The help must then fade (Ayres, 2006; Kalyuga).
- Typical mistakes: multiplying only the first term (`15x − 4`), losing the
  sign of the second term (`3x + 6`), adding instead of multiplying (`8x − 4`).

## Decision

**One rule:** remove the parentheses first, as the guide does. No "divide
first" method.

**Notebook example** (Example 1.15 of the guide, not one of the task items),
with four step labels:

```
2(x − 3) = −x + 9
 2x − 6 = −x + 9       1 Remove parentheses: the 2 multiplies both terms
2x + x = 9 + 6         2 Move
    3x = 15            3 Join
     x = 15 ÷ 3        4 Divide
     x = 5
```

The key idea gives the reason in one line: `2(x − 3)` is two times `(x − 3)`,
so the 2 multiplies both terms.

**Practice** (templates, never fixed numbers):

1. **Remove parentheses**, the new step, with the help fading:
   - First question: two separate questions, `3·x` and then `3·(−2)`. The
     second product is marked in the expression, because that is where the
     mistakes cluster. A curved arrow goes from the number outside to the
     term it multiplies now, so the pupil sees it reach both terms, one at a
     time. Plain CSS, no extra JavaScript.
   - The number outside is never the one glued to x (`3(3x − 7)` would ask
     `3 × 3x`, and the two 3s get confused).
   - Second question: one question, "How does it look without parentheses?",
     with options. The wrong options are the real mistakes listed above.
2. **Move, join, divide:** as in 1.12, with options and less help, on the
   equation without parentheses. The notebook starts with the equation with
   parentheses.
3. **Check:** only in the second question (the first one is already longer),
   on the equation without parentheses.

**Numbers and edge cases:**

- The number outside the parentheses is positive (2 to 5). It may repeat a
  multiplier of the task (3 or 4); the other numbers and the solutions (3, 4,
  5) of the task are not used.
- Never `1x` or `−x` on the side without parentheses: the 1.12 steps write
  `1x`, and that case is not what 1.13 practises.
- The sign inside the parentheses is mixed: `+` and `−`.
- The parentheses go on the left or on the right (item c), so the pupil looks
  for the parentheses and not for "the left side".
- Some equations end with `1x` after joining (item c): the answer is read
  directly, with no division. The feedback says so.
- After joining, the number glued to x is always **positive** in 1.13. The
  negative case was practised in 1.12. Keeping it out here limits what the
  pupil holds in mind while the new step is learnt.
- The solution is a whole number.

## Alternatives considered

- **Divide first** when possible (Rittle-Johnson and Star, 2007): more
  flexible, but a second rule, and it does not work when the other side is not
  divisible (item b).
- **A single question for the whole bracket from the start:** less code, but
  it puts both products in mind at once, which is where low-knowledge pupils
  fail (Ayres, 2001, 2006).
- **An area model (rectangle) for the distributive property:** subtraction
  inside the bracket is hard to draw, and it adds a new picture for one step.
  The "three times `(x − 2)`" sentence is enough.

## Consequences

- A new practice type, `parentheses` (`fillParenthesesTemplate`), that does
  the three new steps and hands the rest to the 1.12 one. The numbers come
  from `parenthesesNumbers` and `expandedNumbers` in `transpose.js`.
- The 1.12 divide step learnt one case: when only `x` is left, nothing is
  divided and the feedback says so.
- Every expression uses non-breaking spaces; a test checks it.
- To check on a real phone: do pupils still make the second-term mistake in
  the second question, once the two-step help is gone? If many do, keep the
  two steps for one more question and update this ADR.
