# 0160. Each way has its own colour and line

- **Date:** 2026-12-16
- **Status:** accepted
- **Supersedes in part:** [0158](0158-rays-and-distance-in-class-71.md) (the
  three ways all in one colour)

## Context

In «Hay tres caminos de G a H» the three ways were the same colour, with a
bare label each. The pupil had to match «camino de arriba» with a drawing by
position alone. Stitch proposed a card with a key, and a style for each way.

## Decision

- The look-only board with `paths` is a card (ADR 0159): grid and a key.
- Each way has a `kind` (`segment`, `above`, `below`). Its line differs in
  colour **and** in pattern (solid, dashed, dotted), so colour is never the
  only sign. The length sits in a pill of the same colour.
- A colour means one way, in the line, the pill and the key. No way is marked
  as the answer before answering.
- The question («¿Cuál es el más corto?») goes with the statement, on top.

## Consequences

- Less to hold in mind: the key names each way, and the options say the same
  words («arriba», «abajo», «segmento GH»).
- Not done yet: colouring the letters A/B/C of the options like their way.

## Addendum: bisector boards (class 72)

On a board with `adjustable`, what the pupil draws (lines and the points they
added) is maya blue; what the question gave stays deep blue. The points the
pupil added can be dragged to the nearest free crossing and their lines follow,
so a wrong line is corrected without undoing it. Points the question gave never
move (`pointToPull`).
