# ADR 0067: Arrows on the number line

**Status:** Accepted

**Context:**
Addition of two integers is easier to understand with a visual model: draw two arrows (jumps) on the number line. The first arrow goes from 0 to the first number; the second arrow starts where the first ends and goes to the sum. This models the associative property visually: (a) + (b) = a + b.

**Decision:**
Children draw two jumps on a number line to add two integers (exercises 2.1, 2.2, 2.4 of lesson 2):
1. The screen shows the number line with tick marks (each square = 1 unit, range -6 to 6).
2. The child taps to place the start of the first arrow (at 0, locked), then drags to set its length.
3. The screen confirms the first arrow and locks it.
4. The child repeats for the second arrow (start is locked at the end of the first).
5. When both arrows are placed, the app checks:
   - Both arrows are non-zero (at least 1 unit each).
   - Their sum equals the answer.
6. If wrong, the child tries again. If right, the app shows the final point where the second arrow ends.

**Consequences:**
- The input type is `'number-line-jumps'` in `practiceTemplate`.
- The illustration is `{ name: 'number-line-jumps', from, to, jumps: [a, b] }`, rendered by the `illustration()` function.
- Reuses the drag-and-release interaction from the number-line-draw tool (ADR 0065).
- Pure logic: `checkJumps(jumps, answer)` validates the two arrows (ADR 0001).
- The hint shows the two arrows as a preview (animated arrows from 0 to the first number, then to the sum).
