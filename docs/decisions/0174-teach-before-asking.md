# 0174. A practice teaches before it asks

- **Date:** 2026-12-18
- **Status:** accepted

## Context

The first practices of 8th grade (g8-c001, g8-c002) only tested. A parent who
did not remember the topic could guess and learn little: there was no solved
example, the definition was a paragraph, the table repeated the expression, the
hint showed before answering, and three new words came with no support. The
teacher's words: the app is not only to evaluate, it is to teach.

## Decision

**Every new practice follows this order** (worked example, then fading help):

1. **A step that only teaches** for each exercise (`read: true`): a solved
   example with the drawing and "Continuar". No question. Its numbers are not
   the ones of the next question.
2. **First questions with the help drawn** (`bar`): the parts are already
   marked and the child counts or names them.
3. **Later questions without it** (no `bar`). The drawing appears after
   answering, to check.
4. **No hint before answering.** The help after a mistake is `ifWrong`.
5. **The drawing marks what the text names** (ADR 0130). A drawing that only
   repeats the expression is removed.
6. **A new word comes with something to hold it** (bi = two, like bicycle).
7. **Algebra letters go in `<i>`** (curved, as in the book), so `x` never looks
   like `×`. All letters share one colour (`--purple-700`), which means only
   "this is a variable".

Each template has a test for 1, 3 and 4 (see
`tests/progress/polynomials.test.js`).

## Alternatives

- **The example inside the first question:** no new step type, but the example
  competes with the question.
- **Only the bulb sheet:** the child has to know that help is needed and ask.

## Consequences

A solved example with several steps (`worked-steps`) shows them one per tap
("Siguiente paso"), and the ones before stay on screen. This is the segmenting
principle (Rey et al., 2019).

One more screen per exercise. The `substitute` template has a `read` case and
the `term-boxes` drawing. The older practices of 7th grade are not changed.
