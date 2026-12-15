# 0136. Parentheses on both sides and a negative number outside (exercise 1.14)

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.14 of unit 3 (page 75, Teacher's Guide page 95, Example 1.16)
follows 1.13 (ADR 0134):

```
a) 5(3x − 2) = 2(x + 3) − 3          x = 1
b) 5 − 4(3x + 1) = 1 + 4(2x + 20)    x = −4
```

It brings three new things at once: parentheses on both sides, a negative
number outside (in item b hidden as a subtraction, `5 − 4(…)`), and a new
step before moving terms: **join the loose numbers of each side**
(`5 − 12x − 4` → `1 − 12x`). Item b is the longest equation of the series.

Research (details in [investigacion.md](../investigacion.md), "Paréntesis en
los dos lados y número negativo afuera"):

- With very high element interactivity, the elements are learnt first alone
  and then together (Pollock, Chandler and Sweller, 2002; Ayres, 2006).
- Sign errors cluster in the second product and the second bracket (Ayres,
  1995, 2001).
- Real mistakes: separating the minus from its number (`5 + 4(…)`),
  subtracting first (`5 − 4(…)` → `1(…)`), multiplying only the first term by
  the negative (`−12x + 4`), multiplying the loose number outside too
  (`2(x + 3) − 3` → `2x + 6 − 6`), and joining a number without its sign.

## Decision

**One order**, the guide's: remove the parentheses, join each side, move,
join, divide. No second method in the most loaded exercise of the series.

**Key idea:** the minus goes with its number, nothing is subtracted first, and
`−4(3x + 1)` is four copies of `(3x + 1)` in the mirror (the image of class
47, so no new model).

**Notebook example:** Example 1.16 of the guide (not a task item),
`4(x − 2) + 1 = −5(x − 5) − 5`, with five step labels.

**Practice** (template `both-parentheses`, numbers always generated, one
problem per practice: `sameNumbers`, ADR 0135). The equation is
`j(rx + s) + R = L − m(px + q)`.

1. First practice, each new idea alone, then the known steps at once:
   1. `which`: what multiplies the parentheses? The `− m` is marked. Options:
      `−m`, `m` (the minus separated) and `L − m` (subtracted first).
   2. `first`: `(−m) × px`, with the curved arrow of ADR 0134.
   3. `second`: `(−m) × (q)`, the result with its sign in sight (`+3`).
   4. `other`: the positive parentheses at once (already practised in 1.13).
      Wrong options: only the first term multiplied, and the loose number
      multiplied too.
   5. `join`: the loose numbers of each side. Wrong options: one number
      joined without its sign, on each side.
   6. `solve`: move, join and divide in the notebook, and choose x. These
      steps are mastered since 1.12, so they are asked once (expertise
      reversal). The wrong answer shows the three steps.
2. Second practice, less help: `expand` (both parentheses at once; wrong
   options: the second sign lost, and `L − m` subtracted first), `join`,
   `solve` and `check` (on the joined equation, as in 1.13).

**Numbers and edge cases:**

- The negative side is always the right one, with the loose number first
  (`L − m(…)`, the hard form of item b). The other side always has its loose
  number after the parentheses (`2(x + 3) − 3`, item a). This keeps the
  joined equation in the form the 1.12 steps already write (`ax + b = d + cx`).
- Solutions 2, 5, 6, −2, −3 and −5: never 0, nor 1 and −4 (the task) nor 3
  (the example). The task item b is never generated.
- The number outside is never the one glued to x (`3 × 3x`), `L ≠ m` and
  `L ≠ 2m`, so the three options of `which` differ.
- No loose number is 0 after joining, and no wrong option equals the right one.

## Alternatives considered

- **Every step as its own question (move, join, divide too):** ten screens,
  too long, and those steps are already mastered.
- **Negative side on either side:** the moved equation would have to be
  written in a new form; left for later if pupils learn "the negative is on
  the right".
- **Check in the equation with parentheses:** better, but longer; kept as in
  1.13.

## Consequences

- The `solve` step is new in the 1.12 template: it asks x directly and shows
  the whole notebook.
- Pupils never see the negative number first on its side (`−5(x − 5) − 5`)
  in the practice, only in the notebook example.
- To try it: `familia18` / `secret123`, child Gabriel.
