# 0089. Long division before exercise 3.8, in the family's own layout

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 3.8 turns fractions into decimals: -1/2, 3/5, -1/3, 4/33. To do it,
the child divides the numerator by the denominator with long division, keeps
dividing after the decimal point, and notices when the digits repeat.

Long division is often forgotten, and it is hard for many parents. The
exercise also brings three new ideas at once: a fraction is a division, the
decimal point, and the period. One practice would put too much in working
memory (Sweller).

Long division is also written in different ways. Some families learned the
"galera" (divisor outside on the left, quotient on top). Others learned the
divisor on the right with the quotient below it. A layout the parent does not
know adds load instead of helping.

## Decision

Exercise 3.8 gets several practices, done in order, inside the same class
(`g7-c022`). Each one brings one new idea:

0. **Choose the layout** (only the first time). "Which one looks more like the
   way you divide?" Two drawings of the same division (17 ÷ 5), one in each
   layout. The family taps the one they know.
1. **Long division** with whole numbers: how many times it fits, multiply,
   subtract, bring down the next digit (17 ÷ 5 = 3, remainder 2).
2. **Keep dividing**: if there is a remainder, add a 0 and go on. Decimals
   appear (3 ÷ 5 = 0.6, 7 ÷ 4 = 1.75). The answer is checked by multiplying,
   as in 3.6 and 3.7.
3. **Exercise 3.8**: a fraction is a division, the sign (as in 3.7), and the
   period: when a remainder comes back, the digits repeat (1/3 = 0.333…). The
   period is written with "…", as in the book.

The chosen layout is saved on the phone (`localStorage`), not in Firestore:
it costs no reads and works offline. Every later long division uses it. A
small link under the drawing lets the family change it.

The steps of a long division come from one pure function,
`longDivision(dividend, divisor)`: each digit, product and remainder, and
where a remainder repeats. Both layouts draw the same steps; only the CSS
arrangement changes.

These steps belong to exercise 3.8, so the class count of the book (115
classes in 7.º) does not change.

## Alternatives considered

- **One practice for the whole exercise:** three new ideas at once, and no
  help for a child or parent who forgot how to divide.
- **Only one layout, chosen by us:** cheaper, but some parents would see a
  layout they never learned.
- **Separate classes for steps 1 and 2:** they are not classes in the
  teacher's guide; they would break the progress count.
- **Saving the layout in Firestore:** it would follow the family to another
  phone, but costs a read and needs internet. Not worth it for one choice.

## Consequences

- An exercise can now have a list of practices, not only one. The lesson data
  and the practice screen must support it.
- A new pure function (`longDivision`) with tests, and a drawing component
  with two layouts.
- The layout choice and the long division can be reused by later exercises
  that divide.
- If a family uses two phones, they may be asked twice. We accept it.
