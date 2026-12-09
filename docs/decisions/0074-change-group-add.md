# 0074. Change, group, add

- **Date:** 2026-12-08
- **Status:** accepted

## Context

Exercise 2.11 turns a sum with subtractions into an addition and solves it.
Families help with it at home.

## Decision

Nothing new to learn: it chains the flip input (ADR 0073) and the two boxes
(ADR 0070). Three moves with the same words everywhere: change the subtractions,
group each sign, add both boxes. The first three questions follow one
operation; then it is done again with four numbers and less help. Changing the
subtractions must be right to go on, because the boxes use its result.

## Alternatives considered

- **Multiple choice with the result only:** it does not show in which move the
  mistake was, so the family cannot help.
- **One screen for the whole way:** too much at once.

## Consequences

A `convert` template that only calls the `flip` and `boxes` ones. A retry of a
box question, with new numbers, shows the addition already made.
