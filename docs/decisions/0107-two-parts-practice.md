# 0107. Practice for expressions with several variables

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.16 of unit 2 has five word problems with two letters. All of them
are two parts that are added or subtracted (Teacher's Guide, Example 1.18).

## Decision

A small template type, `two-parts`, with the texts and options in the lesson
data and blanks for the numbers and letters, which change on every attempt. One path of five steps: numbers, the same with letters, what is
left of a ribbon, tens and units, and a last one without help. The mistakes are
the real ones: prices swapped, the order of a subtraction, and "ab" for the
number with tens a and units b, which means a × b. Item a (a − b) has no step of
its own.

Each case also draws its two parts as bars of equal cells (`part-bars`), with
the object of the problem in each cell (pens, people, sticks, a ribbon). A
letter is drawn with "···", so no number of cells is implied, and the algebraic
expression appears only once the question is solved. For that, the practice
screen no longer shows the solved drawing after a wrong try that repeats.

## Alternatives considered

- **A picture per story (pens, ribbon, tickets):** decoration that does not show
  what the five problems have in common.

- **One path per item:** five times as long for the same idea.
- **Fixed numbers and letters:** less code, but a retry can be answered from
  memory.
## Consequences

Only this exercise uses the type.
