# 0108. Practice for the numeric value

- **Date:** 2026-12-09
- **Status:** accepted

## Context

Exercise 1.17 of unit 2 is the first "numeric value": replace the letter with a
number and compute (Teacher's Guide, Example 1.19). Exercises 1.18 to 1.23 ask
for the same.

## Decision

A template type, `substitute`, with options and drawings written in the lesson
data and blanks for the numbers. Five steps with less help each time: the
expression, putting the number in the place of the letter (both must be right),
the result (where "numeric value" is named), a second value, and a last story
with a subtraction and no hint.

The drawing is a whole of two parts (`value-bar`); the number that replaced the
letter is the only thing highlighted. After the second value, a table
(`value-table`) shows that the expression stays and the number changes. The
numbers are never the ones of the task.

## Consequences

Parentheses for negative numbers (exercise 1.18) are covered in ADR 0109.
