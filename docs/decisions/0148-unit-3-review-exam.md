# 0148. The review exam of unit 3

- **Date:** 2026-12-15
- **Status:** accepted

## Context

Units 1 and 2 end with two exam classes on the phone (ADR 0128, ADR 0129).
Unit 3 has the same two classes (`g7-c068`, `g7-c069`); its book exercises
ask to check a solution, solve with the properties of equality, solve by
transposition, solve harder equations and solve problems.

## Decision

- Same kind of exam as ADR 0129: single choice, one question per topic, no
  timer, a practice score out of 50 on the last exam. Nothing new in the code
  except the topics in `review-exam.js` and the texts in `unit-3-exercises.js`.
- Class 1 (equations, 5 questions): check a solution, add or subtract, divide
  by a negative, two steps, transposition.
- Class 2 (harder equations and problems, 8 questions): brackets, decimals,
  fractions with the same bottom, fractions with a bar; and one problem each
  of money, ages, catch-up and a rectangle.
- The numbers are made from the solution backwards, so x is always a whole
  number. The wrong options are the typical mistakes (a lost sign, a term moved
  without changing its sign, a step left out, the answer to another question).
- The pupil picks the value of x, not the equation of the problem: the exam
  checks the whole way, and the "why" line shows the equation.
- The rectangle problem (one amount is some times the other) stands for the
  last class of lesson 2.

## Alternatives considered

- **Asking for the equation of each problem:** shorter, but it does not show
  whether the pupil can finish solving it.

## Consequences

- Fractions of the book such as 1/3 x + 1 = 4/3 x are not asked; the topic
  uses the same idea with another denominator.
- Exercise 5 d) (catch-up) uses minutes after Luis leaves, as the guide does.
