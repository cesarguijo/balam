# 0068. One banner that follows the lesson

- **Date:** 2026-12-07
- **Status:** accepted

## Context

With one banner card per lesson, the path felt cut into pieces, and a lesson
with no task showed only a "coming soon" card, hiding its classes.

## Decision

The path has one sticky banner. Where a new lesson begins there is only a line
of secondary text. When it reaches the banner, the banner takes that lesson's
number, name and color (`lessonOnTop()`), as Duolingo does.

## Alternatives considered

- **One sticky card per lesson (CSS only):** no JavaScript, but keeps the cards
  in the middle of the path.

## Consequences

Classes not assigned yet are visible in gray. On the path, the banner color says
which lesson it is, no longer whether it is mastered. The two colors alternate.
