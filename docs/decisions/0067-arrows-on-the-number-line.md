# ADR 0067: Arrows on the number line

**Status:** Accepted

**Context:**
Addition of two integers is easier to understand with a visual model: draw two arrows (jumps) on the number line. The first arrow goes from 0 to the first number; the second arrow starts where the first ends and goes to the sum. This models the associative property visually: (a) + (b) = a + b.

**Decision:**
Children learn to add two integers on a number line (-6 to 6, every number written) in a ladder, one new idea per question, with less help each time (exercises 2.1, 2.2 and 2.4):

| Step | The child | New idea |
| --- | --- | --- |
| `read` | chooses the number of one arrow from 0 | direction is the sign, length is the size |
| `second` | chooses the number of the second arrow | an arrow counts its steps, not where it ends |
| `sum` | chooses the result of two drawn arrows | the end is the sum |
| `finish` | draws the second arrow | it starts at the tip of the first |
| `draw` | draws both | no help |

Each question shows one short hint. When drawing:

1. The first arrow starts at 0. It is drawn by sliding the finger along the line, which feels like tracing it; a tap or ◀ ▶ also work, for whoever cannot slide. This differs from the point of ADR 0064, which is not dragged.
2. "Seguir con la otra flecha" fixes it; the second arrow starts at its tip. "Empezar de nuevo" clears both.
3. "Comprobar" is right only if **each arrow matches its number, in order**. For (+3) + (+2), the arrows +4 and +1 reach +5 but are wrong: they do not show the operation.
4. After a mistake the screen shows the child's arrows and the right ones.

**Consequences:**

- The template type is `'jumps'` (`fillJumpsTemplate`). The answer is both arrows as text, e.g. `'3,2'`, so the practice compares it like any other answer.
- The screen part is `families/screens/practice/jumps-input.js`.
- The drawing is `{ name: 'number-line-jumps', from, to, jumps: [a, b] }`.
