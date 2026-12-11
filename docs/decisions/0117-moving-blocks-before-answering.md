# 0117. Moving blocks before answering

- **Date:** 2026-12-10
- **Status:** accepted

## Context

In exercise 2.2 (like terms, ADR 0116) the pupils first saw a still drawing:
two groups of blocks told apart by stripes, or a block above some holes. Trying
it on the phone showed two problems:

- Stripes are a weak way to tell two groups apart, and they make the letter
  hard to read.
- Looking at a drawing is passive. The idea (join the groups, a block fills a
  hole) is an action, and the child understands it better by doing it and
  counting aloud, with the family beside them.

Class 1 of lesson 3 already has the same pattern: one tap per minute, and only
then the question (ADR 0080).

## Decision

A new practice step: **action, then question**. The child moves the blocks
first; the options appear only when there is nothing left to move.

- **Join (a sum):** each term is a framed group with its term under it (4x and
  3x). Each tap moves one block of the second group into the first. At the
  end there is one frame, its term hidden: "?".
- **Fill (a positive and a negative term):** each tap drops one block into the
  hole under it, and that column becomes flat ground. When no block stands over
  a hole, the button turns off.
- Then two short questions: what is left (blocks or holes, and how many), and
  which term it is.

Rules of the action:

- **One big button** ("Mover un bloque"), not dragging. One tap is one block,
  so the child counts with the taps.
- The action cannot be done wrong: only the blocks that can move do. The
  questions check the understanding, not the action.
- No long animation: a block moves at once, or with a short transition that
  stops with `prefers-reduced-motion`.
- The text speaks to the child ("Junta los bloques"). The family line on top
  says what to do together: "Pídele que cuente en voz alta mientras mueve".

In exercise 2.2 only the first sum and the first fill have the action. The
later screens keep the still drawing or none, so the help fades.

The state after n taps is a pure function (blocks, holes and filled columns),
with its tests, before any screen code.

## Alternatives considered

- **Stripes or another color for the second group:** weak contrast, the letter
  is hard to read, and it depends on color.
- **Dragging the blocks:** hard on simple phones and with small fingers, and
  each block is 24 px wide, half of the 48 px a touch target needs. Nine
  blocks of 48 px do not fit 320 px.
- **Tapping each block:** the same size problem.
- **A still drawing that changes after answering (as before):** the child only
  looks; the action is what carries the idea.

## Consequences

- A new step in the practice screen and a pure function for the moves, with
  tests. Other exercises with blocks (distributive property, products) can
  reuse it.
- The screens with the action take longer; that is why only two have it.
- The hidden "?" under the joined frame must not give away the answer.
- Revisit if the families skip the action, or if the child taps without
  counting: then the button could ask for the count every few taps.
