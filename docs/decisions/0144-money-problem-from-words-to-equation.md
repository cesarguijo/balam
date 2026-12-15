# 0144. Money problems: build the equation from a bar drawing, piece by piece

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Exercise 2.1 of unit 3 (page 79, Teacher's Guide page 99, Example 2.1) is the
first word problem of the unit:

```
Example 2.1: 3 cuadernos + 2 lápices a 7 lps = 41 lps    3x + 14 = 41    x = 9
Exercise 2.1: 3 lápices + 1 cuaderno de 15 lps = 45 lps  3x + 15 = 45    x = 10
Extra (guide): 2 cuadernos + 1 bolígrafo de 15 = 75 lps  2x + 15 = 75    x = 30
```

The guide solves it in five named steps: 1) draw, 2) given and wanted data,
3) name the unknown with x and write the rest with x (`3 cuadernos → 3x`),
4) the equation, first in words and then in symbols, 5) solve. The answer is
a sentence with the unit. After the example the guide says the step names are
no longer needed: the guide itself fades the help.

Research (details in [investigacion.md](../investigacion.md), "Problemas con
dinero: del enunciado a la ecuación"):

- **Solving is not new; writing the equation is.** `3x + 15 = 45` is the
  kind practised since 1.8. Pupils solve such equations well but struggle to
  write them from a simple story (Rodríguez-Domingo et al., 2015).
- **Composition effect** (Heffernan and Koedinger, 1997, 1998): a pupil who
  writes `3x` and `something + 15` correctly fails to join them into
  `3x + 15`. So the equation is built in pieces.
- **Bar drawing** (Singapore model method; Ng and Lee, 2009): equal boxes for
  the unknown, one box for the known price, a bar for the total. It is step 1
  of the guide, and it shows that `3x` is three equal boxes, not `x + 3`.
- **Verbal advantage** (Koedinger and Nathan, 2004): in simple problems many
  pupils find the answer without an equation (`45 − 15 = 30`,
  `30 ÷ 3 = 10`). That is not a mistake; each step of the equation is one
  step of that sum, and the feedback says so.
- **Frequent mistakes:** x names another quantity (the price of the 3 pencils,
  of the notebook, or the total); forgetting to multiply (`x + 15 = 45`);
  adding the data (`3 + x + 15 = 45`); the number multiplies the wrong thing,
  following the word order (Clement's reversal error: `15x + 3 = 45`);
  answering 30, the price of the 3 pencils; an answer without the unit or a
  check. Keywords ("y" means add) work in fewer than half of one-step
  problems; Balam does not teach them.

## Decision

**The help goes to writing the equation; solving goes almost bare.** The
equation is built in three questions, each about one piece of the bar
drawing, and the answer is read back in the story and checked.

**Key idea, in one line each:**

- x is the price of **one** of the equal things.
- Three equal things cost `3x`: three equal boxes.
- What they cost plus the other thing equals what was paid.

**Notebook example:** Example 2.1 of the guide (not the task). Each line
carries the guide's step as its purpose label (ADR 0130, rule 6):

```
[x][x][x][7][7]  ← 41 lps                  1 Dibujar
x: precio de un cuaderno                   2 Nombrar con x lo que buscamos
3 cuadernos: 3x   ·   2 lápices: 2 × 7 = 14
3x + 14 = 41                               3 Escribir la ecuación:
                                             cuadernos + lápices = total
3x = 41 − 14                               4 Quitar lo que costaron los lápices
3x = 27
x = 9                                      5 Repartir entre los 3 cuadernos
Cada cuaderno vale 9 lempiras.             6 Responder con la unidad
3 × 9 + 14 = 41 ✓                          7 Comprobar en el problema
```

**The bar drawing:** a row of boxes made with HTML and CSS (no image, no
JavaScript drawing). `n` equal boxes for the equal things, one box for the
known price, and a bar above them all with the total. **Not to scale**: the
equal boxes share one width and the known box has another, so the drawing
does not give the answer away and the code stays simple. The box that the
question talks about has the focus outline (ADR 0130, rule 2).

**Practice** (numbers always generated, one problem per practice:
`sameNumbers`, ADR 0135). The statement comes from a template:
"{nombre} compró {n} {cosas} y {un objeto} de {c} lempiras. Si pagó por todo
{T} lempiras, ¿cuánto vale cada {cosa}?". The order of the two purchases
changes at random, so the pupil cannot copy the word order.

1. First practice, with the drawing on every screen:
   1. `unknown` (new): "¿Qué representa la x?". One equal box has the
      outline and a `?`. Options: "El precio de un lápiz" (right), "El precio
      de los 3 lápices", "El precio del cuaderno", "Lo que pagó en total".
      Wrong ("de los 3 lápices"): "La x es lo que vale una caja. Los 3 lápices
      son 3 cajas iguales."
   2. `group` (new): "¿Cómo escribes lo que costaron los 3 lápices?". The
      equal boxes now read `x` and all of them have the outline. Options:
      `3x` (right), `x + 3`, `x`. Right: "3 cajas de x: x + x + x = 3x."
   3. `equation` (new): "¿Cuál es la ecuación?". Each piece of the right
      option sits under its boxes (contiguity, Ginns 2006). Options:
      `3x + 15 = 45` (right), `x + 15 = 45` (the 3 forgotten),
      `3 + x + 15 = 45` (the data added), `15x + 3 = 45` (the number
      multiplies the wrong thing). Wrong ("x + 15"): "Así solo pagó un
      lápiz. Compró 3: 3x."
   4. `solve`: reused (move, join and divide in the notebook, and choose x).
      Feedback ties each line to the sum: "3x = 45 − 15: quitar lo del
      cuaderno. Quedan 30 lempiras para los 3 lápices."
   5. `answer` (new): "¿Cuánto vale cada lápiz?". Options: "10 lempiras"
      (right), "30 lempiras" (the 3 pencils), "15 lempiras" (the notebook).
      Then `check`, reused, in the story: `3 × 10 + 15 = 45`.
2. Second practice, less help: a new problem, **no drawing in the
   questions**. Steps: `equation`, `solve`, `answer` and `check`. A wrong
   `equation` answer shows the drawing in the feedback, with the missing
   piece marked.

**Numbers and edge cases:**

- `n` (equal things) from 2 to 5. `x` (one price) whole, from 5 to 40. `c`
  (known price) whole, from 10 to 80. `T = n·x + c`, at most 250.
- `c ≠ x` and `c ≠ n·x`, so the three `answer` options differ. `c ≥ 10 > n`,
  so `15x + 3` never equals the right equation. `n ≥ 2`, so `x + c = T`
  gives a different x and "30 lempiras" differs from "10 lempiras".
- The right equation follows the order of the statement: with the notebook
  first it is `15 + 3x = 45`. The wrong options follow the same order.
- The task (3, 15, 45), the example (3, 2 × 7, 41) and the guide's extra
  (2, 15, 75) are never generated.
- Objects come from a short list in the catalog, each with singular, plural
  and article (`un cuaderno`, `una regla`). Names come from a short list of
  common first names; never a real pupil's name. All text uses `t('clave')`.
- Every expression and every "45 lempiras" keeps together (hard spaces,
  `keepTogether` test) and fits 320 px; the widest piece is the drawing with
  5 equal boxes and the known box.
- Colours as in ADR 0130: outline for the box or piece the question talks
  about, amber for the operation on both sides in `solve`. No new colour. No
  timer. The statement stays on the screen while the voice reads it (rule 8).

## Alternatives considered

- **The known thing as a product, as in the guide's example** (`2 lápices a
  7 lps → 14`): one more multiplication on top of the new idea. The task does
  not ask it; the pupil sees it in the notebook example (YAGNI).
- **A bar drawn to scale:** looks more exact, but measuring gives the answer
  and it needs JavaScript to compute widths.
- **Teach keywords** ("y" means add, "por todo" means total): they fail in
  most problems and hide what each number means.
- **Ask for the equation at once, no pieces:** it is where the composition
  effect makes pupils fail; the second practice does it, after the pieces.
- **Ask the pupil to type the equation:** a keyboard with letters and signs
  costs more on a simple phone, and choosing among real mistakes already
  teaches the difference (Booth et al., 2013).

## Consequences

- New steps `unknown`, `group`, `equation` and `answer`, each with its pure
  function and tests first. `solve` and `check` are reused. Check that
  `solve` accepts the number before the x term (`15 + 3x = 45`); if it does
  not, add that case with its test.
- One new template that returns the statement pieces, the right and wrong
  options, and the marked versions each screen needs (ADR 0130).
- A new component for the bar drawing, made only with tokens; it is likely
  to return in 2.3 and 2.4.
- The seed (`scripts/seed-emulator.js`) gets exercise 2.1.
- 2.2 (sharing out: `9x − 2 = 6x + 7`) has x twice; there the equation is
  easier than the sum (Koedinger, Alibali and Nathan, 2008) and it will need
  its own drawing.
