# 0155. The bisector is any line through the midpoint (class 72, exercise 2.5)

- **Date:** 2026-12-16
- **Status:** accepted

## Context

The book defines it this way (Student's Book p. 94, Teacher's Guide p. 118): «When a line goes
through the midpoint of a segment, the line bisects the segment. The line
that bisects a segment is called a bisector of the segment.» Example 2.9 and
exercise 2.5 ask for three such lines, in any direction. Example 2.10 then
concludes that there are infinitely many.

The class 72 practice (ADR 0149) had a step «drag P off AB until PA and PB are
congruent» and called those points «the bisector». That set of points is the
**perpendicular bisector** (_mediatriz_), which the book teaches later in
grade 7 under that name. It taught a second concept before its time, under
the wrong name. It also pointed to the most common mistake with this idea:
believing that a bisector must be perpendicular. A pupil who learned it that
way would draw one line in 2.5 and reject the slanted ones.

The guide also closes class 72 with exercise 2.5 («Hasta aquí Clase 2»). In
the lesson file it was in class 73.

## Decision

- The «PA = PB off AB» step leaves the midpoint practice of class 72. The
  `bisector` goal of `boardGoalMet` goes with it.
- Exercise 5 (2.5) moves to class 72, with the template `bisectors`:
  1. Draw one line through the midpoint (Line tool, the one from class 70).
  2. «Is ℓ a bisector?» ℓ is always slanted. It goes through the midpoint,
     through an end, or through the crossing next to the midpoint.
  3. Draw three different bisectors.
- A bisector is any line through the midpoint **except the line of the
  segment**, which covers the segment instead of cutting it. A line drawn
  twice through other crossings counts once. The logic is in
  `public/progress/js/bisectors.js`.
- No new tool: the Line tool already draws through any two crossings and
  names the lines ℓ, m, n, as the book does.

## Alternatives considered

- **Keep the PA = PB step and only rename it:** that step is the
  perpendicular bisector, a concept for later in the year. It is extra load
  now and does not prepare 2.5.
- **A tool that turns a line around the midpoint:** it shows the «infinitely
  many» well, but it is a new tool for one exercise. The «turn» tool is
  planned for angles (unit 5). Drawing three lines by hand is what the
  homework asks.
- **Accept the line of the segment:** by the book's wording it goes through
  the midpoint. But it does not cut the segment there; usual definitions
  leave it out. Accepting it would let a pupil «solve» 2.5 without looking
  for a direction.

## Consequences

- Pupils see slanted bisectors first, so the perpendicular one is just one
  more. When the perpendicular bisector comes later in the year, it can be introduced as «the
  bisector that is also perpendicular».
- Saved progress is not affected: exercise ids come from the class and the
  number (`g7-c072-e3` keeps its id), and nobody had exercise 5 of class 73,
  which had no practice yet.
- The guide example for 2.5 is text only (book example 2.9 with A, B and C).
  A drawing of three lines would need a new illustration. Revisit it if the
  text is not enough on a real phone.
