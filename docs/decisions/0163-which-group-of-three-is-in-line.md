# 0163. Which group of three is in line

- **Date:** 2026-12-17
- **Status:** accepted

## Context

The unit 4 review exam (docs/unit-4-review-plan.md, gap 5) asks which of two
groups of three points is in line (book exercise 12). In class 73, exercise 6
of the book shows two sets, a) A, B, C and b) D, E, F, but the practice only
asked about one set of three at a time.

## Decision

- A new step `groups` in the `collinear` template of exercise 6, after
  `pairs`. It must be right to go on.
- Question: «¿Cuáles tres puntos son colineales?» Two options, one per
  group: «P, Q y R» and «S, T y U». The groups have fixed names, so the
  options say which points belong to each one.
- Numbers (`groupsNumbers`, `progress/js/collinear.js`): six points. One group
  is on a line (uneven gaps, any direction); no other three look aligned
  (same rule as `find`). Which group is in line changes on every try, so the
  answer is not always the first option.
- Drawing: the six points with the ruler to look with (ADR 0157), as in the
  `three` step. Once answered, the line through the right group is drawn.
- Feedback: a mistake says to rest the ruler on two points of a group and
  look at the third. No new screen code: it reuses `check` of `boardFigure`.

## Alternatives considered

- **Colors for the groups:** a color would mean «group», and the names
  already say it (ADR 0130: one meaning per color).
- **Two boards, one per group:** it would need a new figure and gives the
  pupil no reason to compare. One board with six points is the exam's question.
- **Fixed points like the book:** practices always use templates.

## Consequences

- The `groups` step is not tested with other group sizes: the exam asks for
  two groups of three.
- On a 320 px board, a point of one group can sit near the other group; the
  generator keeps them apart by the same rule as `find`.
