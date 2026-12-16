# 0152. Practice each step alone first, the whole problem last

- **Date:** 2026-12-16
- **Status:** accepted

## Context

ADR 0151 solves exercise 2.2 of class 71 in guided steps, all in one screen:
the figure, the five numbered questions, and the input of the current step.
Tried on a phone, step 2 was too much at once: the pupil had to learn each
step and how the steps chain together, both at the same time. That is high
element interactivity, the load that fills working memory (Sweller).

The drawing of the figure already solved this with part-task practice
(van Merriënboer's 4C/ID, ADR 0151 «The pupil draws the figure»): first
alone, then as a step of the whole problem. The same works for every step.

## Decision

**Each step is practiced alone, one question per step, and the whole problem
in guided steps comes last, from scratch, to put the steps together.**

1. **Order of the practice:** draw the figure → step 1 alone → step 2 alone
   → … → step 5 alone → the whole problem in guided steps (ADR 0151).
2. **The whole problem starts from scratch.** Nothing comes done: the pupil
   draws the figure (step 0), puts the data on it and goes through every step
   up to the answer. It is what the pupil will do in the notebook, with
   nobody setting up the first lines.
3. **A step alone is one task on one screen.** It is `<guided-steps>` with
   that one step: no numbered list of steps, the step's question is the task.
   The top gives the situation and its data, without the final question
   («¿cuánto mide…?»): it is not answered on that screen.
4. **Every question brings its own data** (independent questions): the
   figure comes already filled with what the steps before give. For step 2,
   the lengths are on the figure; for step 3, the relation is written. Nothing
   says «como antes». Each question has its own random numbers (ADR 0022).
   This given state is only for the steps alone, never for the whole problem.
5. **Same checks, mistakes and hints** as in the whole problem: a step alone
   adds no new logic, only a starting state.
6. **A question is added only when its input exists.** A screen never shows
   a step with nowhere to answer. Now every
   step has its input, so the practice has: draw, steps 1–5 alone and the
   whole problem, with the drawing as its step 0.
7. **The three levels of ADR 0151 apply only to the whole problem.** A step
   alone has no level: its help fades as in any question, with hints earned
   by trying.

## Alternatives considered

- **Only the whole problem, with fading help (ADR 0151 as it was):** the
  levels fade the help, but the first try still shows everything at once. On
  the phone it was too much.
- **Hide the steps still to come in the whole problem:** a cleaner screen,
  but the pupil still learns each step and the chain at once, and loses the
  view of the plan, which is what the whole problem is for.
- **Show the whole problem now, with steps 3–5 still empty:** a step with
  nowhere to answer leaves the pupil stuck. It goes back to the practice when
  it is complete.
- **Each step alone on a different day (spacing):** better for memory, but
  it needs the review system. For now all of it is in one practice; spacing
  and mixing come with the review (Rohrer).

## Consequences

- The practice is longer (up to seven questions), but each one is short and
  has a single goal. If it is too long for one sitting, it can be split in
  two practices: the steps alone, then the whole problem.
- `<guided-steps>` must start with a given state for the steps alone: the
  numbers already on the figure and the equations already written.
- The whole problem needs the drawing as a step inside `<guided-steps>`
  (step 0 of ADR 0151): the pupil's own figure is where the numbers go.
- The `segment-steps` template gains one case per step alone, in order.
- Worth revisiting if pupils solve every step alone but fail the whole
  problem: then add a middle stage with two steps chained.
