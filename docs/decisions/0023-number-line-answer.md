# 0023. Answer by moving a point on the number line

- **Date:** 2026-12-02
- **Status:** accepted; how the point moves and is checked is in 0064

## Context

Some skills are visual: "place -1.5 on the number line" (7th grade, class 6,
exercise 13). Asking "between which numbers is -1.5?" with options turns it into
a reading question and does not practice the skill.

A number line from -3 to 3 marked every ½ has 13 marks. At 320 px they are about
22 px apart, but every touch target must be at least 48 px. A finger would often
land on the mark next to the right one.

## Decision

A practice question can say `input: 'number-line'`. Instead of options, the
screen draws the line from its `illustration` (`from`, `to`, `step`) with a
point that starts at 0. The child or parent can:

- **drag** the point, or touch the line, to get close fast;
- use **◀ and ▶ buttons** (48 px) to move it one `step` at a time.

The point always snaps to the nearest mark, so the choice is a number of the
line. `answer` is that number (e.g. `2.5`) and the practice logic still checks
it with `===`, as with options (ADR 0022).

```js
{
  prompt: 'Mueve el punto hasta +2.5.',
  input: 'number-line',
  illustration: { name: 'number-line-points', from: -3, to: 3, step: 0.5 },
  answer: 2.5,
}
```

A question without `input` keeps working with `options`.

## Alternatives considered

- **Options with text ("Between +2 and +3"):** does not practice the visual skill.
- **Only touching a mark:** the marks are too close for 48 px targets.
- **Only buttons:** works, but feels slow and less natural than dragging.

## Consequences

- The buttons repeat the worked example ("from 0, take jumps of ½"), so the
  practice follows the example.
- The buttons keep the question usable with the keyboard and screen readers.
- A new component is needed in stage 5, with a little more JavaScript (pointer
  events for the drag).
- `step` must give exact numbers in JavaScript (halves, quarters, whole numbers).
  Steps like 0.1 would need rounding before comparing.
