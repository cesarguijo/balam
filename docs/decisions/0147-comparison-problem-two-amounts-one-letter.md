# 0147. Comparison problems: two amounts, one letter

- **Date:** 2026-12-15
- **Status:** proposed

## Context

Exercise 2.4 of unit 3 (Teacher's Guide page 102, Example 2.4) is the last
class of lesson 2:

```
Example 2.4: 6 apples + 10 pears = 140 lps, a pear costs 6 more
             6x + 10(x + 6) = 140    x = 5, a pear costs 11
Exercise 2.4: two ribbons, the green one is 10 cm longer, together 100 cm
             x + (x + 10) = 100      x = 45, the green one is 55
Extra (guide): three numbers, each one double the one before, sum 70
             x + 2x + 4x = 70        x = 10
```

Solving is not new: a parenthesis with + in front (unit 2) and the
distributive property (1.13, ADR 0134). As in 2.1 to 2.3 (ADRs 0144 to
0146), the help goes to **writing the equation**. One thing is new: **two
unknown amounts and only one letter.** x names the smaller amount, the other
one is written with it (`x + 10`), and the answer has two amounts.

Research (docs/investigacion.md, "Problemas de comparación"):

- **Word order** (Lewis and Mayer, 1987): when the statement gives the
  relation the other way round ("the yellow one is 10 cm shorter"), reversal
  errors rise, more with "less than" than with "more than". The book only
  uses "more than", in the consistent order.
- **A letter is a number, not a label** (MacGregor and Stacey, 1993): many
  pupils read `x` as "the yellow ribbon" and not as "the cm of the yellow
  ribbon" (static comparison), which causes reversals.
- **Comparison bar model** (Singapore; Ng and Lee, 2009): two bars from the
  same edge; the longer one is the shorter one plus a piece. Ribbons are
  already bars.
- **Sum and difference** as a bridge: cut the extra piece from the long one;
  two equal ones are left: `(100 − 10) ÷ 2 = 45`. It is exactly
  `2x = 100 − 10`.
- **Frequent mistakes:** x on the long one and `+ 10` on the short one;
  forgetting one amount (`x + 10 = 100`); the same x for both
  (`x + x = 100`); `10x` for "10 more"; halving the total and then adding the
  difference (50 and 60, which add to 110); `2x = 100 + 10`; answering one
  amount or swapping them; `10(x + 6) = 10x + 6` in the example.

## Decision

**x is the smaller amount, and the long bar is the short bar plus a piece.**
The equation says that both bars together make the total.

**Key idea, in one line each:**

- x is the **smaller** amount: the one the other is compared with.
- The other one is x plus the difference: `x + 10`.
- Both together make the total: `x + (x + 10) = 100`.
- The answer gives **both** amounts.

**Notebook example:** Example 2.4 of the guide (not the task). It is the only
place with groups (`10(x + 6)`); the practices use one of each, like the
task. Each line carries its purpose label (ADR 0130, rule 6):

```
Si una manzana valiera 4 lps:             1 Probar con un número
  una pera: 4 + 6 = 10
  6 × 4 + 10 × 10 = 124 ≠ 140
x: precio de una manzana                  2 Nombrar con x la cantidad menor
  manzana [ x ]                           3 Dibujar: la pera es una
  pera    [ x ][6]                          manzana más 6
6 manzanas: 6x                            4 Escribir cada cantidad con x
10 peras:   10(x + 6)
6x + 10(x + 6) = 140                      5 Escribir la ecuación
6x + 10x + 60 = 140                       6 Quitar el paréntesis
16x = 140 − 60                            7 Juntar las x y los números
16x = 80
x = 5                                     8 Repartir
Una pera: 5 + 6 = 11                      9 Calcular la otra cantidad
Una manzana vale 5 lempiras               10 Responder las dos
y una pera vale 11 lempiras.
6 × 5 + 10 × 11 = 140 ✓                   11 Comprobar
```

The trial number (4) is never the answer, and its total is not 140: this
shows what x must do. The drawing of step 3 is `compare-bar` (below),
without the card, not to scale.

**The drawing (`compare-bar`):** HTML and CSS only (no image, no emoji). Two
rows that start at the same left edge, each labelled with its name ("cinta
amarilla", "cinta verde"). The short row is one bar; the long row is the same
bar plus a piece labelled with the difference. A brace on the right spans
both rows: "juntas: {T} cm". The names of the ribbons are not colours of the
drawing: bars use the neutral token (ADR 0130, one meaning per colour).

- **To scale** only in the first practice (small numbers): the bar widths are
  computed in the template's pure function and passed as a percentage, as
  `chase-bar` does. Both rows then show that the long one sticks out by the
  difference.
- **Not to scale** in the notebook and in the feedback of the second
  practice: both bars share one width and the piece has a fixed width, so
  the drawing does not give the answer away.
- **Cut** state (stage 2): the extra piece gets a dashed border and moves a
  little to the right, separated from the long bar; the two equal bars are
  left. With `prefers-reduced-motion`, it is shown already moved.
- The part the question talks about has the focus outline (ADR 0130,
  rule 2).

**The four stages** (concreteness fading, Fyfe et al. 2014), the same as in
ADRs 0145 and 0146:

| Stage | What the child sees | What it is for |
| ----- | ------------------- | -------------- |
| 1. See | Both bars to scale, a trial number | Understand the story: one is the other plus a piece |
| 2. Discover | The extra piece cut off | The key idea: two equal bars are left |
| 3. Bridge | The same problem, the bars with x | Write each amount and the equation |
| 4. Equation | Large numbers, no drawing | The equation is the way |

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135).

1. First practice: stages 1, 2 and 3, on one small problem about lengths.
   Statement from a template: "{nombre} necesita dos {cosas}, una {nombreA}
   y una {nombreB}. La {nombreB} mide {d} cm más que la {nombreA}. Juntas
   miden {T} cm. ¿Cuánto mide cada una?". Things: ribbons, ropes, boards,
   each with two names from the catalog.
   1. `count` (reused, new options), stage 1, trial number `p`: "Si la
      {nombreA} midiera {p} cm, ¿cuánto medirían juntas?". Options:
      `2p + d` (right), `p + d` (one forgotten), `2p` (no difference).
      Right: "{p} + {p + d} = {2p + d}. No son {T}: la {nombreA} mide
      {más|menos}."
   2. `discover` (reused, new options), stage 2, cut state: "Si a la
      {nombreB} le cortas los {d} cm de más, quedan dos iguales. ¿Cuánto
      mide cada una?". Options: `x` (right), `T / 2` (halving first),
      `x + d` (the long one). Right: "{T} − {d} = {2x}. {2x} ÷ 2 = {x}."
      Wrong (`T / 2`): "Así las dos serían iguales, pero la {nombreB} es
      {d} cm más larga. Primero corta lo de más."
   3. From here on, stage 3. `unknown` (reused, new options): "¿Qué
      representa la x?". The short bar has the outline and an `x`. Options:
      "Los cm que mide la {nombreA}" (right), "Los cm que mide la
      {nombreB}", "Lo que miden juntas", "Los {d} cm de más". Wrong (the
      long one): "Llamamos x a la más corta: así la otra es x más un
      pedazo."
   4. `case` (reused, new options): "¿Cuánto mide la {nombreB}?". The long
      bar has the outline. Options: `x + d` (right), `dx` ("d more" read as
      "d times"), `x − d` (reversed). Wrong (`dx`): "Mide {d} cm más, no
      {d} veces más: x + {d}." Wrong (`x − d`): "La {nombreB} es la larga:
      a la x se le suman {d}."
   5. `equation` (reused, new options): "Juntas miden {T} cm. ¿Cuál es la
      ecuación?". Each piece of the right option sits under its bar
      (contiguity). Options: `x + (x + d) = T` (right), `x + d = T` (one
      forgotten), `x + x = T` (no difference), `x + (x − d) = T` (reversed).
      Wrong (`x + d = T`): "Esa es solo la {nombreB}. Falta sumar la
      {nombreA}."
   6. `solve`: reused. Feedback ties the lines to stage 2: "2x = {T} −
      {d}: cortar los {d} cm de más. Sale x = {x}, lo mismo que al
      cortar."
   `answer` and `check` are left for the second practice, as in ADRs 0145
   and 0146.
