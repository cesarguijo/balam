# 0083. Times (-1) as a mirror on 0

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 3.3 multiplies by +1 and by -1. The child already knows the sign law
(ADR 0081, 0082), so the only new idea is: times (+1) changes nothing, times
(-1) gives the opposite number.

## Decision

Exercise 3.3 has a practice of template `signs` with six questions, no new
template code:

1. Worked example: the arrow on +3. The child taps "Poner el espejo" (a button,
   like the taps of ADR 0080), the flipped arrow shows and then the options.
   Where is its reflection? (must be right). The case has `mirror: true`.
2. A similar one, backwards: the arrow on -4, with the same button.
3. The rule in words: times (-1) gives the opposite number.
4. The numbers, with the rule as a hint: (-1) × (+7). The book mixes both
   orders on purpose.
5. Times (+1): (+5) × (+1), with the rule as a hint.
6. Mixed in (interleaving, Rohrer): (-3) × (+2), neither by 1 nor by -1, so the
   child looks at the signs instead of always flipping.

Before the button, there is no mirror and the line has only the side of the
arrow (0 to +5 for an arrow on +3). When the child taps, it looks like a real
mirror was put on 0:

- A glass covers the whole other side, and the line goes on inside it, a little
  paler than the real one.
- It reflects everything at once, as a real one: the line and the arrow. The
  reflected arrow has the same color, since it is the same arrow.
- White streaks of shine go over the reflection, so it reads as behind glass.
- The numbers stay under the glass and readable. In a real mirror they would
  be written backwards, and that would confuse the child.

Since a mirror always reflects the arrow, questions 1 and 2 both start without
the mirror and have the button. The illustration `number-line-mirror` has only one
option, `placed`. Times 0 (3.4) is a separate practice: one idea
at a time.

## Alternatives considered

- **Dragging the mirror:** more JavaScript, and the attention goes to the
  gesture, not to the idea. A button is one tap and no animation.
- **Only numbers and the rule:** shorter, but the child would memorize "change
  the sign" with no picture of why.
- **Times 0 in the same practice:** a second new idea in a short practice.

## Consequences

The mirror can be reused if the child later sees the opposite of an opposite.
