# 0099. Variables in a box, and choosing an expression

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Unit 2, exercise 1.2 is the first time letters stand for numbers: "¿Cuál es
el precio de y camisetas si cada una cuesta 90 lempiras?" The answer is
`90 × y (lempiras)`.

Two problems:

1. **The letter "y" is also the Spanish word "and".** The book uses italics,
   but italics are hard to see on a small phone, and a 7th grader does not
   know that convention. Exercise 1.3b has both in one sentence: "el precio
   total de y camisas … y z camisetas".
2. **The answer is not a number.** Students are used to computing ("180").
   Here they must leave the operation written. No practice type asks for an
   expression yet.

The book (Ejemplo 1.2) teaches it with a table: 1, 2, 3 … n notebooks cost
20 × 1, 20 × 2, 20 × 3 … 20 × n.

## Decision

**1. Every variable is written with the HTML `<var>` element and drawn as a
small box.**

```js
prompt: '¿Cuál es el precio de <var>y</var> camisetas si cada una cuesta 90 lempiras?',
```

The box says what a variable means: a space where a number goes. It is used
everywhere the letter appears (prompts, worked examples, options, feedback),
so the same letter always looks the same. The CSS is written once, with
design tokens only. The conjunction "y" stays plain text.

**2. A new `expression` practice template: the child picks the expression
from options**, like every other practice (no typing).

Steps, from more help to less (Renkl):

1. Worked: the book's table for notebooks at 20 lempiras, ending in 20 × n.
2. "¿Qué operación da el precio de 2 camisetas?" → `90 × 2`. The row for 1
   (90 × 1) is shown.
3. The same with 3 → `90 × 3`.
4. The box takes the place of the number: "y camisetas" → `90 × y`. After
   the answer, said once: "La y en la cajita es una letra que guarda un
   número que no sabemos. Se llama variable."
5. Another item, price and letter, without the table.
6. No help, other numbers.

The wrong options are the real mistakes:

- **price + quantity** (`90 + y`): adds instead of multiplying.
- **price alone** (`90`): forgets the quantity.

Every price and letter comes from the template, never fixed: four different
prices and four different letters, one for each situation (notebooks, shirts,
books, pencils). Steps 2, 3 and 4 share the shirts' price, so the child sees
the same price three times. A retry gets new numbers.

**Edges, said explicitly:**

- **The total is never an option** in the number steps ("180"): it is also
  true, so it would confuse. That is why the question asks for the
  operation, not the price.
- **Equivalent forms are never wrong options** (`y × 90`, `90y`).
- **Letters:** never `x` (the book warns it looks like `×`). Our own steps do
  not use letters that are also Spanish words (`a`, `e`, `o`, `u`, `y`); only
  the book's own text keeps its `y`. All steps use letters like `b`, `c`,
  `m`, `n`, `p`, `t`.
- **Numbers:** prices are whole lempiras, multiples of 5 from 15 to 150;
  quantities from 2 to 9.

## Alternatives considered

- **Italics only (like the book):** almost invisible on a small screen, and
  relies on a convention the child does not know.
- **A color for variables:** color alone fails for color-blind children and
  adds one more thing to remember.
- **Rewording to avoid the conjunction:** the book's text is what the child
  sees in class; the box fixes it without changing the words.
- **Typing the expression:** needs a keyboard with `×` and letters on a
  simple phone, and many equivalent forms to accept. Picking keeps the focus
  on the idea.

## Consequences

- One small CSS rule serves every variable in units 2 and later.
- Exercise 1.1 (seats) already ends with "4 × a + 2": its `a` should get
  `<var>` too, so the first letter the child sees already has the box.
- Exercise 1.3 can reuse the `expression` template with two items
  (`80 × c + 20 × d`).
- Revisit when expressions get longer (like terms, equations): picking from
  options may then show too much of the answer.

## Update (2026-12-09): the box is a scaffold, not forever

The box is for learning what a variable is (exercises 1.2 to 1.5). From
exercise 1.6 on ("Escribir productos"), letters are written plain: `6t`,
`ab`, `k³`. In a product the box gets in the way (it touches the number next
to it) and the student already knows that a letter holds a number.
This is the same idea as worked examples fading (Renkl): less help as the
student learns.