2. Second practice (stage 4), less help: a new problem with **large
   numbers**, **no drawing in the questions**. Two contexts at random:
   lengths (as above) and money ("Un {cosaB} cuesta {d} lempiras más que un
   {cosaA}. Juntos cuestan {T} lempiras. ¿Cuánto cuesta cada uno?").
   1. `equation`, same options. A wrong one shows `compare-bar` (not to
      scale) in the feedback, with the missing piece marked.
   2. `solve`, as above.
   3. `answer` (reused, new options): "¿Cuánto mide cada una?". Options:
      "{nombreA}: {x} y {nombreB}: {x + d}" (right), the two swapped, and
      "{T / 2} y {T / 2 + d}" (halving and then adding). Wrong (halving):
      "{T / 2} + {T / 2 + d} = {T + d}, no {T}."
   4. `check` (two lines, both conditions of the story): `{x} + {x + d} =
      {T}` and `{x + d} − {x} = {d}`. "Juntas dan {T} y la {nombreB} es
      {d} más larga."

**Numbers and edge cases:**

- `d` is always **even**, so `T / 2` is a whole number and the halving
  option is believable.
- `0 < d < x`: the long one is never double or more (that is the extra
  exercise, another idea), and the difference is never 0 (two equal
  amounts).
- **Small problem (first practice):** `x` from 15 to 40, `d` even from 6 to
  14, and `x ≤ 3d`, so at 320 px the extra piece is at least a third of the
  short bar and its label fits. Check it on a phone; if "+6" does not fit,
  raise the minimum `d`.
- The trial number is `p = x ± 5` (sign at random), so the trial total is
  sometimes too small and sometimes too big. `p ≥ 10`.
- In the first practice the options are always different: `2p + d`,
  `p + d`, `2p` differ because `p, d > 0`; `x`, `x + d/2`, `x + d` differ
  because `d > 0`; and `2p + d ≠ T` because `p ≠ x`.
- **Large problem (second practice):** lengths: `x` from 50 to 200 cm, `d`
  even from 10 to 80. Money: `x` from 20 to 300 lps, `d` even from 10 to
  100. Always `d < x`.
- Never generated: the task (`x = 45`, `d = 10`) and the example (with
  groups, never generated at all).
- Only "más que" in the consistent order, as in the book. "Menos que", three
  amounts, "el doble" and groups (`6x + 10(x + 6)`) are left out (YAGNI).
- The right equation always puts the short one first: `x + (x + d) = T`.
  `solve` must accept a parenthesis with + in front and then join the x
  (`2x + d = T`). If it does not, add the case with its test.
- Every expression keeps together (hard spaces, `keepTogether` test), in
  particular `x + (x + 10)` and "45 cm".
- Colours as in ADR 0130: outline for the bar the question talks about,
  amber for the operation on both sides in `solve`. The ribbon names are
  text, never colours. No timer. The statement stays on screen while the
  voice reads it.

## Alternatives considered

- **Practise the example's kind (groups: `6x + 10(x + 6)`):** it is the
  lesson's goal in the guide, but it adds the composition of 2.1 and the
  distributive property to the new idea. The task does not ask it; the pupil
  sees it in the notebook example, as in ADR 0144 (YAGNI).
- **Let the pupil choose which amount is x:** both are right, but the long
  one gives `x − 10`, one more sign and one more idea. The app always
  proposes the short one, as the guide does.
- **Teach "(total − difference) ÷ 2" as a method:** a second procedure to
  remember. It appears only as stage 2 and as the meaning of the `solve`
  lines.
- **Reuse `money-bar` or `chase-bar`:** `money-bar` is one row; `chase-bar`
  has boxes per hour and braces for time. A comparison needs two bars from
  the same edge and one sticking-out piece; a flag in either would mix two
  ideas in one component.
- **Ribbons painted green and yellow:** it looks friendly, but a colour
  would get a second meaning (ADR 0130) and decorative detail distracts
  (Rey 2012).
- **"Less than" wording for variety:** it causes most reversal errors
  (Lewis and Mayer, 1987) and the book does not use it.

## Consequences

- No new step names: `count`, `discover`, `unknown`, `case`, `equation`,
  `solve`, `answer` and `check` are reused with new options; their pure
  functions get the new cases and tests first.
- One new template (`compare-small` and `compare`, like `catch-up-small` and
  `catch-up`) with a pure function that returns the statement, both amounts,
  the right and wrong options, the bar widths and the marked versions each
  screen needs; each kind of numbers with its tests (even `d`, `d < x`,
  `x ≤ 3d`, distinct options, never the task).
- One new component, `compare-bar`, made only with tokens: two rows from the
  same edge, an extra piece, a brace for the total, to scale or not, and a
  cut state.
- The catalog gets the things with two names each (ribbons, ropes, boards)
  and the money things; all text uses `t('clave')`.
- The seed (`scripts/seed-emulator.js`) and docs/work-plan.md get the new
  class.
- Revisit after seeing the first screen on a phone: above all, whether the
  extra piece and its label fit at 320 px, and whether the cut is read as
  "two equal ones are left".
