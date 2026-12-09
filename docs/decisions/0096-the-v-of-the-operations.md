# 0096. The V of the operations

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.13 (ADR 0095) first marked in amber the operation that goes first,
with text lines: "3 + 4 × 5 = 3 + 20 = 23". At 320 px it was hard to read:
the operation broke across two lines and the explanation was one long
sentence. Students in class join with two lines the numbers they operate, and
the lines meet in a V with the result under the point.

## Decision

Draw that V (illustration `vee`), following the long division (ADR 0090): a
pure function says where each cell goes (`veeCells`, tested) and
`illustration.js` draws it in a CSS grid.

- Each piece of the operation has its own column. A step joins two numbers
  with two lines; the result goes under them and covers the columns of what it
  replaces, so the next V is wider. What is not operated is copied down.
- Parentheses and brackets go away with their result, and the lines touch only
  the numbers.
- Two steps in the same row make two Vs, as the book does with two
  multiplications.
- A step question shows the V with a "?" at the tip (amber, like the
  notebook's highlighter); answered, the "?" becomes the result. A worked
  example shows the whole V before asking. The questions ask "¿Qué va en la
  punta de la V?"
- The screen of the practice does not change: the question gives an
  `illustration`, `answeredIllustration` and `solutionIllustration`.
- The reader says the operation, and the result only when it is solved.

**The position does not teach the order.** If the operation to do first is
always the first one written, the child learns "first I read, first I do",
which is the mistake the exercise is about. So in 3.13 it is at the end
(3 + 4 × 5, 5 × (3 + 4)) or in the middle (15 ÷ (7 - 4) + 6 × 2), and only the
last question starts with it, as in the book. The hints say "estén donde
estén". The example of the task, 18 ÷ (7 - 4) + 3 × 5, is built the same way.

Replaces the amber marks and the lines of ADR 0095 for this exercise.

## Alternatives considered

- **Text lines with marks (ADR 0095):** it needs reading a sentence and
  following a mark; the V shows what joins what, without words.
- **Measuring the numbers with JavaScript to place the lines:** more code. The
  grid and one SVG per leg are enough, with no script.

## Consequences

The 3.13 practice uses the V. The model of the notebook in the task screen is
still text lines: a V there would need `notebookExample` to accept a drawing.
The V can be used in 3.5 and 3.12 later. The longest operation, with 13
pieces, fits at 320 px; check it on a real phone.
