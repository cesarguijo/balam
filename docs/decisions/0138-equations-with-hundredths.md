# 0138. Equations with hundredths: choose 10 or 100 first (exercise 1.16)

- **Date:** 2026-12-14
- **Status:** accepted

## Context

Exercise 1.16 of unit 3 (page 76, Teacher's Guide page 96, Example 1.18)
follows 1.15 (ADR 0137):

```
a) 4x + 5 = 2 + 3.25x          x = −4
b) 2 + 1.25x = 10 − 2.75x      x = 2
Example 1.18: −0.2x + 0.15 = −0.25x    x = −3
```

The procedure is the one of 1.15. What is new is a **choice**: multiply by
10 or by 100, looking at the term with the most digits after the point. The
guide asks it: "¿Por qué número se debe multiplicar a ambos lados de la
ecuación?". In the example tenths and hundredths are mixed
(`−0.2x × 100 = −20x`), and in item a three of the four terms are whole
numbers that are multiplied too (`400x + 500 = 200 + 325x`).

Research (details in [investigacion.md](../investigacion.md), "Ecuaciones con
centésimas"):

- Typical new mistakes: choosing 10 out of habit (what 1.15 practised), so
  decimals are left (`0.15 × 10 = 1.5`); a tenth times 100 moved only one
  place (`0.2 × 100 = 2`); a whole number with one zero short
  (`5 × 100 = 50`) or forgotten. The mistakes of 1.12 to 1.15 come back.
- After ×100 the numbers are big (`400x − 325x`, `−300 ÷ 75`). Big numbers
  load working memory and raise errors in other steps, such as the sign
  (Anderson, Reder and Lebiere, 1996).
- Choosing is what is learnt: if every equation asks for ×100, the pupil
  decides nothing. Mixing kinds of problem teaches to choose the strategy
  (Rohrer, interleaved practice).
- With high element interactivity, the elements are learnt first alone and
  then together (Ayres, 2006; Pollock, Chandler and Sweller, 2002).

## Decision

**The same rule as 1.15, with one more question at the start:** "count the
digits after the point in the term that has the most; one digit → 10, two
digits → 100". No thousandths (the guide mentions 1000; the task never uses
it).

**Key idea, in one line each:**

- Two digits after the point → ×100: `0.25 × 100 = 25` (the digits move two
  places).
- A tenth also moves two places; the missing digit is a 0:
  `0.2 = 0.20` (twenty hundredths), so `0.2 × 100 = 20`.
- A whole number gets two zeros: `5 × 100 = 500`.

**The 100 goes in front, as a parenthesis**, as the 10 did in ADR 0137:
`100(−0.2x + 0.15) = 100(−0.25x)`. The curved arrow of ADR 0134 is reused.

**Notebook example:** Example 1.18 of the guide (not a task item), with the
five step labels of 1.15:

```
       −0.2x + 0.15 = −0.25x
100(−0.2x + 0.15) = 100(−0.25x)   1 Multiply by 100: two digits after the point
         −20x + 15 = −25x          2 Remove parentheses: the 100 multiplies every term
       −20x + 25x = −15            3 Move
                5x = −15           4 Join
                 x = −15 ÷ 5       5 Divide
                 x = −3
```

**Practice** (extends the 1.15 template; numbers always generated, one
problem per practice: `sameNumbers`, ADR 0135). The equation is
`0.tx + 0.dd = 0.hhx + w` (or with the sides swapped): a tenth with x, a
decimal number, a hundredth with x and a whole number, as in the example
plus the whole numbers of item a.

1. First practice, each kind of term alone, then the known steps at once.
   The term being multiplied is marked, with the curved arrow from the 100.
   1. `factor`: "¿Por cuánto multiplicas?". Options: `100`, `10` (habit of
      1.15), `1000`. The explanation points to the hundredth.
   2. `hundredth`: `100 × 0.25x`. Options: `25x`, `2.5x` (one place, as
      with ×10), `0.2500x` (zeros added).
   3. `tenth`: `100 × 0.4x`. Options: `40x`, `4x` (one place), `0.400x`
      (zeros added). The explanation shows `0.4 = 0.40`.
   4. `whole`: `100 × 2`. Options: `200`, `20` (one zero short), `2`
      (forgotten).
   5. `solve`: move, join and divide in the notebook, and choose x, as in
      ADR 0137.
2. Second practice, less help: `factor`, `multiply` (the whole equation at
   once; wrong options: only the decimal terms multiplied, and only one side
   multiplied), `solve` and `check`. Here the equation is **at random a 1.15
   one (tenths, ×10) or a 1.16 one (hundredths, ×100)**, so `factor` is a
   real choice. The tenths kind reuses `decimalNumbers` as it is.

**Numbers and edge cases** (the numbers are kept as whole hundredths, as 1.15
keeps whole tenths, so no rounding can happen):

- Hundredths with x always end in 5 (`0.15`, `0.25` … `0.95`), as every
  hundredth in the guide does (`0.15`, `0.25`, `1.25`, `2.75`, `3.25`). So
  the number glued to x after joining ends in 5, and it is kept to 5, 15 or
  25 (either sign). The pupil divides by 5, 15 or 25, never by 75: the
  arithmetic stays small and the attention stays on the new step.
- The tenth with x has one digit, never 0 (`0.1x` to `0.9x`). The decimal
  number `0.dd` is below 1 and is written with one digit when it ends in 0
  (`0.30` → `0.3`). The whole number `w` is from 1 to 9 (either sign) and
  never 0, so a whole number to multiply always exists.
- All decimals in one equation are different (no `0.25x` and `0.25`), so the
  marked term is never ambiguous.
- After ×100 every number is whole, none is 0, and all are below 1000.
- Solutions are whole numbers from 1 to 9 (either sign), never 2, 3 or 4 in
  absolute value (the task and the example), as in 1.15. The task items are
  never generated.
- First practice: the joined number and x are positive. Second practice: any
  sign, so the pupil may divide by a negative, as in 1.12.
- The joined number is never 1 or −1 (it always ends in 5).
- No wrong option equals the right one: the tenth is never 0, so `4x` and
  `40x` differ; `w` is never 0, so `20`, `2` and `200` differ.
- The equation with the 100 in front is wider than a 320 px screen at the
  size of the question (353 px of 272). It is written at body size, on one
  line; it is never broken in two.
- Every decimal expression keeps together (`0.25x`, `= −2`): hard spaces and
  the `keepTogether` test.

## Alternatives considered

- **Every equation asks for ×100:** simpler to build, but the pupil never
  chooses, and choosing is the new skill.
- **The guide's own numbers (joined numbers like 75 or 400):** the same as
  the board, but `−300 ÷ 75` adds arithmetic load that pulls errors into the
  sign steps. The notebook keeps the guide's example; only the practice
  numbers are kept small.
- **Simplify the big equation by a common factor (`400x = 800` ÷ 100):** a
  new rule the guide does not teach in this class.
- **Hundredths that do not end in 5:** more variety, but joined numbers like
  23 and divisions like `69 ÷ 23`; it buys nothing for this exercise.

## Consequences

- The 1.15 template grows a `factor` step and a second number kind
  (hundredths); `solve` and `check` are reused.
- The second practice mixes 1.15 and 1.16 on purpose: it is also spaced
  review of 1.15.
- The pupil only sees hundredths ending in 5. If the teacher notices pupils
  who stop at "ends in 5", allow other endings with a joined number still
  kept small.
- Thousandths (×1000) are not practised. Revisit if a later class uses them.
