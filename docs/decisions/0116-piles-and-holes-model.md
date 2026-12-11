# 0116. Piles and holes: one visual model for algebraic terms

- **Date:** 2026-12-10
- **Status:** accepted

## Context

Exercise 2.2 of unit 2 asks to combine like terms: 4x + 3x, x − 6x,
−2y + 9y, −4a − 7a and y + y (Teacher's Guide, lesson 2, class 2). The pupils
need to see two things:

1. Why the letter stays the same: 7x, not 7x².
2. Why a positive and a negative term cancel, also when the result is negative.

The model should also grow with the unit (distributive property, products like
a(a + b)) so the pupils do not learn a new picture for each class. Unit 1 already
teaches integers on the number line, following the book.

## Decision

Draw each term as a rectangle with a sign, on a ground line:

1. **Size:** base × height. The coefficient is the base, the letter is the
   height: 9y is a 9 by y rectangle. Like terms have the same height, so they
   join into one rectangle.
2. **Sign:** above the ground is positive (a pile); below the ground is
   negative (a hole).
3. **Cancel:** a pile fills a hole of the same size and the ground is flat (0).

Later classes add one rule: **multiplying by −1 flips the drawing over the
ground** (piles become holes and holes become piles). Flipping twice gives back
the start, so negative × negative is positive. This matches the book's number
line, where × (−1) turns to the other side of 0.

The UI calls a pile a "bloque" (block) and a hole a "bache" (pothole), and a
block "tapa" (covers) a pothole; the ground is the street. A block can have an
area, while "montón" suggests loose earth. "Hoyo" with "llenar" or "meter" has
a double meaning in Honduras, and "tapar baches" is an everyday phrase.

Exercise 2.2 uses only rules 1 to 3. Each picture follows the order of the
expression and fades out as the practice goes on (Renkl).

Exercise 2.3 adds the numbers: a number alone is a block of height 1, which only
joins or covers other blocks of height 1.

Exercises 2.4 and 2.5 show the flip as a mirror on the street (ADR 0118).

## Alternatives considered

- **Repeated letters (x x x x + x x x):** shows 7x, but not negatives or areas.
- **Areas that are taken away:** fails when there is less to take away than to
  remove (x − 6x) or nothing positive at all (−4a − 7a).
- **Rectangles on the number line, cancelled column by column:** the pupils see
  what cancels but not why.
- **Two-colour counters with zero pairs:** a new idea in the middle of another
  one, too many pieces on a 320 px screen for −4a − 7a, and heavy for a negative
  first factor in products.
- **Number line only (arrows of length x):** coherent with unit 1, but does not
  explain products like a(a + b).

## Consequences

- One picture for like terms, the distributive property and products of
  expressions; the pupils learn the meaning of "pile" and "hole" once.
- Needs a new drawing component (rectangles above and below a ground line) and
  its states: before, matched pile and hole, result.
- It is a context the book does not use. The teacher should introduce it in
  class so the app and the notebook tell the same story.
- Revisit if the pupils confuse a hole with a subtraction sign, or if the
  drawing does not fit 320 px with the largest coefficients.
